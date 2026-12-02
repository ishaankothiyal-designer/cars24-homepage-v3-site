import {fetchCarDetail} from '../demo-inventory.bundle.js';
import {buildCarDetailContext,isCarFactQuestion,resolveCarReference,answerCarFact} from '../ui/car-detail-context.js';
import {readVoiceSettings,saveVoiceSettings} from '../ui/cargpt-voice-options.js';
import {demoChallans,normalizeChatSlot,resolveChatDate} from '../ui/cargpt-services.js';
import {CARS,matchingCars,nearbyCars} from './catalogue.js';
import {interpretQuery,openFilters,serviceMatches} from '../search-model.js';
import {createSpeechAdapter} from './speech.js';
import {ALL_DEMO_CARS,matches,normalizeRegistration,validRegistration} from '../model.js';
import {JOURNEY_SERVICES,BUY_FIELDS,buyQuestion,preferenceSummary,serviceFromQuery,vehicleForEntry} from './context.js';
import {resolveComparison,buildCarComparison,cloneComparison} from '../ui/car-comparison.js';
import {buildSellPreview} from './sell-valuation.js';

const ENTRY_CARS=ALL_DEMO_CARS;

export const CARGPT_NOTICE='Prototype interpretation over a dated CARS24 listing snapshot. Test drives are saved only in this demo.';
export const INTRODUCTION='Hey I’m CarGPT, your voice assistant. Tell the brand and budget of car you want to buy and I’ll help you short list it.';
export const CARGPT_PROMPTS=['Show me cars within ₹12 Lakh budget','Car for 6 people under ₹8 lakhs','Kia Seltos under ₹7 lakhs'];
export const INTRO_CUE_URL=new URL('./assets/weather-sting-fog.wav',import.meta.url).href;
export const BOOKING_SLOTS=['10 AM','11 AM','12 PM','1 PM','2 PM','3 PM','4:30 PM','5:30 PM','6 PM','6:30 PM','7 PM','7:30 PM'];
export const BOOKING_UNAVAILABLE=['12 PM','5:30 PM'];

export function interpretFollowUp(query,previous=openFilters()) {
 const parsed=interpretQuery(query.replace(/\bwithin\b/i,'under'),previous.city),next={...previous};
 const seats=query.match(/\b([2-9]|two|three|four|five|six|seven|eight|nine)[ -]*(?:seats?|seaters?|people|persons?|passengers?)\b/i);
 if(seats){parsed.filters.seats=Number(seats[1])||({two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9})[seats[1].toLowerCase()];parsed.explicit.push('seats');}
 const distance=query.replaceAll(',','').match(/(?:under|below|less than|up to)\s*(\d+(?:\.\d+)?)\s*(k)?\s*(?:km|kilomet(?:er|re)s?)/i);
 if(distance){parsed.filters.maxKm=Number(distance[1])*(distance[2]?1000:1);parsed.explicit.push('maxKm');if(parsed.explicit.includes('max')&&!/\b(?:lakh|lac|budget)\b/i.test(query))parsed.explicit=parsed.explicit.filter(k=>k!=='max');}
 if(/\bcheapest\b/i.test(query)){parsed.filters.cheapest=true;parsed.explicit.push('cheapest');}
 const fresh=/\b(start over|new search|reset|all cars|clear filters)\b/i.test(query);
 if(fresh){for(const key of Object.keys(next))delete next[key];Object.assign(next,openFilters(previous.city));}
 if(parsed.explicit.includes('make'))next.model='Any';
 if(parsed.explicit.includes('model')){next.make='Any';if(!seats)delete next.seats;}
 for(const key of parsed.explicit)next[key]=parsed.filters[key];
 if(parsed.explicit.includes('max')&&!parsed.explicit.includes('min'))next.min=0;
 const cleared=query.match(/\b(?:any|all) (fuel|transmission|body|make|model)/i);
 if(cleared){const key=cleared[1].toLowerCase();next[key]='Any';if(key==='make')next.model='Any';}
 const cheaper=/\b(cheaper|less expensive|lower price|more affordable)\b/i.test(query);
 if(cheaper&&!parsed.explicit.some(k=>k==='max'||k==='min')){
  const current=matchingCars(previous).map(c=>c.price).sort((a,b)=>a-b);
  if(current.length)next.max=current[Math.floor((current.length-1)/2)];
 }
 return {...parsed,filters:next,mode:fresh||cheaper||cleared||(parsed.mode==='unknown'&&parsed.explicit.length)?'cars':parsed.mode};
}

export function bookingDates(now=new Date()) {
 return Array.from({length:14},(_,index)=>{
  const day=new Date(now);day.setDate(day.getDate()+index+1);
  return `${day.getFullYear()}-${String(day.getMonth()+1).padStart(2,'0')}-${String(day.getDate()).padStart(2,'0')}`;
 });
}

function copyBooking(value){return value?{...value,vehicle:value.vehicle?{...value.vehicle}:value.vehicle,car:value.car?{...value.car}:value.car}:null;}
function copyTurn(value){return {...value,...(value.sellPreview?{sellPreview:structuredClone(value.sellPreview)}:{}),...(value.comparison?{comparison:cloneComparison(value.comparison)}:{}),...(value.comparisonAnchor?{comparisonAnchor:{...value.comparisonAnchor}}:{}),...(value.attachments?{attachments:value.attachments.map(file=>({...file}))}:{}),...(value.car?{car:{...value.car}}:{}),...(value.carIds?{carIds:[...value.carIds]}:{}),...(value.filters?{filters:{...value.filters}}:{}),...(value.booking?{booking:copyBooking(value.booking)}:{})};}

// Summaries use only facts already present in the visible answer.
export function spokenSummary(text){
 const emi=text.match(/^For the (.+?) at .+?a (\d+%) down payment[\s\S]+?Over (\d+) months at an assumed (\d+%) annual interest, the estimated EMI is (₹[\d,]+\/month)/);
 if(emi)return `For the ${emi[1]}, the estimated EMI is ${emi[5]} over ${emi[3]} months, with ${emi[2]} down at an assumed ${emi[4]} annual interest. This is a demo estimate; final rates and approval depend on your profile.`;
 const sentences=text.split(/(?<=[.!?])\s+/);
 let summary='';for(const sentence of sentences){if(summary&&`${summary} ${sentence}`.trim().split(/\s+/).length>45)break;summary+=(summary?' ':'')+sentence;if(summary.trim().split(/\s+/).length>=28)break;}
 return summary.trim()||text;
}

export function createCarGPTSession({city='Gurugram',speech=createSpeechAdapter(),schedule=setTimeout,cancel=clearTimeout,now=()=>new Date(),delay=450,live=null,valuationCars=ENTRY_CARS}={}) {
 let state={voiceSettings:readVoiceSettings(),liveConfigured:false,liveConnection:'not-configured',phase:'idle',stage:'intro',outputMode:'voice',permission:'unknown',transcript:'',query:'',messages:[],results:[],filters:openFilters(city),selectedCar:null,booking:null,appointmentKind:'test-drive',sellPreview:null,challans:null,error:'',supported:speech.supported,ttsSupported:speech.ttsSupported,level:0,introComplete:false,notice:CARGPT_NOTICE,dates:bookingDates(now()),services:[],entryContext:null,journeyQuestion:null,searchContext:null,comparison:null,pendingComparison:null,narration:{text:'',revealed:0,active:false,started:false,kind:'intro',cue:false}};
 let revision=0,audioRevision=0,timer=null,closed=false,introStarted=false,messageId=0,lastSearchHandoff=0,continuousVoice=false;
 const listeners=new Set(),contextCars=new Map(),galleryStates=new Map();
 let liveStatus=live?'checking':'disabled',liveToolDepth=0,liveAssistantId=null,liveUserId=null,liveSellPreviewId=null;
 const liveReady=live?live.configure().then(enabled=>{liveStatus=enabled&&state.voiceSettings.provider==='gemini'?'enabled':'disabled';if(!closed)patch({liveConfigured:enabled,liveConnection:enabled?'disconnected':'not-configured',provider:liveStatus==='enabled'?'gemini-live':'browser',supported:enabled||speech.supported,ttsSupported:enabled||speech.ttsSupported});return enabled;}):Promise.resolve(false);
 const comparisonCars=()=>[...contextCars.values(),...CARS,...ALL_DEMO_CARS].filter((car,index,all)=>all.findIndex(other=>(other.listingUrl||other.id)===(car.listingUrl||car.id))===index);
 const findCar=id=>contextCars.get(id)||CARS.find(car=>car.id===id)||ALL_DEMO_CARS.find(car=>car.id===id);
 const snapshot=()=>({...state,sellPreview:state.sellPreview?structuredClone(state.sellPreview):null,entryContext:state.entryContext?structuredClone(state.entryContext):null,journeyQuestion:state.journeyQuestion?structuredClone(state.journeyQuestion):null,comparison:cloneComparison(state.comparison),pendingComparison:state.pendingComparison?{...state.pendingComparison,cars:state.pendingComparison.cars.map(car=>({...car}))}:null,filters:{...state.filters},messages:state.messages.map(copyTurn),results:[...state.results],booking:copyBooking(state.booking),dates:[...state.dates],services:[...state.services],narration:{...state.narration},galleryStates:Object.fromEntries([...galleryStates].map(([key,value])=>[key,{...value}]))});
 const emit=()=>{if(!closed)for(const fn of listeners)fn(snapshot());};
 const patch=next=>{state={...state,...next,...(Object.hasOwn(next,'error')&&!Object.hasOwn(next,'errorCode')?{errorCode:''}:{})};emit();};
 function clearTimers(){if(timer!==null){cancel(timer);timer=null;}}
 function interrupt(){liveSellPreviewId=null;if(liveStatus==='enabled'&&!liveToolDepth)live.stop();revision++;clearTimers();speech.stop();speech.cancelSpeech();speech.cancelCue?.();state={...state,narration:{...state.narration,active:false,cue:false,revealed:state.narration.text.length}};if(state.booking?.status==='pending')state={...state,stage:'slots',booking:{...state.booking,status:'draft'},error:'The demo booking was stopped before confirmation.'};}
 function message(role,text,metadata={}){state={...state,messages:[...state.messages,copyTurn({...metadata,id:++messageId,role,text})]};}
 function say(text,{introduction=false}={}){
  if(liveToolDepth)return;
  if(liveStatus==='checking'){const token=revision;void liveReady.then(()=>{if(!closed&&token===revision)say(text,{introduction});});return;}
  if(liveStatus==='enabled'){liveAssistantId=state.messages.filter(m=>m.role==='assistant').at(-1)?.id||null;liveUserId=null;if(state.outputMode==='voice'){const token=revision;live.setVoice(true);void live.start({microphone:continuousVoice,outputVoice:true}).then(()=>{if(!closed&&token===revision&&state.outputMode==='voice')return live.text('Read this existing assistant reply naturally, in the user’s language. Do not call tools or add facts: '+text);});}else patch({phase:'idle'});return;}

  const token=revision;let completed=false;
  const spokenText=introduction?text:spokenSummary(text);
  patch({phase:introduction?'connecting':'streaming',narration:{text,spokenText,revealed:0,active:true,started:false,kind:introduction?'intro':'response',cue:false}});
  const finish=error=>{
   if(closed||token!==revision||completed)return;completed=true;
   patch({phase:'idle',narration:{...state.narration,active:false,cue:false,revealed:text.length},introComplete:introduction?true:state.introComplete,...(error?{error:'Spoken playback is unavailable. You can read the response and choose an example.'}:{})});
   if(continuousVoice&&state.outputMode==='voice'&&!error&&!introduction&&state.permission!=='denied'&&token===revision)timer=schedule(()=>{timer=null;if(continuousVoice&&token===revision&&!closed)startVoice({requestPermission:state.permission!=='granted'});},200);
  };
  const speak=()=>{
   if(closed||token!==revision||completed)return;
   if(state.outputMode==='text'){finish();return;}
   const playback=audioRevision,current=()=>!closed&&token===revision&&playback===audioRevision&&state.outputMode==='voice'&&!completed;
   return speech.speak(spokenText,{
   onStart:()=>{if(current())patch({phase:'speaking',narration:{...state.narration,started:true}});},
   onBoundary:({charIndex,charLength=0})=>{
    if(!introduction||!current())return;
    const start=Math.max(0,Math.min(text.length,Number(charIndex)||0)),length=charLength>0?charLength:(text.slice(start).match(/^\S+/)?.[0].length||0);
    patch({narration:{...state.narration,revealed:Math.max(state.narration.revealed,Math.min(text.length,start+length))}});
   },onEnd:()=>{if(current())finish();},onError:()=>{if(current())finish(true);}
  });
  };
  if(introduction){speak();return;}
  // Complete the answer in <=320ms, then speak a concise summary. Audio word
  // boundaries must never pace or rewind the already readable response.
  const chunk=Math.max(16,Math.ceil(text.length/20));
  const reveal=()=>{
   timer=null;if(closed||token!==revision||completed)return;
   const revealed=Math.min(text.length,state.narration.revealed+chunk);
   patch({narration:{...state.narration,revealed}});
   if(revealed===text.length)speak();else timer=schedule(reveal,16);
  };
  timer=schedule(reveal,16);
 }
 function command(text){
  const q=text.toLowerCase(),ordinal=q.match(/\b(first|second|third|1st|2nd|3rd)\b/);
  const contextualCar=state.selectedCar||state.results[0];
  if(/\bsimilar\b/.test(q)&&contextualCar){
   interrupt();
   const cars=matchingCars({...openFilters(contextualCar.city),body:contextualCar.body},true).filter(car=>car.id!==contextualCar.id&&car.listingUrl!==contextualCar.listingUrl).sort((a,b)=>Math.abs(a.price-contextualCar.price)-Math.abs(b.price-contextualCar.price));
   const reply=cars.length?`Here are ${cars.length} other ${contextualCar.body} ${cars.length===1?'option':'options'} in ${contextualCar.city}, ordered by the closest listed price to the ${contextualCar.model}.`:`I couldn’t find another ${contextualCar.body} in this catalogue. Try a different body type or show all cars.`;
   message('user',text);message('assistant',reply,{kind:cars.length?'results':'conversation',carIds:cars.map(car=>car.id)});
   patch({query:text,transcript:text,phase:'idle',stage:cars.length?'results':'conversation',results:cars,selectedCar:cars[0]||contextualCar,error:''});say(reply);return true;
  }
  const index=ordinal?({first:0,second:1,third:2,'1st':0,'2nd':1,'3rd':2})[ordinal[1]]:null;
  let action=null,reply='',metadata={};
  if(/\b(?:photos?|images?|gallery)\b/.test(q)){
   action=()=>{if(contextualCar)patch({stage:'gallery',selectedCar:contextualCar,phase:'idle',error:''});};reply=contextualCar?`Here are all the photos of the ${contextualCar.year} ${contextualCar.model} — take a closer look!`:'Choose a car first, then I can show its original listing photos.';if(contextualCar)metadata={kind:'gallery',car:{...contextualCar}};
  }else if(/\b(?:emi|loans?|finance)\b/.test(q)&&contextualCar){
   action=()=>{};const price=contextualCar.price*100000,principal=price*.8,rate=.12/12,months=60,payment=principal*rate/(1-Math.pow(1+rate,-months)),money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
   reply=`For the ${contextualCar.year} ${contextualCar.model} at ${money(price)}, a 20% down payment is ${money(price*.2)} and you would finance ${money(principal)}. Over 60 months at an assumed 12% annual interest, the estimated EMI is ${money(payment)}/month. Total interest is approximately ${money(payment*months-principal)}. This demo estimate excludes lender fees; final rates and approval depend on your profile.`;
  }else if(/\bremind(?:er)?\b/.test(q)){
   action=()=>{};reply=state.booking?.status==='confirmed'?`Your ${state.booking.car.year} ${state.booking.car.model} demo test drive is saved for ${state.booking.date} at ${state.booking.slot}. No external reminder has been created.`:'Choose a test-drive date and time first, and I’ll keep the details in this conversation.';
  }else if(/\bwhy\b|recommend this|good deal|price break/.test(q)){
   action=()=>{};reply=contextualCar?`The ${contextualCar.year} ${contextualCar.model} is listed at ₹${contextualCar.price.toFixed(2)} lakh, with ${contextualCar.km.toLocaleString('en-IN')} km and ${contextualCar.transmission.toLowerCase()} transmission.${contextualCar.seats?` It has ${contextualCar.seats} seats.`:''} Review the service records and take a test drive to assess its condition. I can also show similar cars to compare listed prices.`:'Tell me your budget and preferred car first, and I can explain the shortlist.';
  }else if(/\b(cancel|stop)\b/.test(q)&&/\b(booking|test.drive)\b/.test(q)){
   action=()=>cancelBooking({record:false});reply=state.booking?'':'There is no demo test drive to cancel.';
  }else if(/\breschedule\b/.test(q)){
   action=()=>reschedule({record:false});reply=state.selectedCar?'':'Open a car before choosing a test drive.';
  }else if(/\bback to (?:the )?(?:results|cars|list)\b/.test(q)){
   action=()=>api.showResults({record:false});
  }else if((ordinal&&/\b(open|show|view|details?)\b/.test(q))||/\b(show|open|view) (?:the |car )?details\b|\btell me more\b|\binspection\b/.test(q)){
   const car=index!==null?state.results[index]:contextualCar;
   action=()=>{if(car)selectCar(car.id,{record:false});};reply=car?`Here are the details for the ${car.year} ${car.model}.`:'Choose a car from your results first.';if(car)metadata={kind:'detail',car:{...car}};
  }else if(/\b(book|schedule|choose)\b/.test(q)&&/\b(test.drive|slot|appointment)\b/.test(q)){
   action=()=>{if(state.selectedCar)reschedule({record:false});};reply=state.selectedCar?'':'Open a car from your results before choosing a test drive.';
  }
  if(contextualCar&&(state.stage==='slots'||/test.drive|\bbook\b|reschedule/.test(q))){
   const date=q.match(/\b\d{4}-\d{2}-\d{2}\b/)?.[0]||(q.includes('day after tomorrow')?state.dates[1]:q.includes('tomorrow')?state.dates[0]:state.dates.find(value=>q.includes(new Date(`${value}T12:00:00`).toLocaleDateString('en-US',{weekday:'long'}).toLowerCase())));
   let timeText=q.replace(/\b\d{4}-\d{2}-\d{2}\b/g,'');
   for(const [word,value] of [['four thirty','4:30'],['five thirty','5:30'],['six thirty','6:30'],['seven thirty','7:30'],['ten','10'],['eleven','11'],['twelve','12'],['one','1'],['two','2'],['three','3'],['four','4'],['five','5'],['six','6'],['seven','7']])timeText=timeText.replace(new RegExp(`\\b${word}\\b`,'g'),value);
   const hour=timeText.match(/\b(1[0-2]|[1-9])(?::([0-5]\d))?\s*(am|pm|a\.m\.|p\.m\.)?\b/);
   const slot=hour?BOOKING_SLOTS.find(value=>{const parts=value.match(/^(\d+)(?::(\d+))? (AM|PM)$/);return parts[1]===hour[1]&&Number(parts[2]||0)===Number(hour[2]||0)&&(!hour[3]||parts[3].toLowerCase()===hour[3].replaceAll('.',''));}):null;
   if(date&&slot){action=()=>book(contextualCar,date,slot,{record:false});reply='';}
  }
  if(!action)return false;
  interrupt();message('user',text);patch({query:text,transcript:text,error:'',phase:'idle'});action();
  if(reply){message('assistant',reply,metadata);emit();say(reply);}return true;
 }
 function recordComparison(comparison,query=comparison.query){
  if(closed)return;interrupt();const value=cloneComparison(comparison);value.cars.forEach(car=>contextCars.set(car.id,car));
  message('user',query||`Compare ${value.cars.map(car=>car.year+' '+car.model).join(' with ')}`);
  message('assistant',value.recommendation.text,{kind:'comparison',comparison:value});
  patch({stage:'comparison',phase:'idle',comparison:value,pendingComparison:null,selectedCar:value.cars.find(car=>car.id===value.recommendation.winnerId)||value.cars[0],query:query||value.query,transcript:query||value.query,introComplete:true,error:''});say(value.recommendation.text);
 }
 function askComparison(result,query){
  interrupt();message('user',query);message('assistant',result.prompt,{kind:'comparison-picker',comparisonAnchor:result.cars[0]||null});
  patch({stage:'comparison',phase:'idle',pendingComparison:{cars:result.cars},query,transcript:query,introComplete:true,error:''});say(result.prompt);
 }
 function chooseComparisonCar(id,anchorId=''){
  const car=findCar(id),anchor=anchorId?findCar(anchorId):null;if(!car)return;
  if(anchor&&(anchor.id===car.id||anchor.listingUrl&&anchor.listingUrl===car.listingUrl))return;
  if(anchor){recordComparison(buildCarComparison([anchor,car],{query:`Compare ${anchor.year} ${anchor.model} with ${car.year} ${car.model}`}));return;}
  askComparison({cars:[car],prompt:`Which car would you like to compare with the ${car.year} ${car.model}?`},`Compare the ${car.year} ${car.model}`);
 }
 async function sourceAnswer(car,text){
  interrupt();const token=revision;message('user',text);patch({selectedCar:car,query:text,transcript:text,phase:'thinking',error:'',introComplete:true});
  try{await fetchCarDetail(car);if(closed||revision!==token)return;const answer=answerCarFact(car,text);message('assistant',answer.text,{kind:'conversation',sourceCarId:car.id,sourceUrl:answer.sourceUrl,snapshotVersion:car.snapshotVersion});patch({selectedCar:car,phase:'idle',stage:'conversation'});say(answer.text);}catch{if(!closed&&revision===token){message('assistant','This car’s detail record could not be loaded. Please retry; I cannot confirm missing vehicle facts.');patch({phase:'idle',error:'Car details unavailable'});}}
 }
 function submit(query,{attachments=[],fresh=false}={}){
  const text=String(query||'').trim().slice(0,600);if(!text||closed)return;
  if(liveStatus==='checking'){const token=revision;void liveReady.then(()=>{if(!closed&&token===revision)submit(text,{attachments,fresh});});return;}
  if(liveStatus==='enabled'){
   if(attachments.length){patch({error:'Live CarGPT currently accepts voice and text. Attached files have not been sent.'});return;}
   clearTimers();speech.stop();speech.cancelSpeech();liveAssistantId=null;liveUserId=null;liveSellPreviewId=null;message('user',text);
   patch({query:text,transcript:text,phase:'thinking',error:'',introComplete:true,narration:{...state.narration,active:false},...(state.stage==='entry'||state.stage==='intro'?{stage:'conversation'}:{})});
   live.setVoice(state.outputMode==='voice');live.updateContext?.(liveContext());void live.text(text);return;
  }
  const referenced=resolveCarReference(text,{selectedCar:state.selectedCar,results:state.results,cars:comparisonCars()});
  if(!referenced&&isCarFactQuestion(text)&&state.results.some(car=>car.snapshotVersion?.startsWith('cars24-demo-1000-'))&&!/\b(?:find|search|under|below|reset|filter)\b/i.test(text)){interrupt();message('user',text);message('assistant','Please select the exact listing or give its car ID. I cannot attach another car’s specifications to an ambiguous model.');patch({phase:'idle',stage:'conversation'});return;}
  if(referenced?.snapshotVersion?.startsWith('cars24-demo-1000-')&&isCarFactQuestion(text)&&!(/\b(?:any|filter|remove|clear|reset|change|instead)\b/i.test(text))&&!(/^(?:show|open|view) (?:me )?(?:the )?(?:first|second|third|fourth|this|that) car[.!?]?$/i.test(text))&&!(/\b(?:cars|options|alternatives)\b|\b(?:under|below|between|within)\s*(?:₹|\d)/i.test(text)&&!(/this car|that car|first|second|third|\d{10,12}/i.test(text)))&&!/compare|test.drive|\bbook\b|reserve|reschedule|photo|gallery/i.test(text)){void sourceAnswer(referenced,text);return;}
  const comparison=resolveComparison(text,{cars:comparisonCars(),currentCar:state.selectedCar,results:state.results,previous:state.comparison&&(!state.selectedCar||state.comparison.cars.some(car=>car.id===state.selectedCar.id))?state.comparison:null,pending:state.pendingComparison,city:state.filters.city});
  if(comparison){if(comparison.status==='ready')recordComparison(comparison.comparison,text);else askComparison(comparison,text);return;}
  if(handleJourneyQuery(text))return;
  if(command(text))return;
  interrupt();const token=revision;
  const parsed=interpretFollowUp(text,fresh?openFilters(state.filters.city):state.filters);
  if(state.entryContext&&parsed.mode==='cars'&&state.entryContext.journey!=='buy')state={...state,entryContext:{...state.entryContext,journey:'buy',key:JSON.stringify(['buy',...JSON.parse(state.entryContext.key).slice(1)])}};
  message('user',text,{...(attachments.length?{attachments:attachments.map(file=>({...file}))}:{})});
  patch({stage:state.stage==='intro'?'conversation':state.stage,query:text,transcript:text,phase:'thinking',error:'',services:[],journeyQuestion:null,selectedCar:null,comparison:null,pendingComparison:null,introComplete:true});
  timer=schedule(()=>{
   timer=null;if(closed||token!==revision)return;
   if(parsed.mode==='services'){
    const services=serviceMatches(text),reply=services.length?'This is a Cars24 service. Choose a service to continue.':'I could not match that service. Try a car model, budget or body type.';
    message('assistant',reply);patch({phase:'idle',stage:'services',services,results:[]});say(reply);return;
   }
   if(parsed.mode==='unknown'||parsed.unsupported.length){
    const reply=parsed.unsupported.length?`This preview cannot verify ${parsed.unsupported.join(' or ')}. Try model, budget, body type, fuel or transmission.`:'Try telling me a model, budget, body type, fuel or transmission.';
    message('assistant',reply);patch({phase:'idle',stage:state.results.length?'results':'conversation'});say(reply);return;
   }
   const cars=state.entryContext?entryMatches(parsed.filters):matchingCars(parsed.filters,!state.searchContext),alternatives=cars.length?[]:nearbyCars(parsed.filters);
   const first=cars[0],fit=first?(parsed.filters.seats?` The ${first.year} ${first.model} has ${first.seats} seats for your ${parsed.filters.seats}-person search.`:parsed.filters.cheapest?` The ${first.year} ${first.model} has the lowest listed price in this shortlist.`:parsed.filters.transmission==='Automatic'?` The ${first.year} ${first.model} is the newest automatic in this shortlist.`:''):'';
   const reply=cars.length?`I found ${cars.length} ${cars.length===1?'car':'cars'} in ${parsed.filters.city} that ${cars.length===1?'matches':'match'} your preferences.${fit}`:`No cars in this snapshot match those preferences${alternatives.length?'. Here are nearby alternatives; they differ from your request. Your filters are unchanged.':'. Try widening your budget or changing a preference.'}`;
   message('assistant',reply,{kind:cars.length?'results':alternatives.length?'alternatives':'conversation',carIds:(cars.length?cars:alternatives).map(car=>car.id),filters:parsed.filters});patch({phase:'idle',stage:cars.length?'results':'conversation',filters:parsed.filters,results:cars,selectedCar:cars[0]||null,introComplete:true});say(reply);
  },delay);
 }
 function entryMatches(filters){
  const primary=matchingCars(filters,!state.searchContext);
  const expanded=state.entryContext?.surface==='listing'||state.entryContext?.carIds?.some(id=>!CARS.some(car=>car.id===id));
  if(primary.length&&!expanded)return primary;
  return matchingCars(filters,false,ENTRY_CARS);
 }
 function entryOpening({narrate=false}={}){
  const context=state.entryContext;if(!context)return;
  if(context.journey==='sell'&&(context.vehicle?.registration||context.vehicle?.model)){
   const preview=buildSellPreview(context.vehicle,valuationCars);
   state={...state,sellPreview:preview,entryContext:{...context,vehicle:preview.vehicle},results:[],selectedCar:null};
   message('assistant',preview.text,{kind:'sell-estimate',sellPreview:preview,entry:true});liveSellPreviewId=messageId;
   patch({stage:'conversation',phase:'idle',journeyQuestion:{key:'continue',options:[{label:'Book an inspection',value:'sell'},{label:'Edit car details',value:'edit-vehicle'}]},services:[],error:'',introComplete:true});
   if(narrate)say(preview.text);return;
  }
  const city=state.filters.city,vehicle=context.vehicle||{},registration=vehicle.registration;
  if(context.journey==='challan'&&validRegistration(registration||'')){const data=showChallans(registration);if(narrate)say(state.messages.at(-1).text);return data;}
  let reply='',question=null,cars=state.results,kind='journey';
  if(context.journey==='all'){
   reply='Your AI co-driver for everything cars. Ask anything about selling, buying or owning a car.';kind='service-picker';cars=[];
  }else if(context.journey==='buy'){
   const summary=preferenceSummary(state.filters);
   question=context.surface==='listing'||context.surface==='detail'?null:buyQuestion(context.answered);
   if(question){cars=[];reply=context.answered.length?`I’ve kept your preferences: ${summary||'open to all cars'} in ${city}.`:`Let’s find your next car in ${city}.`;}
   else if(context.surface==='listing')reply=cars.length?`Here are the same ${cars.length} ${cars.length===1?'car you were':'cars you were'} browsing in ${city}${summary?` — ${summary}`:''}. The car in view is first.`:`Your listing has no cars with the current filters${summary?` — ${summary}`:''}. Which preference would you like to change?`;
   else if(context.answered.length)reply=cars.length?`Picking up from your preferences: ${summary||'open to all cars'} in ${city}. Here ${cars.length===1?'is 1 matching car':`are ${cars.length} matching cars`}.`:`I’ve kept your preferences: ${summary||'open to all cars'} in ${city}. No exact matches are available in this snapshot. You can change a preference; I won’t substitute other cars.`;
   else reply=`Let’s find your next car in ${city}.`;
   if(question)reply+=' '+question.text;
   kind=cars.length?'results':'journey';
  }else if(context.journey==='loans'){
   reply=context.loanApproval?`You have a sample loan approval of up to ₹${context.loanApproval.cap} lakh. Shall we continue your car-loan application?`:'I can help with your loan. Is it a car loan or a personal loan?';
   question={key:'loan',options:(context.loanApproval?['Continue car loan']:['Car loan','Personal loan']).map(label=>({label,value:label}))};cars=[];
  }else{
   const labels={sell:'sell your car',challan:'check and resolve your challans',checks:'arrange a car check',insurance:'explore car insurance',ownership:'manage your car'};
   const task=labels[context.journey]||'help with your car';
   if(!registration&&!vehicle.model){reply=`I can help you ${task}. What’s your vehicle registration number?`;question={key:'registration',options:context.journey==='sell'?[{label:'Enter car details instead',value:'manual'}]:[]};}
   else{const name=[vehicle.year,vehicle.make,vehicle.model].filter(Boolean).filter((part,index,parts)=>!index||!String(part).startsWith(parts[index-1]+' ')).join(' ');reply=`Let’s continue${context.journey==='sell'?' selling':''}${name?` your ${name}`:' with your vehicle'}${registration?` (${registration})`:''} in ${city}. ${context.journey==='sell'?'Your car details are already here. Continue to your price estimate and inspection options.':`I can help you ${task} without entering the registration again.`}`;question={key:'continue',options:[{label:context.journey==='sell'?'Continue selling my car':context.journey==='challan'?'Check my challans':'Continue',value:context.journey}]};}
   cars=[];
  }
  message('assistant',reply,{kind,carIds:cars.map(car=>car.id),filters:state.filters,entry:true,...(cars.some(car=>car.demoDifferences?.length)?{contextNote:'These are the same labelled alternatives from your listing; some preferences differ.'}:{})});
  patch({stage:kind==='service-picker'?'entry':cars.length?'results':'conversation',phase:'idle',results:cars,selectedCar:cars[0]||null,journeyQuestion:question,services:[],error:'',introComplete:true});
  if(narrate)say(reply);
 }
 function applyEntryContext(context,{force=false,opening=true}={}){
  if(closed||!context||(!force&&state.entryContext?.key===context.key))return;
  interrupt();introStarted=true;
  const {cars=[],...metadata}=context;for(const car of cars)contextCars.set(car.id,car);
  state={...state,sellPreview:null,entryContext:structuredClone({...metadata,carIds:cars.map(car=>car.id)}),filters:structuredClone(context.filters),results:[...cars],searchContext:null,comparison:null,pendingComparison:null,journeyQuestion:null,selectedCar:null};
  if(context.surface==='detail'||!opening){patch({stage:'conversation',phase:'idle',error:'',introComplete:true});return;}
  entryOpening();
 }
 function refreshInventory(){
  if(closed||state.entryContext?.journey!=='sell'||!state.sellPreview||state.sellPreview.estimate)return false;
  const preview=buildSellPreview(state.entryContext.vehicle,valuationCars);
  if(!preview?.estimate)return false;
  const turn=state.messages.findLast(message=>message.kind==='sell-estimate');
  if(!turn)return false;
  patch({sellPreview:preview,messages:state.messages.map(message=>message.id===turn.id?{...message,text:preview.text,sellPreview:preview}:message)});
  return true;
 }
 function chooseJourney(journey){
  if(closed||!JOURNEY_SERVICES.some(service=>service.id===journey))return;
  interrupt();const label=JOURNEY_SERVICES.find(service=>service.id===journey).label;message('user',label);
  const previous=state.entryContext||{vehicle:{},answered:[],filters:openFilters(city)};
  const buyFilters=state.entryContext?.journey==='buy'?structuredClone(state.filters):previous.buyFilters||openFilters(state.filters.city);
  state={...state,sellPreview:null,entryContext:{...previous,buyFilters,journey,surface:'service',answered:journey==='buy'?previous.answered||[]:[],key:previous.key?JSON.stringify([journey,...JSON.parse(previous.key).slice(1)]):JSON.stringify([journey])},filters:journey==='buy'?buyFilters:openFilters(state.filters.city),results:[],selectedCar:null,searchContext:null};
  if(journey==='buy'&&!buyQuestion(state.entryContext.answered))state={...state,results:entryMatches(state.filters)};
  for(const car of state.results)contextCars.set(car.id,car);entryOpening({narrate:true});
 }
 function answerPreference(key,value,label=value){
  if(closed||!state.entryContext||!BUY_FIELDS.includes(key))return;
  interrupt();message('user',label);
  const filters={...state.filters};if(key==='budget'){const [min,max]=value.split(':').map(Number);if(!Number.isFinite(min)||!Number.isFinite(max)||min>max)return;filters.min=min;filters.max=max;}else filters[key]=value;
  const answered=[...new Set([...state.entryContext.answered,key])];
  state={...state,filters,entryContext:{...state.entryContext,journey:'buy',surface:'service',answered},results:buyQuestion(answered)?[]:entryMatches(filters)};
  for(const car of state.results)contextCars.set(car.id,car);entryOpening({narrate:true});
 }
 function answerVehicle(field,value){
  if(closed||!state.entryContext||!['year','km','variant'].includes(field))return;
  const clean=String(value).trim(),number=Number(clean.replace(/[^0-9.]/g,''));
  const valid=field==='year'?/^\d{4}$/.test(clean)&&number>=1900&&number<=now().getFullYear():field==='km'?/\d/.test(clean)&&Number.isFinite(number)&&number>=0&&number<=500000:clean.length>0&&clean.length<=100;
  interrupt();message('user',clean);
  if(!valid){const reply=field==='year'?'Enter a valid four-digit registration year.':'Enter kilometres from 0 to 500,000.';message('assistant',reply);patch({phase:'idle',error:''});say(reply);return;}
  state={...state,entryContext:{...state.entryContext,vehicle:{...state.entryContext.vehicle,[field]:field==='km'?String(number):clean}}};entryOpening({narrate:true});
 }
 function selectLoanType(value){
  if(closed||state.entryContext?.journey!=='loans')return;value=/personal/i.test(value)?'Personal loan':'Car loan';interrupt();message('user',value);const reply=`Let’s continue your ${value==='Personal loan'?'personal-loan':'car-loan'} application in ${state.filters.city}. Your existing details will carry forward.`;message('assistant',reply);patch({entryContext:{...state.entryContext,loanType:value},journeyQuestion:{key:'continue',options:[{label:'Continue application',value:'loans'}]},stage:'conversation',phase:'idle'});say(reply);
 }
 function handleJourneyQuery(text){
  if(!state.entryContext)return false;
  const service=serviceFromQuery(text);if(service&&service!==state.entryContext.journey){chooseJourney(service);return true;}
  const question=state.journeyQuestion;if(!question)return false;
  if(state.entryContext.journey==='sell'){
   const registration=normalizeRegistration(text.replace(/^(?:my (?:car |vehicle )?(?:number|registration)(?: is)?|registration(?: number)?(?: is)?)\s*/i,''));
   if(question.key!=='vehicle'&&validRegistration(registration)){
    interrupt();message('user',text);state={...state,booking:null,sellPreview:null,entryContext:{...state.entryContext,vehicle:vehicleForEntry(state.entryContext.vehicle,registration)}};entryOpening({narrate:true});return true;
   }
   if(question.key==='continue'&&/^(?:(?:yes|yep|sure|okay|ok|continue)(?:[,.! ]|$)|(?:please )?(?:book|schedule|arrange|show)(?:[ ,]|$))/i.test(text)){
    message('user',text);beginInspection({record:false});return true;
   }
  }
  if(question.key.startsWith('vehicle-')){answerVehicle(question.key.slice(8),text);return true;}
  if(question.key==='loan'&&/^(?:continue (?:car loan)?|car loan|personal loan)$/i.test(text)){selectLoanType(/personal/i.test(text)?'Personal loan':'Car loan');return true;}
  if(question.key==='registration'){
   if(/\b(?:show|find|compare|buy)\b/i.test(text))return false;
   const registration=normalizeRegistration(text.replace(/^(?:my (?:car |vehicle )?(?:number|registration)(?: is)?|registration(?: number)?(?: is)?)\s*/i,''));
   interrupt();message('user',text);
   if(!validRegistration(registration)){const reply='Please enter a valid vehicle registration, such as DL01AB1234.';message('assistant',reply);patch({phase:'idle',error:''});say(reply);return true;}
   state={...state,entryContext:{...state.entryContext,vehicle:vehicleForEntry(state.entryContext.vehicle,registration)}};entryOpening({narrate:true});return true;
  }
  if(question.key==='vehicle'){
   if(/\b(?:show|find|search|buy)\b/i.test(text))return false;
   interrupt();message('user',text);const prior=state.entryContext.vehicle||{};const vehicle=prior.demoIdentity?{registration:prior.registration,city:prior.city}:{...prior};state={...state,booking:null,entryContext:{...state.entryContext,vehicle:{...vehicle,model:text,demoIdentity:false}}};entryOpening({narrate:true});return true;
  }
  if(BUY_FIELDS.includes(question.key)){
   const parsed=interpretFollowUp(text,state.filters),keys=parsed.explicit.filter(key=>['min','max','body','transmission','fuel','make','model'].includes(key));
   if(keys.length){interrupt();message('user',text);const answered=[...new Set([...state.entryContext.answered,...keys.map(key=>['min','max'].includes(key)?'budget':key)])];state={...state,filters:parsed.filters,entryContext:{...state.entryContext,journey:'buy',surface:'service',answered},results:buyQuestion(answered)?[]:entryMatches(parsed.filters)};for(const car of state.results)contextCars.set(car.id,car);entryOpening({narrate:true});return true;}
   if(/^(?:any|open to all|no preference|either|both)$/i.test(text)){answerPreference(question.key,question.key==='budget'?'0:50':'Any',text);return true;}
   interrupt();message('user',text);entryOpening({narrate:true});return true;
  }
  return false;
 }
 function continueSearch({query,filters,unsupported=[],complex=false}){
  if(closed)return;interrupt();introStarted=true;
  // Search has already resolved typed/voice intent and any selected shortcut.
  // Re-parsing its display label would overwrite that explicit model metadata.
  const applied={...(filters||interpretFollowUp(query,openFilters(city)).filters)};
  if(complex){
   patch({stage:'conversation',phase:'idle',query,transcript:query,filters:applied,results:[],selectedCar:null,services:[],introComplete:true,error:'',searchContext:{query,filters:{...applied},unsupported:[...unsupported],complex:true}});
   submit(query);return;
  }
  const parts=[applied.make!=='Any'?applied.make:null,applied.model!=='Any'?applied.model:null,applied.max<50?`under ₹${applied.max} lakh`:null,applied.city].filter(Boolean);
  const reply=unsupported.length?`Let’s work through “${query}”. I can’t verify ${unsupported.join(' or ')} in this listing snapshot. Which matters most: your budget, preferred model or transmission?`:`Let’s keep looking for “${query}”. I don’t have an exact match in this listing snapshot${parts.length?` for ${parts.join(', ')}`:''}. Would you like to change the budget, explore other brands, or search in another city?`;
  message('user',query);message('assistant',reply);
  patch({stage:'conversation',phase:'idle',query,transcript:query,filters:applied,results:[],selectedCar:null,services:[],introComplete:true,error:'',searchContext:{query,filters:{...applied},unsupported:[...unsupported]}});
  say(reply);
 }
 function intro(){
  if(closed||introStarted)return;introStarted=true;const token=revision;
  message('assistant',INTRODUCTION);
  patch({phase:'connecting',narration:{text:INTRODUCTION,revealed:0,active:true,started:false,kind:'intro',cue:true}});
  let released=false;
  const narrate=()=>{if(closed||token!==revision||released)return;released=true;say(INTRODUCTION,{introduction:true});};
  if(state.outputMode==='voice'&&speech.playCue){const started=speech.playCue(INTRO_CUE_URL,{onEnd:narrate,onError:narrate});if(started===false)narrate();}else narrate();

 }
 function startVoice({requestPermission=false}={}){
  if(closed)return;
  if(liveStatus==='checking'){const token=revision,audioToken=audioRevision;void liveReady.then(()=>{if(!closed&&token===revision&&audioToken===audioRevision)startVoice({requestPermission});});return;}
  if(liveStatus==='enabled'){
   interrupt();liveAssistantId=state.messages.filter(m=>m.role==='assistant').at(-1)?.id||null;liveUserId=null;
   patch({outputMode:'voice',phase:'connecting',error:'',errorCode:'',transcript:'',introComplete:true});
   void live.start({microphone:true,welcome:state.messages.filter(m=>m.role==='user').length?'':'Use the current journey, not a generic Buy greeting.'});return;
  }
  interrupt();const token=revision;
  patch({outputMode:'voice',phase:speech.supported?(!requestPermission&&state.permission==='granted'?'connecting':'permission-required'):'idle',stage:state.stage,error:'',errorCode:'',transcript:'',introComplete:true});
  const current=()=>!closed&&token===revision&&state.outputMode==='voice';
  let finalReceived=false,recognitionFailed=false;
  speech.start({
   requestPermission,
   onPermission:()=>{if(current())patch({permission:'granted',phase:'connecting'});},
   onStart:()=>{if(current())patch({phase:'listening',permission:'granted'});},
   onTranscript:({text,final})=>{if(!current())return;patch({transcript:text});if(final&&!finalReceived){finalReceived=true;submit(text);}},
   onEnd:()=>{if(!current()||finalReceived||recognitionFailed)return;patch({phase:'idle',error:'No speech was captured. Try the microphone again or choose an example.'});},
   onError:code=>{
    if(!current())return;recognitionFailed=true;
    const denied=['not-allowed','service-not-allowed'].includes(code);
    const error=code==='unsupported'?'Voice input is not supported in this browser. You can keep typing.':denied?'Allow Microphone in your browser permissions, then try again.':code==='network'?'The speech service could not connect. Try again, or open this preview in Chrome for voice chat.':code==='audio-capture'?'No microphone was found. Connect a microphone or keep typing.':code==='no-speech'?'I didn’t catch that. Tap to speak again.':'Voice input stopped. Tap to try again.';
    patch({phase:denied?'permission-denied':'idle',permission:denied?'denied':state.permission,error,errorCode:code});
   }
  });
 }
 function setOutputMode(mode){
  if(closed||!['text','voice'].includes(mode)||state.outputMode===mode)return;
  if(mode==='voice'){patch({outputMode:mode});return;}
  // Silence playback/capture without cancelling a pending answer or its text stream.
  live?.setVoice(false);continuousVoice=false;audioRevision++;state={...state,outputMode:mode};speech.stop();speech.cancelSpeech();speech.cancelCue?.();
  const streaming=state.phase==='streaming',finishingNarration=state.narration.active&&!streaming;
  patch({outputMode:mode,level:0,...(!['thinking','streaming'].includes(state.phase)?{phase:'idle'}:{}),...(finishingNarration?{narration:{...state.narration,active:false,cue:false,revealed:state.narration.text.length},introComplete:true}:{})});
 }
 function pauseVoice(){if(closed)return;continuousVoice=false;interrupt();patch({phase:'voice-paused',introComplete:true});}
 function stopSpeaking(){if(closed)return;interrupt();patch({phase:'idle',introComplete:true});}
 function selectCar(id,{entry=false,record=true}={}){if(closed)return;const car=typeof id==='object'?id:findCar(id);if(car)contextCars.set(car.id,car);if(!car)return;if(state.appointmentKind==='inspection')state={...state,appointmentKind:'test-drive',booking:null};interrupt();const reply=`Here are the details for the ${car.year} ${car.model}.`;if(record){message('user',`View details for the ${car.year} ${car.model}`);message('assistant',reply,{kind:'detail',car:{...car}});}patch({stage:'detail',selectedCar:car,phase:'idle',error:'',...(entry?{searchContext:null}:{})});if(record)say(reply);}
 function appointmentVehicle(){return state.appointmentKind==='inspection'?state.booking?.vehicle||state.entryContext?.vehicle||{}:state.selectedCar||state.booking?.car;}
 function appointmentTitle(){const car=appointmentVehicle();return car?[car.year,car.make&&!String(car.model||'').startsWith(car.make)?car.make:'',car.model].filter(Boolean).join(' ')||car.registration||'Your car':'Your car';}
 function syncAppointmentContext(){if(liveStatus==='enabled'&&!liveToolDepth)live.updateContext?.({appointmentKind:state.appointmentKind,booking:state.booking,appointmentDates:state.dates,availableSlots:BOOKING_SLOTS.filter(t=>!BOOKING_UNAVAILABLE.includes(t))});}
 function selectDate(date){
  date=resolveChatDate(date,state.dates);if(!date){patch({error:'Choose one of the available demo dates.'});return false;}
  patch({booking:{...(state.booking||{}),kind:state.appointmentKind,date,slot:'',status:'draft'},error:''});syncAppointmentContext();return true;
 }
 function selectSlot(date,slot){
  if(closed)return false;date=resolveChatDate(date||state.booking?.date,state.dates);slot=normalizeChatSlot(slot);
  if(!state.dates.includes(date)||!BOOKING_SLOTS.includes(slot)){patch({error:'Choose one of the available demo dates and times.'});return false;}
  if(BOOKING_UNAVAILABLE.includes(slot)){patch({error:'That demo time is unavailable. Choose another time.'});return false;}
  const inspection=state.appointmentKind==='inspection';
  patch({booking:{...(state.booking||{}),kind:state.appointmentKind,...(inspection?{vehicle:{...appointmentVehicle()},car:null,carId:null}:{carId:state.selectedCar?.id||state.booking?.carId,car:state.selectedCar||state.booking?.car}),date,slot,status:'draft'},error:''});syncAppointmentContext();return true;
 }
 function book(carOrId,date,slot,{record=true,immediate=false}={}){
  if(closed)return false;const inspection=state.appointmentKind==='inspection';
  const car=inspection?null:typeof carOrId==='object'?carOrId:findCar(carOrId);
  if(!inspection&&!car){patch({error:'Choose a car before selecting a demo test drive.'});return false;}
  const vehicle=inspection?appointmentVehicle():null;if(inspection&&!vehicle?.registration&&!vehicle?.model){patch({error:'Add your vehicle details before booking an inspection.'});return false;}
  interrupt();if(car)state={...state,selectedCar:car};
  if(!selectSlot(date,slot))return false;
  date=state.booking.date;slot=state.booking.slot;const title=appointmentTitle(),label=inspection?'inspection':'test drive';
  if(record)message('user',`Book ${inspection?'an inspection':'a test drive'} for the ${title} on ${date} at ${slot}`);
  const token=revision,reference=`DEMO-${inspection?'INS':car.id.slice(-4)}-${date.replaceAll('-','')}-${slot.replace(/\W/g,'')}`;
  const location=state.booking.location||(inspection?`Inspection centre, ${state.filters.city} (demo)`:car.location||car.city);
  patch({phase:'thinking',stage:'booking-pending',journeyQuestion:null,booking:{...state.booking,location,id:reference,reference,status:'pending'},error:''});
  const finish=()=>{
   timer=null;if(closed||token!==revision)return;
   const dateText=new Date(`${date}T12:00:00+05:30`).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'});
   const booking={...state.booking,status:'confirmed'},reply=`Your ${label} for the ${title} is scheduled for ${dateText} at ${slot}.`;
   message('assistant',reply,{kind:'booking',booking});patch({phase:'idle',stage:'confirmation',booking});say(reply);
  };
  if(immediate)finish();else timer=schedule(finish,delay);return true;
 }
 function cancelBooking({record=true}={}){
  if(closed||!state.booking)return;interrupt();const label=state.booking.kind==='inspection'?'inspection':'test drive';if(record)message('user',`Cancel my ${label}`);const booking={...state.booking,status:'cancelled'},reply=`Your ${label} has been cancelled.`;message('assistant',reply,{kind:'booking-update',booking});patch({phase:'idle',stage:'confirmation',booking,error:''});say(reply);
 }
 function beginInspection({record=true,location=''}={}){
  if(state.entryContext?.journey==='sell'&&!state.sellPreview&&(state.entryContext.vehicle?.registration||state.entryContext.vehicle?.model))entryOpening();
  const vehicle=state.entryContext?.vehicle||{};
  if(!vehicle.registration&&!vehicle.model){patch({error:'Tell me your vehicle registration or make and model first.'});return false;}
  interrupt();state={...state,appointmentKind:'inspection',selectedCar:null,booking:{kind:'inspection',vehicle:{...vehicle},location:location||`Inspection centre, ${state.filters.city} (demo)`,date:state.dates[0],slot:'',status:'draft'}};
  reschedule({record});return true;
 }
 function reschedule({record=true}={}){
  if(closed||state.appointmentKind!=='inspection'&&!state.selectedCar)return;interrupt();
  const kind=state.appointmentKind,booking={...(state.booking||{}),kind,date:state.booking?.date||state.dates[0],slot:state.booking?.slot||'',status:'draft'},label=kind==='inspection'?'inspection':'test drive';
  if(record)message('user',booking.reference?`Reschedule my ${label}`:`Book ${kind==='inspection'?'an inspection':'a test drive'} for the ${appointmentTitle()}`);
  const reply=booking.reference?`Choose a new date and time for your ${label}.`:`Choose a date and time for your ${label}, or tell me when you’d like to visit.`;
  message('assistant',reply,{kind:'booking-prompt',...(kind==='inspection'?{vehicle:{...appointmentVehicle()}}:{car:{...state.selectedCar}})});patch({phase:'idle',stage:'slots',booking,journeyQuestion:null,error:''});say(reply);
 }
 function showChallans(registration=state.entryContext?.vehicle?.registration,{record=false}={}){
  const clean=normalizeRegistration(registration||'');if(!validRegistration(clean))return {error:'Provide a valid registration first'};
  if(state.entryContext){const previous=state.entryContext.vehicle||{};state={...state,entryContext:{...state.entryContext,vehicle:previous.registration&&normalizeRegistration(previous.registration)!==clean?{registration:clean}:{...previous,registration:clean}}};}
  const data=demoChallans(clean);if(record)message('user','Show my demo challans');
  const reply=`Here are ${data.items.length} demo challans for ${clean}, totalling ₹${data.total.toLocaleString('en-IN')}. These are illustrative examples, not live vehicle records.`;
  message('assistant',reply,{kind:'challans',challans:data});patch({challans:data,stage:'conversation',journeyQuestion:null,error:''});return data;
 }
 function suspend(){
  if(closed)return;continuousVoice=false;const wasPending=state.booking?.status==='pending';interrupt();
  patch({phase:'idle',introComplete:true,...(wasPending?{stage:'slots',booking:{...state.booking,status:'draft'},error:'The demo booking was stopped before confirmation.'}:{})});
 }
 function close(){if(closed)return;for(const url of new Set(state.messages.flatMap(message=>(message.attachments||[]).map(file=>file.previewUrl).filter(Boolean))))URL.revokeObjectURL(url);suspend();closed=true;listeners.clear();speech.destroy();live?.destroy();}

 function liveContext(){
  const carData=car=>car?Object.fromEntries(['id','year','make','model','variant','price','city','km','fuel','transmission','body','seats'].filter(k=>car[k]!=null).map(k=>[k,car[k]])):null;
  return {journey:state.entryContext?.journey||'all',surface:state.entryContext?.surface||'chat',sellPreview:state.entryContext?.journey==='sell'?state.sellPreview:null,vehicle:state.entryContext?.vehicle||{},answered:state.entryContext?.answered||[],nextQuestion:state.journeyQuestion,loanType:state.entryContext?.loanType,loanApproval:state.entryContext?.loanApproval,filters:state.filters,selectedCar:buildCarDetailContext(state.selectedCar),visibleListingIds:state.entryContext?.carIds||[],recommendationIds:state.results.map(c=>c.id),catalogueSize:comparisonCars().length,catalogue:[...new Map([...(state.selectedCar?[state.selectedCar]:[]),...state.results,...comparisonCars()].map(c=>[c.id,c])).values()].slice(0,80).map(carData),appointmentKind:state.appointmentKind,appointmentDates:state.dates,availableSlots:BOOKING_SLOTS.filter(t=>!BOOKING_UNAVAILABLE.includes(t)),challans:state.challans,booking:state.booking?{kind:state.booking.kind,vehicle:state.booking.vehicle,location:state.booking.location,reference:state.booking.reference,status:state.booking.status,carId:state.booking.car?.id||state.booking.carId,date:state.booking.date,slot:state.booking.slot}:null,recentConversation:state.messages.slice(-24).map(m=>({role:m.role,text:m.text.slice(0,2500)})),inventoryStatus:'Dated local prototype snapshot, not live inventory',prices:'Lakh INR; general model knowledge does not establish Cars24 availability'};
 }
 function liveTurn(role,text){
  let id=role==='assistant'?liveAssistantId||liveSellPreviewId:liveUserId;
  if(id&&state.messages.some(m=>m.id===id))state={...state,messages:state.messages.map(m=>m.id===id?{...m,text,...(role==='assistant'?{liveResponse:true}:{})}:m)};
  else{message(role,text,role==='assistant'?{liveResponse:true}:{});id=messageId;if(role==='assistant')liveAssistantId=id;else liveUserId=id;}
 }
 function runLiveTool(name,args={}){
  const beforeMessage=messageId;liveToolDepth++;
  try{
   if(name==='get_context'){if(state.selectedCar?.snapshotVersion?.startsWith('cars24-demo-1000-')&&!state.selectedCar.detail)return fetchCarDetail(state.selectedCar).then(()=>liveContext());return liveContext();}
   if(name==='get_car_details'){const car=findCar(args.id||state.selectedCar?.id);if(!car)return {error:'Unknown car ID. No vehicle facts were substituted.'};const result=()=>{contextCars.set(car.id,car);patch({selectedCar:car});return buildCarDetailContext(car);};return car.snapshotVersion?fetchCarDetail(car).then(result):result();}
   if(name==='set_journey'){
    if(!['buy','sell','loans','challan','checks','insurance','ownership'].includes(args.journey))return {error:'Unknown journey'};
    if(JOURNEY_SERVICES.some(s=>s.id===args.journey))chooseJourney(args.journey);
    else{state={...state,entryContext:{...(state.entryContext||{}),journey:args.journey,answered:[],vehicle:state.entryContext?.vehicle||{},key:JSON.stringify([args.journey])}};entryOpening();}
   }else if(name==='search_cars'){
    if(typeof args.query!=='string')return {error:'Query required'};
    const parsed=interpretFollowUp(args.query,state.filters);if(parsed.unsupported?.length)return {error:'Unsupported inventory criteria',unsupported:parsed.unsupported};
    const cars=entryMatches(parsed.filters);cars.forEach(car=>contextCars.set(car.id,car));const text=cars.length?`Found ${cars.length} matching cars in ${parsed.filters.city}.`:'No exact matches in this catalogue. Your filters are retained.';
    message('assistant',text,{kind:cars.length?'results':'conversation',carIds:cars.map(c=>c.id),filters:parsed.filters});
    patch({filters:parsed.filters,results:cars,selectedCar:cars[0]||null,stage:cars.length?'results':'conversation',journeyQuestion:null});
    return {cars:cars.map(c=>({id:c.id,year:c.year,model:c.model,priceLakh:c.price,km:c.km,fuel:c.fuel,transmission:c.transmission,city:c.city})),filters:state.filters,displayed:true};
   }else if(name==='compare_cars'){
    if(typeof args.query!=='string')return {error:'Comparison query required'};
    const result=resolveComparison(args.query,{cars:comparisonCars(),currentCar:state.selectedCar,results:state.results,city:state.filters.city});
    if(!result||result.status!=='ready')return {error:'Two identifiable catalogue cars required'};
    recordComparison(result.comparison,args.query);return {displayed:true,comparison:state.comparison};
   }else if(name==='show_inspection_slots'){
    if(!beginInspection({record:false,location:typeof args.location==='string'?args.location.slice(0,200):''}))return {error:state.error};
    return {displayed:true,kind:'inspection',sellPreview:state.sellPreview,dates:state.dates,availableSlots:BOOKING_SLOTS.filter(t=>!BOOKING_UNAVAILABLE.includes(t)),selectedDate:state.booking.date};
   }else if(name==='select_appointment_slot'){
    if(state.stage!=='slots'||!state.booking)return {error:'Open appointment slots first'};
    const date=resolveChatDate(args.date||state.booking.date,state.dates),slot=normalizeChatSlot(args.slot);
    if(!selectSlot(date,slot)){patch({booking:{...state.booking,slot:'',status:'draft'}});return {error:state.error};}
    return {selected:true,kind:state.appointmentKind,date:state.booking.date,slot:state.booking.slot,confirmed:false};
   }else if(name==='confirm_appointment'){
    if(args.confirmed!==true)return {error:'Explicit user confirmation is required'};
    const date=resolveChatDate(args.date||state.booking?.date,state.dates),slot=normalizeChatSlot(args.slot||state.booking?.slot);
    if(state.booking?.status==='confirmed'&&state.booking.date===date&&state.booking.slot===slot)return {confirmed:true,booking:copyBooking(state.booking),alreadyConfirmed:true};
    if(state.stage!=='slots'||!state.booking)return {error:'Open the date/time picker and select a slot first'};
    const confirmed=book(state.selectedCar?.id,date,slot,{record:false,immediate:true});
    if(!confirmed)patch({booking:{...state.booking,slot:'',status:'draft'}});
    return confirmed?{confirmed:true,booking:copyBooking(state.booking),localDemo:true}:{error:state.error};
   }else if(name==='get_demo_challans'){
    return showChallans(args.registration||state.entryContext?.vehicle?.registration);
   }else if(name==='show_slots'&&state.entryContext?.journey==='sell'){
    if(!beginInspection({record:false}))return {error:state.error};
    return {displayed:true,kind:'inspection',sellPreview:state.sellPreview,dates:state.dates,availableSlots:BOOKING_SLOTS.filter(t=>!BOOKING_UNAVAILABLE.includes(t)),selectedDate:state.booking.date};
   }else if(['show_car','show_photos','show_emi','show_slots'].includes(name)){
    const car=findCar(args.id||state.selectedCar?.id);if(!car)return {error:'Unknown catalogue car; no action taken'};
    if(car.snapshotVersion?.startsWith('cars24-demo-1000-')&&!car.detail)return fetchCarDetail(car).then(()=>runLiveTool(name,args));
    if(name==='show_car')selectCar(car);
    else if(name==='show_slots'){state={...state,appointmentKind:'test-drive',booking:null};selectCar(car,{record:false});reschedule({record:false});}
    else{selectCar(car,{record:false});command(name==='show_photos'?'Show photos':'Show EMI options');}
    return {displayed:true,carId:car.id,carDetails:buildCarDetailContext(car),stage:state.stage,details:state.messages.at(-1)?.text,bookingConfirmed:false,...(name==='show_slots'?{dates:state.dates,availableSlots:BOOKING_SLOTS.filter(t=>!BOOKING_UNAVAILABLE.includes(t)),selectedDate:state.booking?.date}:{})};
   }else if(name==='update_vehicle'){
    if(!state.entryContext||!['sell','challan','checks','insurance','ownership'].includes(state.entryContext.journey))return {error:'Select a vehicle service first'};
    const previous=state.entryContext.vehicle||{};
    const differentRegistration=args.registration!=null&&normalizeRegistration(args.registration)!==normalizeRegistration(previous.registration||'');
    const correctingSample=previous.demoIdentity&&(args.make!=null||args.model!=null);
    const vehicle=differentRegistration?{city:previous.city}:correctingSample?{registration:previous.registration,city:previous.city}:{...previous};
    for(const field of ['registration','make','model','year','km','variant']){
     if(args[field]==null)continue;let value=String(args[field]).trim();if(value.length>100)return {error:'Vehicle detail too long'};
     if(field==='registration'){value=normalizeRegistration(value);if(!validRegistration(value))return {error:'Invalid registration'};}
     if(field==='year'&&(!/^\d{4}$/.test(value)||+value<1900||+value>now().getFullYear()))return {error:'Invalid registration year'};
     if(field==='km'&&(!/^\d+$/.test(value)||+value>500000))return {error:'Invalid kilometres'};
     vehicle[field]=value;
    }
    state={...state,booking:differentRegistration||correctingSample?null:state.booking,sellPreview:null,entryContext:{...state.entryContext,vehicle}};entryOpening();
   }else if(name==='set_buy_preference'){
    if(state.entryContext?.journey!=='buy'||!BUY_FIELDS.includes(args.field)||typeof args.value!=='string')return {error:'Invalid Buy preference'};
    answerPreference(args.field,args.value);
   }else if(name==='set_loan_type'){
    if(state.entryContext?.journey!=='loans'||!['Car loan','Personal loan'].includes(args.value))return {error:'Select a valid loan type'};selectLoanType(args.value);
   }else return {error:'Unsupported action; nothing changed'};
   return {updated:true,journey:state.entryContext?.journey,sellPreview:state.sellPreview,vehicle:state.entryContext?.vehicle,filters:state.filters,nextQuestion:state.journeyQuestion};
  }finally{if(messageId!==beforeMessage&&state.messages.at(-1)?.role==='assistant')liveAssistantId=messageId;liveToolDepth--;}
 }
 live?.bind({context:liveContext,
  onConnection:liveConnection=>{if(!closed)patch({liveConnection});},
  onPermission:()=>{if(!closed)patch({permission:'granted'});},
  onPhase:phase=>{if(!closed)patch({phase:state.outputMode==='text'&&['listening','speaking'].includes(phase)?'idle':phase});},
  onLevel:level=>{if(!closed)patch({level});},
  onInput:text=>{if(closed)return;if(!liveUserId){liveAssistantId=null;liveSellPreviewId=null;}liveTurn('user',text);patch({transcript:text,query:text,phase:'thinking',narration:{...state.narration,active:false},...(state.stage==='entry'||state.stage==='intro'?{stage:'conversation'}:{})});},
  onOutput:text=>{if(closed)return;liveTurn('assistant',text);patch({introComplete:true,error:'',narration:{text,revealed:text.length,active:false,started:true,kind:'response',cue:false}});},
  onComplete:()=>{liveUserId=null;liveAssistantId=null;},
  onInterrupted:()=>{liveUserId=null;liveAssistantId=null;if(!closed)patch({narration:{...state.narration,active:false},level:0});},
  onTool:runLiveTool,
  onError:error=>{if(!closed)patch({phase:error.code==='not-allowed'?'permission-denied':'idle',...(error.code==='not-allowed'?{permission:'denied'}:{}),error:error.message,errorCode:error.code,level:0,narration:{...state.narration,active:false}});}
 });
 function setVoiceSettings(value){
  if(closed)return;interrupt();const settings=saveVoiceSettings(value);liveStatus=state.liveConfigured&&settings.provider==='gemini'?'enabled':'disabled';
  patch({voiceSettings:settings,provider:liveStatus==='enabled'?'gemini-live':'browser',phase:'idle',error:'',level:0});
 }
 const api={
  reconnectLive(){if(liveStatus!=='enabled')return;live.stop();return live.start({microphone:state.outputMode==='voice',outputVoice:state.outputMode==='voice'});},
  setVoiceSettings,refreshVoiceSettings(){const settings=readVoiceSettings();if(JSON.stringify(settings)!==JSON.stringify(state.voiceSettings))setVoiceSettings(settings);},
  getGalleryState(key){const value=galleryStates.get(key);return value?{...value}:undefined;},setGalleryState(key,value){if(!closed)galleryStates.set(key,{...value});},
  setOutputMode,
  setContinuousVoice(enabled){continuousVoice=Boolean(enabled);},
  applyEntryContext,refreshInventory,chooseJourney,answerPreference,answerVehicle,selectLoanType,getCar:findCar,
  enterVehicleManually(){if(!state.entryContext)return;interrupt();message('user','Enter car details instead');const reply='What make and model is your car?';message('assistant',reply);patch({journeyQuestion:{key:'vehicle',options:[]},stage:'conversation',phase:'idle'});say(reply);},
  snapshot,subscribe(fn){if(closed)return()=>{};listeners.add(fn);fn(snapshot());return()=>listeners.delete(fn);},
  setListingContext(filters){if(closed)return;interrupt();patch({filters:{...openFilters(city),...filters},results:[],selectedCar:null,stage:state.messages.length?'conversation':'intro',searchContext:null,error:'',phase:'idle'});},
  recordComparison,chooseComparisonCar,comparisonCars,
  intro,continueSearch,takeSearchResults(){const turn=state.messages.filter(m=>m.kind==='results').at(-1);if(!state.searchContext||state.searchContext.complex||state.stage!=='results'||!state.results.length||!turn||turn.id===lastSearchHandoff)return null;lastSearchHandoff=turn.id;return {query:state.query,originQuery:state.searchContext.query,filters:{...state.filters},ai:true,need:null};},openConversation(){if(!closed){interrupt();patch({stage:'conversation',phase:'idle',introComplete:true,error:''});}},requestPermission(){if(!closed){interrupt();patch({phase:'permission-required',introComplete:true,error:''});}},startVoice,startListening:startVoice,pauseVoice,pause:pauseVoice,resume:startVoice,stopListening:pauseVoice,stopSpeaking,submit,submitExample(query){submit(query,{fresh:true});},
  selectCar,showResults({record=true}={}){if(!closed){interrupt();if(record)message('user','Show my search results');const reply=state.results.length?'Here are your search results.':'There are no search results yet. Tell me which car you would like.';message('assistant',reply,{kind:state.results.length?'results':'conversation',carIds:state.results.map(car=>car.id)});patch({phase:'idle',stage:state.results.length?'results':'conversation',selectedCar:null,error:''});say(reply);}},
  beginInspection,selectDate,showChallans,
  beginBooking(id){state={...state,appointmentKind:'test-drive',booking:null};selectCar(id,{record:false});if(state.selectedCar)reschedule();},selectSlot,book,confirmBooking(){return book(state.selectedCar,state.booking?.date,state.booking?.slot);},cancelBooking,reschedule,rescheduleBooking:reschedule,
  showSlots(){reschedule();},suspend,close,destroy:close
 };
 return api;
}
