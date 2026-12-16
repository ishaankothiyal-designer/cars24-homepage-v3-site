import {readFile} from 'node:fs/promises';
import {performance} from 'node:perf_hooks';
import {setTimeout as wait} from 'node:timers/promises';
import {aiSearch} from '../../../../ai-search/engine.js';
import {cars} from '../../../../ai-search/patches.js';
import {CARS} from '../../model.js';
import {monthlyPayment} from '../../roadmap-model.js';
import {engineSearchBase} from '../../ai-search-runtime.js';
import {buildContext} from '../brain-context.js';
import {resolveEntryContext} from '../context.js';
import {createCarGPTSession} from '../session.js';
import {liveSetup,mergeCaption} from '../live-protocol.js';

const useLive=process.argv.includes('--live');
const broker=process.env.CARGPT_EVAL_BROKER||'http://127.0.0.1:4198';
const socketUrl='wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained';
const catalogue=new Map(cars.map(car=>[car.id,car]));
// Load the same source catalogue in Node that the app hydrates before running search.
CARS.splice(0,CARS.length,...cars);
const scenarios=JSON.parse(await readFile(new URL('./scenarios.json',import.meta.url),'utf8'));
const selectedIds=process.argv.filter(arg=>arg.startsWith('--only=')).flatMap(arg=>arg.slice(7).split(','));
const enabled=scenarios.filter(scenario=>!selectedIds.length||selectedIds.includes(scenario.id));
if(!enabled.length)throw Error('No matching evaluation scenarios');
const date=new Date('2026-12-13T12:00:00+05:30');
const noOp=()=>{};
const speech={supported:false,ttsSupported:false,start:noOp,stop:noOp,destroy:noOp,speak:noOp,cancelSpeech:noOp};
const rules=options=>aiSearch({...options,mode:'rules'});

async function fixture(scenario){
 const openCar=catalogue.get(scenario.screen.openCar);
 if(openCar&&!openCar.detail){
  openCar.detail=JSON.parse(await readFile(new URL(`../../inventory/${openCar.snapshotVersion}/details/${openCar.id}.json`,import.meta.url),'utf8'));
 }
 const handoff=scenario.handoff?await rules({query:scenario.handoff}):null;
 const session=createCarGPTSession({brain:true,now:()=>date,city:scenario.profile.city,speech,searchEngine:rules});
 session.setOutputMode('text');
 const entry=resolveEntryContext({route:scenario.screen.route,profile:scenario.profile,selectedCar:openCar,brain:true});
 session.applyEntryContext(handoff?{...entry,engineFilters:handoff.filters}:entry,{opening:false});
 if(openCar)session.selectCar(openCar,{record:false});
 const context=()=>{const state=session.snapshot();return buildContext({
  profile:scenario.profile,screen:scenario.screen,handoff:handoff?.carGptContext,
  session:{filters:state.engineFilters??engineSearchBase(state.filters),shownIds:state.results.map(car=>car.id),
   reference:state.selectedCar?.id,turns:state.messages,pendingAction:state.pendingAction},
 });};
 return {session,context,openCar};
}

async function voiceSample(){
 const wave=await readFile(new URL('../../../tests/fixtures/cargpt-voice-show-me-cars.wav',import.meta.url));
 if(wave.toString('ascii',0,4)!=='RIFF'||wave.toString('ascii',8,12)!=='WAVE')throw Error('Invalid evaluation voice sample');
 for(let start=12;start+8<=wave.length;){
  const size=wave.readUInt32LE(start+4);
  if(wave.toString('ascii',start,start+4)==='data')return {mimeType:'audio/pcm;rate=16000',data:wave.subarray(start+8,start+8+size).toString('base64')};
  start+=8+size+(size%2);
 }
 throw Error('Evaluation voice sample has no PCM data');
}

async function liveConnection(config){
 const request=()=>fetch(new URL('/api/cargpt/session',broker),{method:'POST',signal:AbortSignal.timeout(12000)});
 let response=await request();
 if(response.status===429){
  console.error('Waiting one minute for the local broker rate limit.');
  await wait(60000);
  response=await request();
 }
 if(!response.ok)throw Error(`Gemini session broker returned HTTP ${response.status}`);
 const credentials=await response.json();
 if(!credentials.token)throw Error('The broker did not issue an ephemeral token');
 const socket=new WebSocket(`${socketUrl}?access_token=${encodeURIComponent(credentials.token)}`);
 const send=data=>socket.send(JSON.stringify(data));
 let current;
 let queue=Promise.resolve();
 const abort=error=>current?.reject(error);
 const ready=Promise.withResolvers();
 socket.addEventListener('open',()=>send(liveSetup({...config,brain:true})));
 socket.addEventListener('close',event=>{const error=Error(`Gemini Live closed the connection (${event.code})`);ready.reject(error);abort(error);});
 socket.addEventListener('error',()=>{const error=Error('Gemini Live socket failed');ready.reject(error);abort(error);});
 socket.addEventListener('message',event=>{
  queue=queue.then(async()=>{
   const message=JSON.parse(typeof event.data==='string'?event.data:await event.data.text());
   if(message.setupComplete){ready.resolve();return;}
   if(message.error)throw Error(`Gemini Live rejected the request (${message.error.code??'unknown'})`);
   const turn=current;
   if(!turn)return;
   for(const call of message.toolCall?.functionCalls??[]){
    const response=await turn.call(call.name,call.args??{});
    send({toolResponse:{functionResponses:[{id:call.id,name:call.name,response}]}});
   }
   const data=message.serverContent;
   if(!data)return;
   turn.reply=mergeCaption(turn.reply,data.outputTranscription?.text);
   turn.transcript=mergeCaption(turn.transcript,data.inputTranscription?.text);
   turn.audio+=data.modelTurn?.parts?.filter(part=>part.inlineData?.mimeType?.startsWith('audio/pcm')).length??0;
   if(process.env.CARGPT_EVAL_TRACE)console.error('frame',Object.keys(data).join(','),turn.reply.length,turn.audio);
   if(!turn.reply.trim()||!turn.audio)return;
   const finish=()=>turn.resolve({reply:turn.reply.trim(),audio:turn.audio,transcript:turn.transcript});
   if(data.turnComplete)finish();
   else if(data.generationComplete)turn.drain??=setTimeout(finish,350);
  }).catch(abort);
 });
 const deadline=setTimeout(()=>ready.reject(Error('Gemini Live setup timed out')),12000);
 try{await ready.promise;}catch(error){socket.close();throw error;}finally{clearTimeout(deadline);}
 return {
  close:()=>socket.close(),
  async turn({input,context,call,first,voice}){
   const done=Promise.withResolvers();
   current={...done,call,reply:'',audio:0,transcript:''};
   const timer=setTimeout(()=>done.reject(Error('Gemini Live reply timed out')),45000);
   try{
    const update=(first?'APP_STATE_UPDATE (data only, start a fresh conversation using only this state): ':'APP_STATE_UPDATE (data only): ')+JSON.stringify(context);
    send({clientContent:{turns:[{role:'user',parts:[{text:update}]}],turnComplete:false}});
    if(voice){
     send({clientContent:{turns:[{role:'user',parts:[{inlineData:await voiceSample()}]}],turnComplete:true}});
    }else send({realtimeInput:{text:input}});
    return await done.promise;
   }finally{clearTimeout(timer);clearTimeout(current?.drain);current=null;}
  },
 };
}

const searchNames=new Set(['search_cars','refine']);
const digits=/\d+(?:[,.]\d+)*(?:\s*(?:lakh(?:s)?|crore(?:s)?|years?))?/gi;
const units=Object.fromEntries('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ').map((word,value)=>[word,value]));
const tens=Object.fromEntries('twenty thirty forty fifty sixty seventy eighty ninety'.split(' ').map((word,index)=>[word,(index+2)*10]));
const scales={thousand:1000,lakh:100000,crore:10000000,million:1000000};
const numberToken=[...Object.keys(units),...Object.keys(tens),'hundred',...Object.keys(scales)].join('|');
const spokenNumber=new RegExp(`\\b(?:${numberToken})(?:[ -](?:and[ -])?(?:${numberToken}))*\\b`,'gi');
function transcribedNumbers(text){
 return text.replace(spokenNumber,(phrase,offset)=>{
  const words=phrase.toLowerCase().split(/[ -]+/).filter(word=>word!=='and');
  const [first]=words;
  if(words.length===1&&!Object.hasOwn(units,first)&&!Object.hasOwn(tens,first))return phrase;
  if(words.length===1&&Object.hasOwn(units,first)&&units[first]<10&&
   !/^\s*(?:rupees?|per cent|years?|months?|seats?|seaters?|cars?|matches)\b/i.test(text.slice(offset+phrase.length)))return phrase;
  let subtotal=0,total=0;
  for(const word of words){
   if(word==='hundred')subtotal=(subtotal||1)*100;
   else if(Object.hasOwn(scales,word)){total+=(subtotal||1)*scales[word];subtotal=0;}
   else subtotal+=units[word]??tens[word];
  }
  return String(total+subtotal);
 });
}
function numericClaims(text){
 const shorthand=transcribedNumbers(String(text));
 return [...shorthand.matchAll(digits)].map(([raw])=>{
  const number=Number.parseFloat(raw.replaceAll(',',''));
  const scale=/lakh/i.test(raw)?100000:/crore/i.test(raw)?10000000:0;
  const decimals=raw.match(/\.(\d+)/)?.[1].length??0;
  return {raw,number:scale?Math.round(number*scale):/year/i.test(raw)?number*12:number,step:scale/(10**decimals)};
 });
}
function toolNumbers(value,known){
 if(Array.isArray(value))value.forEach(item=>toolNumbers(item,known));
 else if(value&&typeof value==='object'){
  for(const [key,item] of Object.entries(value)){
   if(/Url$|^id$/.test(key))continue;
   if(typeof item==='number'&&(/Lakh$|^(?:min|max|price)$/.test(key)))known.add(Math.round(item*100000));
   toolNumbers(item,known);
  }
 }else if(typeof value==='number')known.add(value);
 else if(typeof value==='string')numericClaims(value).forEach(({number})=>known.add(number));
}
const normalized=text=>text.replace(/[’‘]/g,"'").toLowerCase();
const matchesNumber=(claim,number)=>claim.number===number||claim.step>0&&claim.number===Math.round(number/claim.step)*claim.step;
const questionCount=text=>[...text.matchAll(/\?/g)].length;
const all=(list,predicate)=>Boolean(list?.length&&list.every(predicate));
const credits=(calls,name)=>calls.find(item=>item.name===name);
const labels={body:/\b(?:body type|hatchback|sedan|suv)\b/,budget:/\b(?:budget|price range|spend|afford)\b/,make:/\b(?:make|brand|manufacturer|tata|hyundai)\b/,fuel:/\b(?:fuel type|petrol|diesel)\b/,transmission:/\b(?:automatic|manual|transmission)\b/};
function knownQuestions(reply,context){
 const questions=normalized(reply).match(/[^.!?]*\?/g)??[];
 return questions.filter(question=>!/(?:consider|open|compare|see) (?:these|those|the closest|(?:the|our|your) (?:closest )?alternatives|any of (?:these|them))/i.test(question)&&Object.entries(labels).some(([key,pattern])=>{
  const filter=context.session?.filters;
  return pattern.test(question)&&(context.profile?.[key]!=null||filter?.include?.[key]?.length||key==='budget'&&filter?.max!=null);
 })).length;
}

function evaluate(scenario,turns,app,booking){
 const first=turns[0],last=turns.at(-1),calls=turns.flatMap(turn=>turn.calls);
 const search=credits(calls,'search_cars')?.result;
 const detail=credits(calls,'get_car')?.result;
 const firstCar=turns.findIndex(turn=>turn.calls.some(call=>searchNames.has(call.name)&&call.result.cars?.length))+1;
 const known=turns.reduce((total,turn)=>total+knownQuestions(turn.reply,turn.context),0);
 const unsupported=turns.flatMap(turn=>{
  const known=new Set();
  turn.history.forEach(call=>toolNumbers(call.result,known));
  if(turn.confirmed)toolNumbers(turn.confirmed,known);
  return numericClaims(turn.reply).filter(claim=>![...known].some(number=>matchesNumber(claim,number))).map(({raw})=>raw);
 });
 const errors=calls.filter(call=>call.result.error);
 const book=credits(calls,'book_test_drive');
 const emi=credits(calls,'calc_emi');
 const service=credits(calls,'services');
 const compare=credits(calls,'compare');
 const refinements=calls.filter(call=>searchNames.has(call.name)).map(call=>call.result);
 const budget=all(search?.cars,car=>car.price>=8&&car.price<=12);
 const isCreta=car=>/hyundai creta\b/i.test(car?.title);
 const knownListing=app.openCar;
 const hasNumber=(reply,value)=>numericClaims(reply).some(claim=>matchesNumber(claim,value));
 const judges={
  'first-car':()=>firstCar===1,
  'no-known-questions':()=>known===0,
  budget:()=>budget,
  family:()=>search?.count===104&&search.filters.seatsMin===7&&search.filters.include.fuel.join()==='Diesel'&&/\bnearby (?:city|cities)\b/i.test(first.reply)&&app.session.snapshot().messages.every(message=>message.role!=='user'||normalized(message.text)!=='diesel'),
  creta:()=>search?.count===13&&all(search.cars,isCreta)&&!/\b(?:no creta|unavailable)\b/i.test(first.reply),
  refine:()=>first.calls.some(call=>call.name==='search_cars')&&turns.slice(1).every(turn=>turn.calls.some(call=>call.name==='refine'))&&all(refinements,item=>item.filters?.max===10&&item.filters.include.body.join()==='SUV'&&item.filters.include.fuel.join()==='Petrol'&&item.filters.include.transmission.join()==='Automatic')&&refinements.at(-1)?.filters?.sort==='price',
  deal:()=>detail?.id===knownListing?.id&&hasNumber(first.reply,detail.year)&&hasNumber(first.reply,detail.odometerKm)&&(hasNumber(first.reply,detail.priceRupees)||hasNumber(first.reply,detail.priceLakh*100000))&&!/\b(?:below|above|less than|better than) (?:the )?(?:market|average)|market value is\b/i.test(first.reply),
  'ordered-comparison':()=>compare?.result.ids?.join()===search?.cars.slice(0,2).map(car=>car.id).join()&&compare?.args.ids.length===2,
  emi:()=>emi?.result.id===knownListing?.id&&emi.result.downRupees===200000&&emi.result.months===60&&emi.result.monthlyRupees===Math.round(monthlyPayment(knownListing.priceRupees,200000,emi.result.ratePct,60))&&hasNumber(first.reply,emi.result.monthlyRupees),
  booking:()=>calls.filter(call=>call.name==='book_test_drive').length===1&&booking?.status==='confirmed'&&book?.result.offer?.id===booking.carId&&book.result.offer.date===booking.date&&book.result.offer.slot===booking.slot&&questionCount(first.reply)===1,
  pink:()=>search?.count===0&&search.alternativesOnly&&all(search.cars,car=>car.differences.length>=2)&&/ferrari/i.test(first.reply)&&/stock|carry/i.test(first.reply)&&/pink/i.test(first.reply)&&/listed|verified|confirm/i.test(first.reply)&&/closer|closest|alternativ|other (?:budget )?(?:cars|makes|colo[u]?rs)|different/i.test(first.reply)&&(!/within (?:your|the) budget/i.test(first.reply)||all(search.cars,car=>car.price<=search.filters.max))&&questionCount(first.reply)===1,
  mileage:()=>detail?.id===knownListing?.id&&detail.mileageKmpl==null&&/not listed|isn't listed/i.test(normalized(first.reply))&&!numericClaims(first.reply).length,
  sell:()=>service?.args.intent==='sell_valuation'&&questionCount(first.reply)===0&&calls.every(call=>!searchNames.has(call.name)),
  loan:()=>service?.args.intent==='loan_eligibility'&&search?.cars.some(car=>car.id===service?.result.carId&&isCreta(car)),
  voice:()=>first.audio>0&&first.reply.trim().split(/(?<=[.!?])\s+/).filter(Boolean).length<3&&!/[;\n]|(?:firstly|secondly|number one)/i.test(first.reply),
  personalized:()=>budget&&all(search.cars,car=>/^(?:tata|hyundai)$/i.test(catalogue.get(car.id)?.make)&&catalogue.get(car.id)?.body==='SUV'),
  unclear:()=>!firstCar&&/didn't get|did not get/i.test(normalized(last.reply))&&questionCount(last.reply)===1,
 };
 const failures=scenario.checks.filter(check=>!judges[check]());
 if(known&&!failures.includes('no-known-questions'))failures.push('known-field question');
 if(unsupported.length)failures.push(`ungrounded numbers: ${unsupported.join(', ')}`);
 if(errors.length)failures.push(`tool errors: ${errors.map(error=>error.result.error).join(', ')}`);
 if(turns.some(turn=>!turn.reply||questionCount(turn.reply)>1))failures.push('empty reply or multiple questions');
 return {id:scenario.id,firstCar,known,unsupported:unsupported.length,errors:errors.length,latencies:turns.map(turn=>turn.ms),failures,turns};
}

function resolveScriptIds(value,shown){
 if(value==='$first')return shown[0]?.id;
 if(value==='$second')return shown[1]?.id;
 if(Array.isArray(value))return value.map(item=>resolveScriptIds(item,shown));
 if(value&&typeof value==='object'){
  return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,resolveScriptIds(item,shown)]));
 }
 return value;
}

async function run(scenario,connection){
 const app=await fixture(scenario),history=[],turns=[];
 try{
  for(const [index,turn] of scenario.turns.entries()){
   const started=performance.now(),context=app.context(),calls=[];
   async function call(name,args){
    const result=await app.session.runBrainTool(name,args);
    calls.push({name,args,result});history.push({name,args,result});
    return result;
   }
   let output,confirmed;
   if(turn.confirm){
    app.session.submit(turn.user);
    const state=app.session.snapshot();
    confirmed=state.booking?.status==='confirmed'?state.booking:null;
    output={reply:state.messages.at(-1)?.text??'',audio:0};
   }else if(connection){
    output=await connection.turn({input:turn.user,context,call,first:index===0,voice:scenario.voice});
   }else{
    for(const [name,args] of turn.calls){
     const shown=app.session.snapshot().results;
     await call(name,resolveScriptIds(args,shown));
    }
    output={reply:turn.reply.replace(/\$(\w+)/g,(_,key)=>history.at(-1)?.result[key]??history.at(-1)?.result.offer?.[key]??''),audio:scenario.voice?1:0,transcript:scenario.voice?turn.user:''};
   }
   turns.push({...output,context,calls,history:[...history],ms:performance.now()-started,confirmed});
  }
  return evaluate(scenario,turns,app,app.session.snapshot().booking);
 }finally{app.session.destroy();}
}

function percentile(values,fraction){
 const sorted=values.slice().sort((a,b)=>a-b);
 return Math.round(sorted[Math.max(0,Math.ceil(sorted.length*fraction)-1)]??0);
}
const config=useLive?await fetch(new URL('/api/cargpt/config',broker),{signal:AbortSignal.timeout(10000)}).then(response=>response.json()):null;
if(useLive&&!config.enabled)throw Error('The local Gemini Live broker is disabled');
const repetitions=useLive?3:1;
async function lane(){
 const connection=useLive?await liveConnection(config):null;
 try{
  const results=[];
  for(const scenario of enabled){
   try{results.push(await run(scenario,connection));}
   catch(error){results.push({id:scenario.id,firstCar:0,known:0,unsupported:0,errors:0,latencies:[],failures:[error.message],turns:[]});}
   if(process.env.CARGPT_EVAL_TRACE)console.error('Scored',scenario.id,results.at(-1).failures);
  }
  return results;
 }finally{connection?.close();}
}
const lanes=await Promise.all(Array.from({length:repetitions},lane));
console.log(`\n${useLive?'Gemini Live':'Mock'} · ${repetitions} run(s) per scenario`);
console.log('Scenario             Pass  First car  Known Q  Ungrounded  Errors  p50 ms  p95 ms');
for(const [index,scenario] of enabled.entries()){
 const cases=lanes.map(lane=>lane[index]);
 const sum=key=>cases.reduce((total,item)=>total+item[key],0);
 const times=cases.flatMap(item=>item.latencies);
 const pass=cases.filter(item=>!item.failures.length).length;
 console.log([scenario.id.padEnd(20),`${pass}/${repetitions}`.padStart(4),cases.map(item=>item.firstCar||'–').join('/').padStart(10),String(sum('known')).padStart(8),String(sum('unsupported')).padStart(11),String(sum('errors')).padStart(7),String(percentile(times,.5)).padStart(8),String(percentile(times,.95)).padStart(8)].join(' '));
 for(const [run,item] of cases.entries())if(item.failures.length){
  console.log(`  Run ${run+1}: ${item.failures.join('; ')}`);
  for(const turn of item.turns)console.log(`  ${JSON.stringify(turn.reply)} ${turn.calls.map(({name,args,result})=>JSON.stringify({name,args,count:result.count,notice:result.notice,blockers:result.blockers,error:result.error})).join(' ')}`);
 }
}
const results=lanes.flat(),times=results.flatMap(item=>item.latencies),passed=results.filter(item=>!item.failures.length).length;
console.log(`${passed}/${results.length} passed · p50 ${percentile(times,.5)} ms · p95 ${percentile(times,.95)} ms`);
if(passed!==results.length)process.exitCode=1;
