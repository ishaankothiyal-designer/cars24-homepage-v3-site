import {activityForRequest,activityForTool,carGPTActivity} from './activity.js';
import {BRAIN_TOOLS,createBrainTools,estimateEmi} from './brain-tools.js';
import {buildContext} from './brain-context.js';
import {gptBrainEnabled} from './brain-flag.js';
import {applySearchAction,nextActions,parseClearPreference,questionFor} from './next-actions.js';
import {aiSearchEnabled,runSearchEngine,engineSearchBase,legacySearchFilters} from '../ai-search-runtime.js';
import {fetchCarDetail} from '../demo-inventory.bundle.js';
import {buildCarDetailContext,isCarFactQuestion,resolveCarReference,answerCarFact} from '../ui/car-detail-context.js';
import {readVoiceSettings,saveVoiceSettings} from '../ui/cargpt-voice-options.js';
import {demoChallans,normalizeChatSlot,resolveChatDate} from '../ui/cargpt-services.js';
import {CARS,matchingCars,nearbyCars} from './catalogue.js';
import {interpretQuery,matchingCars as filterInventory,openFilters,serviceMatches} from '../search-model.js';
import {createSpeechAdapter} from './speech.js';
import {ALL_DEMO_CARS,matches,normalizeRegistration,validRegistration} from '../model.js';
import {JOURNEY_SERVICES,BUSINESS_JOURNEYS,BUY_FIELDS,buyQuestion,preferenceSummary,serviceFromQuery} from './context.js';
import {resolveComparison,buildCarComparison,cloneComparison,rankComparisonListings} from '../ui/car-comparison.js';
import {rankSimilarCars} from '../ui/similar-cars.js';
import {buildSellPreview,sellVehicleName} from './sell-valuation.js';
import {monthlyPayment} from '../roadmap-model.js';
import {RECAP_PREFIX} from './live-protocol.js';
import {createProgressSpeech} from './progress-speech.js';
import {OUTSIDE_SCOPE,BUSINESS_ENTRY_OPTIONS,CARS24_SERVICES} from './ecosystem.js';
import {vehicleReply,mergeVehicleReply} from './vehicle-reply.js';
import {resolveVehicleModel,sameVehicleModel,vehicleModelKey,isWagonRFamily} from '../vehicle-models.js';
import {sameCity} from '../discovery-controls.js';

const ENTRY_CARS=ALL_DEMO_CARS;
const brainToolNames=new Set(BRAIN_TOOLS.map(tool=>tool.name));
const parallelLookups=new Set(['find_listings','get_car','get_business_context','calc_emi']);
const newLiveRequest=()=>({grounded:false,declined:false,tools:Promise.resolve(),lookups:[]});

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
function copyTurn(value){return {...value,...(value.finance?{finance:{...value.finance}}:{}),...(value.sellPreview?{sellPreview:structuredClone(value.sellPreview)}:{}),...(value.comparison?{comparison:cloneComparison(value.comparison)}:{}),...(value.comparisonAnchor?{comparisonAnchor:{...value.comparisonAnchor}}:{}),...(value.attachments?{attachments:value.attachments.map(file=>({...file}))}:{}),...(value.car?{car:{...value.car}}:{}),...(value.carIds?{carIds:[...value.carIds]}:{}),...(value.filters?{filters:{...value.filters}}:{}),...(value.booking?{booking:copyBooking(value.booking)}:{}),...(value.similarCars?{similarCars:value.similarCars.map(car=>({...car}))}:{}),...(value.serviceActions?{serviceActions:structuredClone(value.serviceActions)}:{}),...(value.previousResults?{previousResults:structuredClone(value.previousResults)}:{})};}

const speechSentences=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'sentence'}):null;
const speechWords=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'word'}):null;
const spokenMoney=value=>'₹'+value.toLocaleString('en-IN');

// Summaries use only facts already present in the visible reply or its cards.
export function spokenSummary(text,turn={}){
 const emi=text.match(/^For the (.+?) at .+?a (\d+%) down payment[\s\S]+?Over (\d+) months at an assumed (\d+%) annual interest, the estimated EMI is (₹[\d,]+\/month)/);
 if(emi)return `For the ${emi[1]}, the estimated EMI is ${emi[5]} over ${emi[3]} months, with ${emi[2]} down at an assumed ${emi[4]} annual interest. This is a demo estimate; final rates and approval depend on your profile.`;
 const finance=turn.finance;
 if(finance&&!turn.financeTopic&&turn.serviceActions?.length)return `The demo EMI is ${spokenMoney(finance.monthlyRupees)} per month over ${finance.months} months. You can review the estimate and the ${turn.serviceActions[0].label} action in chat.`;
 if(finance&&!turn.financeTopic)return `The demo estimate is ${spokenMoney(finance.monthlyRupees)} per month over ${finance.months} months. It assumes ${spokenMoney(finance.downRupees)} down and ${finance.ratePct}% annual interest.`;
 const breakdown=turn.kind==='results'&&turn.contextNote?.match(/^(\d+ in .+?)(?:, \d+ in nearby cities| · nearest first)/i);
 if(breakdown&&turn.resultCount&&turn.contextNote.endsWith(' · nearest first')){
  return `I found ${turn.resultCount} ${turn.resultCount===1?'car':'cars'}, including ${breakdown[1]}. The closest listings come first.`;
 }
 const car=turn.kind==='detail'&&turn.car;
 if(car&&Number.isFinite(car.price)&&Number.isFinite(car.km))return `The ${car.year} ${car.model} is listed at ₹${car.price.toFixed(2)} lakh. It has ${car.km.toLocaleString('en-IN')} kilometres on the clock.`;
 const preview=turn.sellPreview;
 if(preview?.range)return `${turn.vehicleNotice?turn.vehicleNotice+' ':''}${preview.vehicle.demoIdentity?'For the sample':'For your'} ${preview.name}, the rough demo estimate is ${preview.range}. An inspection will determine the final valuation.`;
 const plain=text.replace(/\[([^\]]+)\]\([^\n)]+\)/g,'$1').replace(/(?:https?:\/\/|www\.)\S+/g,'').replace(/[*_`#]+/g,'').replace(/\s+/g,' ').trim();
 const [first='',second='']=speechSentences?Array.from(speechSentences.segment(plain),part=>part.segment.trim()):plain.split(/(?<=[.!?])\s+/);
 const pair=[first,second].filter(Boolean).join(' ');
 const recap=first.length<125&&pair.length<=200?pair:first;
 if(recap.length<=220)return recap;
 const word=speechWords&&Array.from(speechWords.segment(recap)).findLast(part=>part.isWordLike&&part.index+part.segment.length<=200);
 const excerpt=word?recap.slice(0,word.index+word.segment.length):recap.slice(0,200).replace(/\s+\S*$/,'');
 return `${excerpt}… The details are in chat.`;
}

export function createCarGPTSession({city='Gurugram',speech=createSpeechAdapter(),schedule=setTimeout,cancel=clearTimeout,now=()=>new Date(),delay=450,activityDelay=typeof window==='undefined'?0:650,live=null,valuationCars=ENTRY_CARS,searchEngine=runSearchEngine,brain=gptBrainEnabled(),saveCar=()=>false}={}) {
 let state={voiceSettings:readVoiceSettings(),liveConfigured:false,liveConnection:'not-configured',phase:'idle',stage:'intro',activity:null,activityEnabled:brain,outputMode:'voice',permission:'unknown',transcript:'',query:'',messages:[],results:[],filters:openFilters(city),selectedCar:null,booking:null,appointmentKind:'test-drive',sellPreview:null,challans:null,error:'',supported:speech.supported,ttsSupported:speech.ttsSupported,level:0,introComplete:false,notice:CARGPT_NOTICE,dates:bookingDates(now()),services:[],entryContext:null,journeyQuestion:null,searchContext:null,engineFilters:null,comparison:null,pendingComparison:null,pendingAction:null,narration:{text:'',revealed:0,active:false,started:false,kind:'intro',cue:false}};
 let revision=0,buyTurn=0,audioRevision=0,timer=null,closed=false,introStarted=false,messageId=0,lastSearchHandoff=0,continuousVoice=false;
 const listeners=new Set(),contextCars=new Map(),galleryStates=new Map();
 let lastBrainUpdate='',brainOpening=null,activityTimer=null;
 const previewPause=brain?activityDelay:0;
 let liveStatus=live?'checking':'disabled',liveToolDepth=0,liveAssistantId=null,liveUserId=null,liveSellPreviewId=null;
 let liveFinance=null,queuedVoiceStart=null,playingLiveRecap=false,liveRequest=null;
 let pendingSearchSpeech=null;
 const progressSpeech=createProgressSpeech({play:(options,done)=>live?.playProgress?.(options,done),schedule,cancel,muteInput:value=>live?.setInputMuted?.(value)});
 const searchBase=()=>state.engineFilters??state.searchContext?.engineFilters??engineSearchBase(state.filters);
 const liveReady=live?live.configure().then(enabled=>{liveStatus=enabled&&state.voiceSettings.provider==='gemini'?'enabled':'disabled';if(!closed)patch({liveConfigured:enabled,liveConnection:enabled?'disconnected':'not-configured',provider:liveStatus==='enabled'?'gemini-live':'browser',supported:enabled||speech.supported,ttsSupported:enabled||speech.ttsSupported});return enabled;}):Promise.resolve(false);
 const comparisonCars=()=>{
  const unique=new Map();
  for(const car of [...contextCars.values(),...CARS,...ALL_DEMO_CARS]){
   const key=car.listingUrl||car.id;
   if(!unique.has(key))unique.set(key,car);
  }
  return [...unique.values()].filter(car=>car.available!==false&&!/^(sold|reserved|unavailable|under service)$/i.test(car.status||''));
 };
 const findCar=id=>contextCars.get(id)||CARS.find(car=>car.id===id)||ALL_DEMO_CARS.find(car=>car.id===id);
 const similarListings=car=>rankSimilarCars(car,comparisonCars().filter(candidate=>!car.listingUrl||candidate.listingUrl!==car.listingUrl),6);
 const snapshot=()=>({...state,engineFilters:state.engineFilters?structuredClone(state.engineFilters):null,sellPreview:state.sellPreview?structuredClone(state.sellPreview):null,entryContext:state.entryContext?structuredClone(state.entryContext):null,journeyQuestion:state.journeyQuestion?structuredClone(state.journeyQuestion):null,comparison:cloneComparison(state.comparison),pendingComparison:state.pendingComparison?{...state.pendingComparison,cars:state.pendingComparison.cars.map(car=>({...car}))}:null,filters:{...state.filters},messages:state.messages.map(copyTurn),results:[...state.results],booking:copyBooking(state.booking),dates:[...state.dates],services:[...state.services],narration:{...state.narration},galleryStates:Object.fromEntries([...galleryStates].map(([key,value])=>[key,{...value}]))});
 const emit=()=>{if(!closed)for(const fn of listeners)fn(snapshot());};
 const patch=next=>{
  const phase=next.phase;
  const clearActivity=phase&&!['thinking','connecting'].includes(phase)&&!((brainOpening||activityTimer!==null)&&phase==='listening');
  state={...state,...(clearActivity?{activity:null}:{}),...(phase&&phase!=='listening'?{transcript:''}:{}),...next,...(Object.hasOwn(next,'error')&&!Object.hasOwn(next,'errorCode')?{errorCode:''}:{})};
  const workingInVoice=liveStatus==='enabled'&&state.outputMode==='voice'&&!playingLiveRecap&&!brainOpening&&state.phase==='thinking'&&state.activity;
  const latest=state.messages.at(-1);
  const request=workingInVoice&&(liveRequest||pendingSearchSpeech||(latest?.role==='user'&&latest.id));
  if(request){
   const {voice,language}=state.voiceSettings;
   const progressLanguage=language==='automatic'&&/\p{Script=Devanagari}/u.test(state.query)?'hi':language;
   progressSpeech.update(request,{kind:state.activity.kind,voice,language:progressLanguage});
  }else progressSpeech.finish();
  emit();
  if(canStartQueuedVoice())queueMicrotask(()=>{
   if(closed||!canStartQueuedVoice())return;
   const options=queuedVoiceStart;queuedVoiceStart=null;startVoice(options);
  });
  if(brain&&['filters','engineFilters','selectedCar','results','entryContext','searchContext','pendingAction'].some(key=>Object.hasOwn(next,key)))syncBrainContext();
 };
 const working=(kind,car)=>brain?{activity:carGPTActivity(kind,car)}:{};
 const activityKind=text=>activityForRequest(text,{journey:state.entryContext?.journey,appointmentKind:state.appointmentKind});
 async function allowPreview(start){
  const remaining=previewPause-(performance.now()-start);
  if(remaining>0)await new Promise(resolve=>setTimeout(resolve,remaining));
 }
 function cancelLocalActivity(){if(activityTimer!==null){cancel(activityTimer);activityTimer=null;}}
 function showLocalActivity(kind,complete,car){
  if(!previewPause){complete();return;}
  const token=revision;
  patch({phase:'thinking',...working(kind,car),error:''});
  activityTimer=schedule(()=>{
   activityTimer=null;
   if(!closed&&token===revision)complete();
  },previewPause);
 }
 function clearTimers(){if(timer!==null){cancel(timer);timer=null;}}
 function interrupt({stopLive=false}={}){progressSpeech.stop();pendingSearchSpeech=null;liveSellPreviewId=null;playingLiveRecap=false;if(liveStatus==='enabled'&&(stopLive||!liveToolDepth)){liveRequest=null;live.stop();}revision++;clearTimers();cancelLocalActivity();speech.stop();speech.cancelSpeech();speech.cancelCue?.();state={...state,activity:null,liveResultReplyId:null,narration:{...state.narration,active:false,cue:false,revealed:state.narration.text.length}};if(state.booking?.status==='pending')state={...state,stage:'slots',booking:{...state.booking,status:'draft'},error:'The demo booking was stopped before confirmation.'};}
 function message(role,text,metadata={}){state={...state,messages:[...state.messages,copyTurn({...metadata,id:++messageId,role,text})]};}
 function say(text,{introduction=false,recap=false}={}){
  if(liveToolDepth)return;
  const pendingRevision=revision,pendingAudioRevision=audioRevision;
  if(progressSpeech.finish(()=>{
   if(!closed&&revision===pendingRevision&&audioRevision===pendingAudioRevision)say(text,{introduction,recap});
  }))return;
  if(liveStatus==='checking'){const token=revision;void liveReady.then(()=>{if(!closed&&token===revision)say(text,{introduction,recap});});return;}
  const turn=state.messages.at(-1);
  const spokenText=introduction?text:spokenSummary(text,turn?.role==='assistant'?turn:undefined);
  const token=revision,audioToken=audioRevision;
  const voiceCurrent=()=>!closed&&token===revision&&audioToken===audioRevision&&state.outputMode==='voice';
  if(liveStatus==='enabled'){
   if(state.outputMode==='text'){patch({phase:'idle'});return;}
   liveUserId=null;liveAssistantId=null;playingLiveRecap=true;
   void live.start({microphone:false,outputVoice:true}).then(()=>{
    if(!voiceCurrent()||!playingLiveRecap)return;
    return live.text(RECAP_PREFIX+spokenText,{onPlaybackEnd:()=>{
     if(!voiceCurrent()||!playingLiveRecap)return;
     playingLiveRecap=false;
     if(continuousVoice)void live.start({microphone:true});
     else patch({phase:'idle'});
    }});
   });
   return;
  }
  let completed=false;
  patch({phase:introduction||recap?'connecting':'streaming',narration:{text,spokenText,revealed:recap?text.length:0,active:!recap,started:false,kind:introduction?'intro':'response',cue:false}});
  const finish=error=>{
   if(closed||token!==revision||completed)return;completed=true;
   patch({phase:'idle',narration:{...state.narration,active:false,cue:false,revealed:text.length},introComplete:introduction?true:state.introComplete,...(error?{error:'Spoken playback is unavailable. You can read the response and choose an example.'}:{})});
   if(continuousVoice&&state.outputMode==='voice'&&(!error||recap)&&!introduction&&state.permission!=='denied'&&token===revision)timer=schedule(()=>{timer=null;if(continuousVoice&&token===revision&&!closed)startVoice({requestPermission:state.permission!=='granted'});},200);
  };
  const speak=()=>{
   if(closed||token!==revision||completed)return;
   if(state.outputMode==='text'){finish();return;}
   const current=()=>voiceCurrent()&&!completed;
   return speech.speak(spokenText,{
   onStart:()=>{if(current())patch({phase:'speaking',narration:{...state.narration,started:true}});},
   onBoundary:({charIndex,charLength=0})=>{
    if(!introduction||!current())return;
    const start=Math.max(0,Math.min(text.length,Number(charIndex)||0)),length=charLength>0?charLength:(text.slice(start).match(/^\S+/)?.[0].length||0);
    patch({narration:{...state.narration,revealed:Math.max(state.narration.revealed,Math.min(text.length,start+length))}});
   },onEnd:()=>{if(current())finish();},onError:()=>{if(current())finish(true);}
  });
  };
  if(introduction||recap){speak();return;}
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
 function showSimilar(car,text){
  interrupt();
  const cars=matchingCars({...openFilters(car.city),body:car.body},true)
   .filter(candidate=>candidate.id!==car.id&&candidate.listingUrl!==car.listingUrl)
   .sort((a,b)=>Math.abs(a.price-car.price)-Math.abs(b.price-car.price));
  const reply=cars.length?`Here are ${cars.length} other ${car.body} ${cars.length===1?'option':'options'} in ${car.city}, ordered by the closest listed price to the ${car.model}.`:`I couldn’t find another ${car.body} in this catalogue. Try a different body type or show all cars.`;
  message('user',text);
  message('assistant',reply,{kind:cars.length?'results':'conversation',carIds:cars.map(car=>car.id),...(!cars.length?{nextFilter:'budget'}:{})});
  patch({query:text,phase:'idle',stage:cars.length?'results':'conversation',results:cars,selectedCar:cars[0]||car,error:''});say(reply);
 }
 function command(text){
  const q=text.toLowerCase(),ordinal=q.match(/\b(first|second|third|1st|2nd|3rd)\b/);
  const contextualCar=state.selectedCar||state.results[0];
  if(/\bsimilar\b/.test(q)&&contextualCar){
   showSimilar(contextualCar,text);return true;
  }
  const index=ordinal?({first:0,second:1,third:2,'1st':0,'2nd':1,'3rd':2})[ordinal[1]]:null;
  let action=null,reply='',metadata={};
  if(/\b(?:photos?|images?|gallery)\b/.test(q)){
   action=()=>{if(contextualCar)patch({stage:'gallery',selectedCar:contextualCar,phase:'idle',error:''});};reply=contextualCar?`Here are all the photos of the ${contextualCar.year} ${contextualCar.model} — take a closer look!`:'Choose a car first, then I can show its original listing photos.';if(contextualCar)metadata={kind:'gallery',car:{...contextualCar}};
  }else if(/\b(?:emi|loans?|finance)\b/.test(q)&&contextualCar){
   const finance=estimateEmi(contextualCar);
   if(finance.error)return false;
   action=()=>{};metadata={finance};
   const {priceRupees:price,downRupees,months,monthlyRupees}=finance,principal=price-downRupees,money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
   const totalInterest=monthlyPayment(price,downRupees,finance.ratePct,months)*months-principal;
   reply=`For the ${contextualCar.year} ${contextualCar.model} at ${money(price)}, a 20% down payment is ${money(downRupees)} and you would finance ${money(principal)}. Over ${months} months at an assumed 12% annual interest, the estimated EMI is ${money(monthlyRupees)}/month. Total interest is approximately ${money(totalInterest)}. This demo estimate excludes lender fees; final rates and approval depend on your profile.`;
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
  interrupt();message('user',text);
  const finish=()=>{
   patch({query:text,error:'',phase:'idle'});action();
   if(reply){message('assistant',reply,metadata);emit();say(reply);}
  };
  const kind=activityKind(text);
  if(['emi','photos','details'].includes(kind))showLocalActivity(kind,finish,contextualCar);
  else finish();
  return true;
 }
 function recordComparison(comparison,query=comparison.query,{record=true,narrate=true,showCities=false}={}){
  if(closed)return;
  interrupt();const value=cloneComparison(comparison);
  value.cars.forEach(car=>contextCars.set(car.id,car));
  if(record)message('user',query||`Compare ${value.cars.map(car=>car.year+' '+car.model).join(' with ')}`);
  const finish=()=>{
   const label=car=>car.city?`${car.model} in ${car.city}`:car.model;
   const locations=showCities?`I found a ${label(value.cars[0])} and a ${label(value.cars[1])}.`:'';
   const reply=[locations,value.recommendation.text].filter(Boolean).join(' ');
   message('assistant',reply,{kind:'comparison',comparison:value});
   patch({stage:'comparison',phase:'idle',comparison:value,pendingComparison:null,selectedCar:value.cars.find(car=>car.id===value.recommendation.winnerId)||value.cars[0],query:query||value.query,introComplete:true,error:''});
   if(narrate)say(reply);
  };
  if(record)showLocalActivity('compare',finish);else finish();
 }

 function askComparison(result,query,{record=true}={}){
  interrupt();if(record)message('user',query);
  message('assistant',result.prompt,{kind:'comparison-picker',comparisonAnchor:result.cars[0]||null});
  patch({stage:'comparison',phase:'idle',pendingComparison:{cars:result.cars},query,introComplete:true,error:''});say(result.prompt);
 }
 function handleComparisonQuery(text,{voice=false}={}){
  const compare=/\b(?:compare|comparison|versus|vs)\b/i.test(text);
  if(!compare||/\b(?:emi|financing|loan|insurance|challans?|book|test[ -]drive|inspection|sell|under|budget)\b/i.test(text))return false;
  const city=state.filters.city,cars=comparisonCars();
  const asksForOptions=/\b(?:what|which|show|list)\b.*\b(?:available|options|listings)\b.*\b(?:to compare|can i compare|for comparison|could i compare)[?.!\s]*$/i.test(text);
  if(asksForOptions&&!isWagonRFamily(text)&&!resolveVehicleModel(text,cars)){
   if(/\b(?:only|within|above|below|diesel|petrol|automatic|manual|electric|suvs?|sedans?|hatchbacks?)\b/i.test(text))return false;
   const filters={...openFilters(city),...state.filters,city:null};
   const candidates=filterInventory(filters,cars);
   const pair=state.comparison?.cars??state.pendingComparison?.cars??[];
   const body=pair[0]?.body;
   const relevant=body&&pair.every(car=>car.body===body)?candidates.filter(car=>car.body===body):[];
   const pool=relevant.length>=2?relevant:candidates;
   const currentPair=pair.filter(car=>pool.some(candidate=>candidate.id===car.id));
   const models=new Set();
   const options=[...currentPair,...rankComparisonListings(pool,city,state.results)].filter(car=>{
    const key=isWagonRFamily(car.model)?'wagon r':vehicleModelKey(car.model);
    if(models.has(key))return false;
    models.add(key);return true;
   }).slice(0,6);
   if(options.length<2){
    askComparison({cars:options,prompt:'I found fewer than two models with your current preferences. You can choose another listing to compare.'},text,{record:!voice});
    return true;
   }
   const outside=options.some(car=>!sameCity(car.city,city));
   let lead=` The shortlist starts with listings closest to ${city}.`;
   if(currentPair.length)lead=options[1].id===currentPair[1]?.id?' The two cars we discussed are first.':' A car from your comparison is first.';
   const reply=`Here are ${options.length} models you can compare.${lead}${outside?' Each card shows its listing location.':''}`;
   interrupt();if(!voice)message('user',text);
   message('assistant',reply,{kind:'results',carIds:options.map(car=>car.id)});
   patch({query:text,stage:'results',phase:'idle',results:options,error:'',journeyQuestion:null,introComplete:true});
   say(reply);return true;
  }
  const result=resolveComparison(text,{cars,currentCar:state.selectedCar,results:state.results,previous:state.comparison,pending:state.pendingComparison,city});
  if(!result)return false;
  if(result.status==='ready'){
   if(!voice)message('user',text);
   recordComparison(result.comparison,text,{record:false,showCities:true});
  }else askComparison(result,text,{record:!voice});
  return true;
 }
 function chooseComparisonCar(id,anchorId=''){
  const car=findCar(id),anchor=anchorId?findCar(anchorId):null;if(!car)return;
  if(anchor&&(anchor.id===car.id||anchor.listingUrl&&anchor.listingUrl===car.listingUrl))return;
  if(anchor){recordComparison(buildCarComparison([anchor,car],{query:`Compare ${anchor.year} ${anchor.model} with ${car.year} ${car.model}`}));return;}
  askComparison({cars:[car],prompt:`Which car would you like to compare with the ${car.year} ${car.model}?`},`Compare the ${car.year} ${car.model}`);
 }
 async function sourceAnswer(car,text){
  interrupt();const token=revision;message('user',text);patch({selectedCar:car,query:text,phase:'thinking',...working('details',car),error:'',introComplete:true});
  const start=performance.now();
  try{await fetchCarDetail(car);await allowPreview(start);if(closed||revision!==token)return;const answer=answerCarFact(car,text);message('assistant',answer.text,{kind:'conversation',sourceCarId:car.id,sourceUrl:answer.sourceUrl,snapshotVersion:car.snapshotVersion});patch({selectedCar:car,phase:'idle',stage:'conversation'});say(answer.text);}catch{if(!closed&&revision===token){message('assistant','This car’s detail record could not be loaded. Please retry; I cannot confirm missing vehicle facts.');patch({phase:'idle',error:'Car details unavailable'});}}
 }
 async function refineSearch(action){
  const base=searchBase(), updated=applySearchAction(base,action);
  const anyMake=action.field==='make'&&action.value==='Any';
  const hadMake=Boolean(base.include.make.length||base.include.model.length||base.unstockedMakes?.length);
  interrupt();const token=revision;
  message('user',action.label);
  patch({query:action.label,transcript:'',phase:'thinking',...working('refine'),stage:'conversation',error:''});
  const start=performance.now();
  const result=await searchEngine({query:'Show cars',city:state.filters.city,profile:state.searchContext?.profile,baseFilters:updated,expandedCities:brain});
  await allowPreview(start);
  if(closed||token!==revision)return;
  if(!result){
   message('assistant','I couldn’t refresh the cars. Your previous filters are still selected.');
   patch({phase:'idle',stage:'conversation'});return;
  }
  const acknowledgement=anyMake?(hadMake?'I removed the make and model filters.':'I’ll keep the make open.'):null;
  showEngineSearch(result,action.label,{acknowledgement});
 }
 function runNextAction(id){
  if(closed)return;
  const action=nextActions(state).find(item=>item.id===id);
  if(!action)return;
  if(action.type==='filter'){void refineSearch(action);return;}
  if(action.type==='reply'){submit(action.label);return;}
  if(action.type==='details'){selectCar(action.carId);return;}
  if(action.type==='test-drive'){beginBooking(action.carId);return;}
  if(action.type==='similar'){
   const car=findCar(action.carId);if(car)showSimilar(car,action.label);
   return;
  }
  if(action.type==='question'){
   const text=questionFor(action.field);
   interrupt();message('user',action.label);message('assistant',text,{nextFilter:action.field});
   patch({stage:'conversation',phase:'idle',query:action.label});say(text);return;
  }
  if(action.type==='finance'){
   const car=findCar(action.carId);if(!car)return;
   const currentEstimate=state.messages.at(-1)?.finance;
   const finance=currentEstimate??estimateEmi(car);
   if(finance.error)return;
   const money=value=>'₹'+value.toLocaleString('en-IN');
   const estimate=currentEstimate?`This ${car.model} estimate`:`The default ${car.model} estimate`;
   const reply=action.topic==='down-payment'
    ?`${estimate} uses ${money(finance.downRupees)} as the down payment. That leaves ${money(finance.priceRupees-finance.downRupees)} to finance.`
    :`${estimate} uses a ${finance.months}-month term at ${finance.ratePct}% annual interest. The estimated EMI is ${money(finance.monthlyRupees)} per month.`;
   interrupt();message('user',action.label);message('assistant',reply,{finance,financeTopic:action.topic});
   patch({phase:'idle',query:action.label});say(reply);return;
  }
  if(action.type==='compare'){
   const [first,second]=action.ids.map(findCar);
   if(!first||!second)return;
   const query=`Compare ${first.model} and ${second.model}`;
   recordComparison(buildCarComparison([first,second],{query}),query);
  }
 }
 function canTryBuySearch(text){
  if(!aiSearchEnabled())return false;
  if(/\b(?:compare|versus|vs|test[ -]drive|book(?:ing)?|reschedule|reserve|photos?|gallery|registration|challans?|sell)\b/i.test(text))return false;
  if(/^(?:show|open|view) (?:me )?(?:the )?(?:first|second|third|this|that|details?)/i.test(text))return false;
  if(/^(?:what|how|why|does|do|is|can|tell me about)\b/i.test(text)&&isCarFactQuestion(text))return false;
  if(serviceFromQuery(text))return false;
  const carWords=/\b(?:cars?|gaadi|gadi|suvs?|sedans?|hatchbacks?)\b/i;
  const request=/\b(?:show|find|buy|want|need|looking for|search(?: for)?)\b/i.test(text)&&carWords.test(text);
  if(state.stage==='slots'||state.stage==='booking-pending')return request;
  const journey=state.entryContext?.journey;
  if(journey==='buy'||state.searchContext||state.engineFilters)return true;
  return !journey||journey==='all'?carWords.test(text):request;
 }
 async function tryBuySearch(text,{fresh=false,voice=false}={}){
  const turn=++buyTurn,version=revision,start=performance.now(),kind=activityKind(text);
  if(brain&&!voice)pendingSearchSpeech=Symbol();
  if(brain)patch({phase:'thinking',...working(kind,state.selectedCar),error:''});
  const restart=fresh||/\b(start over|new search|reset|all cars|clear filters)\b/i.test(text);
  const engine=await searchEngine({query:text,city:state.filters.city,profile:state.searchContext?.profile,
   baseFilters:restart?undefined:searchBase(),requireCarIntent:true,expandedCities:brain});
  if(closed||version!==revision||turn!==buyTurn)return true;
  if(!engine)return false;
  if(brain&&kind==='think')patch(working('search'));
  if(!voice&&previewPause){message('user',text);patch({query:text});}
  await allowPreview(start);
  if(closed||version!==revision||turn!==buyTurn)return true;
  interrupt();
  if(!voice&&!previewPause)message('user',text);
  if(state.entryContext)state={...state,entryContext:{...state.entryContext,journey:'buy'}};
  patch({query:text,comparison:null,pendingComparison:null});
  showEngineSearch(engine,text);
  return true;
 }
 function submit(query,{attachments=[],fresh=false,checkInventory=true,continuingSearch=false}={}){
  const text=String(query||'').trim().slice(0,600);if(!text||closed)return;
  if(!continuingSearch){progressSpeech.stop();pendingSearchSpeech=null;}
  if(state.transcript)patch({transcript:''});
  cancelLocalActivity();
  if(!attachments.length&&(handleAppointmentFollowUp(text)||brain&&handleBrainOffer(text)))return;
  if(brain&&!attachments.length&&handleComparisonQuery(text))return;
  if(!attachments.length&&handleBusinessFollowUp(text))return;
  if(!fresh&&!attachments.length){
   const clear=!state.journeyQuestion&&(state.searchContext||state.engineFilters)?parseClearPreference(text):null;
   const option=nextActions(state).find(item=>item.type==='filter'&&item.label.toLowerCase()===text.toLowerCase());
   if(clear||option){void refineSearch(clear?{field:clear,value:'Any',label:text}:option);return;}
  }
  if((state.searchContext?.engineFilters||state.engineFilters)&&/^(show the closest cars|change my budget|change colour|tell you what i need)$/i.test(text)){
   interrupt();message('user',text);
   const closest=/^show the closest cars/i.test(text);
   const nextFilter=/^change my budget/i.test(text)?'budget':/^change colour/i.test(text)?'colour':null;
   const prior=state.messages.findLast(turn=>turn.carIds?.length);
   const reply=closest?'Here are the closest cars from your search.':questionFor(nextFilter)||'Tell me what matters most in your next car.';
   message('assistant',reply,closest&&prior?{kind:prior.kind,carIds:prior.carIds,carDifferences:prior.carDifferences}:{nextFilter});
   patch({query:text,transcript:'',phase:'idle',stage:'conversation'});
   if(state.outputMode==='voice')say(reply);return;
  }
  if(checkInventory&&!attachments.length&&(!brain||liveStatus==='disabled')&&canTryBuySearch(text)){
   void tryBuySearch(text,{fresh}).then(found=>{if(!found)submit(text,{attachments,fresh,checkInventory:false,continuingSearch:true});});return;
  }
  buyTurn++;
  if(liveStatus==='checking'){const token=revision;void liveReady.then(()=>{if(!closed&&token===revision)submit(text,{attachments,fresh,checkInventory:brain&&checkInventory});});return;}
  if(liveStatus==='enabled'){
   if(attachments.length){patch({error:'Live CarGPT currently accepts voice and text. Attached files have not been sent.'});return;}
   if(playingLiveRecap)interrupt();
   brainOpening=null;clearTimers();speech.stop();speech.cancelSpeech();liveAssistantId=null;liveUserId=null;liveSellPreviewId=null;
   liveRequest=brain?newLiveRequest():null;
   message('user',text);
   patch({query:text,phase:'thinking',...working(activityKind(text),state.selectedCar),error:'',introComplete:true,liveResultReplyId:null,narration:{...state.narration,active:false},...(state.stage==='entry'||state.stage==='intro'?{stage:'conversation'}:{})});
   live.setVoice(state.outputMode==='voice');live.updateContext?.(liveContext());void live.text(text);return;
  }
  if(brain){
   if((state.entryContext?.journey!=='buy'&&handleJourneyQuery(text))||command(text))return;
   void fallbackBrainTurn(text);
   return;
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
  patch({stage:state.stage==='intro'?'conversation':state.stage,query:text,phase:'thinking',error:'',services:[],journeyQuestion:null,selectedCar:null,comparison:null,pendingComparison:null,introComplete:true});
  timer=schedule(async ()=>{
   timer=null;if(closed||token!==revision)return;
   if(state.engineFilters||state.searchContext?.engineFilters){
    const restart=fresh||/\b(start over|new search|reset|all cars|clear filters)\b/i.test(text);
    const engine=await searchEngine({query:text,city:state.filters.city,profile:state.searchContext?.profile,baseFilters:restart?undefined:searchBase(),expandedCities:brain});
    if(closed||token!==revision)return;
    if(engine){showEngineSearch(engine,text);return;}
    message('assistant','I couldn’t refresh the cars. Your previous filters are still selected.');
    patch({phase:'idle',stage:'conversation'});return;
   }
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
 async function openBrainResults({narrate=false,baseFilters=searchBase(),fallback=null}={}){
  const version=revision,opening={},start=performance.now();
  brainOpening=opening;
  patch({stage:'conversation',phase:'thinking',...working('search'),journeyQuestion:null,introComplete:true});
  try{
   const engine=await searchEngine({query:'Show cars',city:state.filters.city,baseFilters,typedFilters:true,expandedCities:true})||fallback;
   await allowPreview(start);
   if(closed||version!==revision||brainOpening!==opening)return;
   if(engine)showEngineSearch(engine,'',{narrate});
   else{message('assistant','The inventory couldn’t load. Try searching again.');patch({phase:'idle'});}
  }finally{if(brainOpening===opening)brainOpening=null;}
 }
 function entryOpening({narrate=false,guided=false,showStatus=true,vehicleNotice=''}={}){
  const context=state.entryContext;if(!context)return;
  if(context.journey==='sell'&&(context.vehicle?.registration||context.vehicle?.model)){
   const finish=()=>{
    const preview=buildSellPreview(context.vehicle,valuationCars);
    state={...state,sellPreview:preview,entryContext:{...context,vehicle:preview.vehicle},results:[],selectedCar:null};
    const reply=vehicleNotice?[preview.text,vehicleNotice].join(' '):preview.text;
    message('assistant',reply,{kind:'sell-estimate',sellPreview:preview,entry:true,vehicleNotice});liveSellPreviewId=messageId;
    patch({stage:'conversation',phase:'idle',journeyQuestion:{key:'continue',options:[{label:'Book an inspection',value:'sell'},{label:'Edit car details',value:'edit-vehicle'}]},services:[],error:'',introComplete:true});
    if(narrate)say(reply);
   };
   if(showStatus)showLocalActivity('valuation',finish);else finish();
   return;
  }
  const city=state.filters.city,vehicle=context.vehicle||{},registration=vehicle.registration;
  if(context.journey==='challan'&&validRegistration(registration||'')){
   showLocalActivity('challan',()=>{showChallans(registration);patch({phase:'idle'});if(narrate)say(state.messages.at(-1).text);});return;
  }
  const serviceChoices=BUSINESS_ENTRY_OPTIONS[context.journey];
  if(serviceChoices){
   const reply=serviceChoices.text;
   message('assistant',reply,{kind:'journey',entry:true});
   patch({stage:'services',phase:'idle',results:[],selectedCar:null,journeyQuestion:null,services:serviceChoices.intents.map(intent=>CARS24_SERVICES[intent]),error:'',introComplete:true});
   if(narrate)say(reply);
   return;
  }
  if(brain&&context.journey==='buy'){
   void openBrainResults({narrate});return;
  }
  let reply='',question=null,cars=state.results,kind='journey';
  if(context.journey==='all'){
   reply='Your AI co-driver for everything cars. Ask anything about selling, buying or owning a car.';kind='service-picker';cars=[];
  }else if(context.journey==='buy'){
   const summary=preferenceSummary(state.filters);
   question=context.surface==='listing'||context.surface==='detail'||(!guided&&summary)?null:buyQuestion(context.answered);
   if(question){cars=[];reply=context.answered.length?`I’ve kept your preferences: ${summary||'open to all cars'} in ${city}.`:`Let’s find your next car in ${city}.`;}
   else if(context.surface==='listing')reply=cars.length?`Here are the same ${cars.length} ${cars.length===1?'car you were':'cars you were'} browsing in ${city}${summary?` — ${summary}`:''}. The car in view is first.`:`Your listing has no cars with the current filters${summary?` — ${summary}`:''}. Which preference would you like to change?`;
   else if(context.answered.length||summary)reply=cars.length?`Picking up from your preferences: ${summary||'open to all cars'} in ${city}. Here ${cars.length===1?'is 1 matching car':`are ${cars.length} matching cars`}.`:`I’ve kept your preferences: ${summary||'open to all cars'} in ${city}. No exact matches are available in this snapshot. You can change a preference; I won’t substitute other cars.`;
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
  state={...state,sellPreview:null,engineFilters:context.engineFilters??null,entryContext:structuredClone({...metadata,carIds:cars.map(car=>car.id)}),filters:structuredClone(context.filters),results:[...cars],searchContext:null,comparison:null,pendingComparison:null,journeyQuestion:null,selectedCar:null};
  if(brain)syncBrainContext();
  if(context.surface==='detail'||!opening){patch({stage:'conversation',phase:'idle',error:'',introComplete:true});return;}
  entryOpening();
 }
 function refreshInventory(){
  if(closed||state.entryContext?.journey!=='sell'||!state.sellPreview||state.sellPreview.estimate)return false;
  const preview=buildSellPreview(state.entryContext.vehicle,valuationCars);
  if(!preview?.estimate)return false;
  const turn=state.messages.findLast(message=>message.kind==='sell-estimate');
  if(!turn)return false;
  patch({sellPreview:preview,messages:state.messages.map(message=>message.id===turn.id?{...message,text:[preview.text,message.vehicleNotice].filter(Boolean).join(' '),sellPreview:preview}:message)});
  return true;
 }
 function chooseJourney(journey,{record=true,text}={}){
  const service=BUSINESS_JOURNEYS.find(option=>option.id===journey);
  if(closed||!service)return;
  interrupt();if(record)message('user',text||service.label);
  const previous=state.entryContext||{vehicle:{},answered:[],filters:openFilters(city)};
  const buyFilters=state.entryContext?.journey==='buy'?structuredClone(state.filters):previous.buyFilters||openFilters(state.filters.city);
  const vehicle=previous.vehicle?.demoIdentity&&journey!=='sell'?{city:previous.vehicle.city,registration:previous.vehicle.registration}:previous.vehicle;
  state={...state,sellPreview:null,challans:null,entryContext:{...previous,vehicle,buyFilters,journey,surface:'service',answered:journey==='buy'?previous.answered||[]:[],key:previous.key?JSON.stringify([journey,...JSON.parse(previous.key).slice(1)]):JSON.stringify([journey])},filters:journey==='buy'?buyFilters:openFilters(state.filters.city),results:[],selectedCar:null,searchContext:null,engineFilters:null};
  if(!brain&&journey==='buy'&&(preferenceSummary(state.filters)||!buyQuestion(state.entryContext.answered)))state={...state,results:entryMatches(state.filters)};
  for(const car of state.results)contextCars.set(car.id,car);entryOpening({narrate:true});
 }
 function answerPreference(key,value,label=value,{record=true}={}){
  if(closed||!state.entryContext||!BUY_FIELDS.includes(key))return;
  interrupt();if(record&&!brain)message('user',label);
  const filters={...state.filters};if(key==='budget'){const [min,max]=value.split(':').map(Number);if(!Number.isFinite(min)||!Number.isFinite(max)||min>max)return;filters.min=min;filters.max=max;}else filters[key]=value;
  if(brain){
   const draft=key==='budget'?{...searchBase(),min:filters.min||null,max:filters.max<60?filters.max:null}:applySearchAction(searchBase(),{field:key,value});
   state={...state,engineFilters:draft};
  }
  const answered=[...new Set([...state.entryContext.answered,key])];
  state={...state,filters,entryContext:{...state.entryContext,journey:'buy',surface:'service',answered},results:brain||buyQuestion(answered)?[]:entryMatches(filters)};
  for(const car of state.results)contextCars.set(car.id,car);entryOpening({narrate:true,guided:true});
 }
 function answerVehicle(field,value,{record=true}={}){
  if(closed||!state.entryContext||!['year','km','variant'].includes(field))return;
  const clean=String(value).trim(),number=Number(clean.replace(/[^0-9.]/g,''));
  const valid=field==='year'?/^\d{4}$/.test(clean)&&number>=1900&&number<=now().getFullYear():field==='km'?/\d/.test(clean)&&Number.isFinite(number)&&number>=0&&number<=500000:clean.length>0&&clean.length<=100;
  interrupt();if(record)message('user',clean);
  if(!valid){const reply=field==='year'?'Enter a valid four-digit registration year.':'Enter kilometres from 0 to 500,000.';message('assistant',reply);patch({phase:'idle',error:''});say(reply);return;}
  state={...state,entryContext:{...state.entryContext,vehicle:{...state.entryContext.vehicle,[field]:field==='km'?String(number):clean}}};entryOpening({narrate:true});
 }
 function selectLoanType(value,{record=true,text}={}){
  if(closed||state.entryContext?.journey!=='loans')return;
  const loanType=/personal/i.test(value)?'Personal loan':'Car loan';
  interrupt();if(record)message('user',text||loanType);
  showLocalActivity('loan',()=>{
   const reply=`Let’s continue your ${loanType==='Personal loan'?'personal-loan':'car-loan'} application in ${state.filters.city}. Your existing details will carry forward.`;
   message('assistant',reply);
   patch({entryContext:{...state.entryContext,loanType},journeyQuestion:{key:'continue',options:[{label:'Continue application',value:'loans'}]},stage:'conversation',phase:'idle'});
   say(reply);
  });
 }

 function enterVehicleManually({record=true}={}){
  if(!state.entryContext)return;
  interrupt();if(record)message('user','Enter car details instead');
  const reply='What make and model is your car?';
  message('assistant',reply);
  patch({journeyQuestion:{key:'vehicle',options:[]},stage:'conversation',phase:'idle'});
  say(reply);
 }
 function handleBusinessFollowUp(text,{voice=false}={}){
  const entry=state.entryContext;
  if(!entry)return false;
  const {journey}=entry,question=state.journeyQuestion?.key;
  const firstQuestion=text.split(/[.!?]/,1)[0].trim();
  if(journey==='sell'&&/^(?:which|what) (?:car|vehicle) (?:(?:were|are) we (?:discussing|talking about)|did I mention)$/i.test(firstQuestion)){
   const vehicle=state.sellPreview?.vehicle||entry.vehicle||{};
   let mentionedVehicle;
   for(const turn of state.messages.slice(-12).reverse()){
    if(turn.role!=='user'||turn.text===text)continue;
    const mention=vehicleReply(turn.text,valuationCars);
    if(mention.model){mentionedVehicle=mention;break;}
   }
   const name=sellVehicleName(mentionedVehicle||vehicle);
   if(name&&(mentionedVehicle||vehicle.model)){
    const reply=vehicle.demoIdentity&&!mentionedVehicle?`The demo uses a sample ${name}.`:`We were discussing the ${name}.`;
    interrupt();
    if(!voice)message('user',text);
    message('assistant',reply);
    patch({query:text,transcript:'',phase:'idle',activity:null,error:''});
    say(reply);
    return true;
   }
  }
  const service=serviceFromQuery(text);
  if(journey==='loans'&&question==='loan'&&/^(?:continue (?:car loan)?|(?:a |the )?(?:used.car loan|car loan|personal loan))[.!]?$/i.test(text)){
   selectLoanType(text,{record:!voice,text});return true;
  }
  if(service&&service!=='buy'&&service!==journey){
   chooseJourney(service,{record:!voice,text});return true;
  }
  if(state.stage==='services'&&BUSINESS_ENTRY_OPTIONS[journey]){
   const label=text.toLowerCase().replace(/^(?:show me |i want |i need |please )|[.!?]+$/g,'');
   const action=state.services.find(option=>option.label.toLowerCase()===label);
   if(action){
    interrupt();if(!voice)message('user',text);
    const reply=action.description.replace(/[.!?]+$/,'')+' below.';
    message('assistant',reply);
    patch({phase:'idle',services:[action],error:''});say(reply);return true;
   }
  }
  if(journey==='sell'&&question==='registration'&&/^enter car details instead[.!]?$/i.test(text)){
   enterVehicleManually({record:!voice});return true;
  }
  if(journey==='sell'&&question==='continue'&&/^(?:(?:yes|yep|sure|okay|ok|continue)(?:[.!]?|,? please[.!]?)|(?:(?:yes|sure|okay|ok),?\s+)?(?:please )?(?:book|schedule|arrange|show)(?: me)?(?: (?:an?|the|my|available))? (?:inspection(?: (?:slots|times))?|test[ -]drive)[.!]?)$/i.test(text)){
   if(!voice)message('user',text);
   beginInspection({record:false});return true;
  }
  if(journey==='sell'&&question?.startsWith('vehicle-')&&/^[\d,. ]+(?:km)?$/i.test(text)){
   answerVehicle(question.slice(8),text,{record:!voice});return true;
  }
  if(!['sell','challan'].includes(journey)||!['registration','vehicle','continue'].includes(question))return false;
  // A multi-topic request still goes to the model and its business tools.
  // Only intercept a focused answer to the active service's vehicle question.
  if(/\b(?:what|how|why|when|compare|buy|search|find|show|insurance|loans?|emi|fastag|also)\b/i.test(text))return false;
  const {registration,invalidRegistration:malformed,make,model,year}=vehicleReply(text,valuationCars);
  const invalidRegistration=malformed||(!registration&&question==='registration'&&/^[\d\s-]+$/.test(text));
  if(journey==='challan'&&!registration&&!invalidRegistration)return false;
  if(journey==='sell'&&!registration&&!invalidRegistration&&!(model&&['vehicle','registration'].includes(question)))return false;
  interrupt();
  if(!voice)message('user',text);
  if(invalidRegistration&&(journey==='challan'||!model)){
   const reply=journey==='challan'?'Please check the registration number so I can look up the demo challans.':'Please double-check the registration number, or enter the make and model instead.';
   message('assistant',reply);patch({query:text,transcript:'',phase:'idle',error:''});say(reply);return true;
  }
  const current=invalidRegistration?{...entry.vehicle,registration:undefined}:entry.vehicle;
  const updates={...(registration&&{registration}),...(model&&{model,make}),...(model&&year&&+year<=now().getFullYear()&&{year})};
  state={...state,...(state.booking?.kind==='inspection'&&state.booking.status!=='confirmed'?{booking:null}:{}),sellPreview:null,query:text,transcript:'',entryContext:{...entry,vehicle:mergeVehicleReply(current,updates)}};
  entryOpening({narrate:true,vehicleNotice:invalidRegistration?'Please double-check the registration number. I’ve kept the model you gave me.':''});
  return true;
 }
 function handleJourneyQuery(text){
  if(!state.entryContext)return false;
  const service=serviceFromQuery(text);
  if(service==='buy'&&service!==state.entryContext.journey){chooseJourney(service);return true;}
  const question=state.journeyQuestion;if(!question)return false;
  if(question.key.startsWith('vehicle-')){answerVehicle(question.key.slice(8),text);return true;}
  if(!brain&&BUY_FIELDS.includes(question.key)){
   const parsed=interpretFollowUp(text,state.filters),keys=parsed.explicit.filter(key=>['min','max','body','transmission','fuel','make','model'].includes(key));
   if(keys.length){interrupt();message('user',text);const answered=[...new Set([...state.entryContext.answered,...keys.map(key=>['min','max'].includes(key)?'budget':key)])];state={...state,filters:parsed.filters,entryContext:{...state.entryContext,journey:'buy',surface:'service',answered},results:buyQuestion(answered)?[]:entryMatches(parsed.filters)};for(const car of state.results)contextCars.set(car.id,car);entryOpening({narrate:true,guided:true});return true;}
   if(/^(?:any|open to all|no preference|either|both)$/i.test(text)){answerPreference(question.key,question.key==='budget'?'0:50':'Any',text);return true;}
   return false;
  }
  return false;
 }
 function showEngineSearch(engine,text,{opening=false,narrate=true,acknowledgement=null,fromLiveTool=false,label}={}){
  const isService=['services','vehicle services'].includes(engine.route);
  const isClosest=engine.route==='Car GPT';
  const ids=isService?[]:engine.results.slice(0,brain?6:isClosest?3:12).map(item=>item.id);
  const cars=ids.map(findCar).filter(Boolean);
  const differences=Object.fromEntries(engine.results.slice(0,ids.length).map(item=>[item.id,item.differences]));
  const summary=engine.gptOpening?.text||(isService?'Choose a service to continue.':opening
   ?`I found ${engine.results.length} ${engine.results.length===1?'car':'cars'} for “${text}”.`
   :`I found ${engine.results.length} ${engine.results.length===1?'car':'cars'}.`);
  const reply=[acknowledgement,summary].filter(Boolean).join(' ');
  const filters=legacySearchFilters(engine.filters,state.filters.city||city);
  const replies=engine.gptOpening?.replies;
  const metadata={kind:cars.length?(isClosest?'alternatives':'results'):'conversation',carIds:cars.map(car=>car.id),carDifferences:differences,resultCount:engine.results.length,
   resultLabel:label,contextNote:!isClosest?engine.notice:undefined,...(narrate?{engineReply:true}:{}),...(replies?{replies}:{})};
  const existingReply=brain&&fromLiveTool&&liveAssistantId;
  if(existingReply){
   updateLiveReply(turn=>{
    if(!cars.length&&turn.carIds?.length)return turn;
    const previous=turn.carIds?.length&&turn.carIds.join()!==metadata.carIds.join()
     ?[...(turn.previousResults||[]),{kind:turn.kind,carIds:turn.carIds,carDifferences:turn.carDifferences,resultLabel:turn.resultLabel,contextNote:turn.contextNote}]:turn.previousResults;
    return {...turn,...metadata,previousResults:previous,text:turn.liveResponse?turn.text:reply};
   });
  }else message('assistant',reply,metadata);
  const retained=existingReply&&state.messages.at(-1)?.carIds?.length;
  patch({filters,engineFilters:engine.filters,results:!cars.length&&retained?state.results:cars,selectedCar:null,stage:isService?'services':cars.length&&!isClosest?'results':'conversation',
   phase:fromLiveTool?'thinking':'idle',error:'',services:engine.services,searchContext:state.searchContext?{...state.searchContext,filters,engineFilters:engine.filters,complex:true}:null,
   journeyQuestion:null,introComplete:true,liveResultReplyId:fromLiveTool&&(cars.length||retained)?(existingReply||messageId):null});
  if(narrate&&state.outputMode==='voice')say([reply,!isClosest?engine.notice:null].filter(Boolean).join(' '));
  return {reply,cars};
 }
 function continueSearch({query,filters,unsupported=[],complex=false,engine}){
  if(closed)return;interrupt();introStarted=true;
  // Search has already resolved typed/voice intent and any selected shortcut.
  // Re-parsing its display label would overwrite that explicit model metadata.
  const applied={...(filters||(brain?openFilters(city):interpretFollowUp(query,openFilters(city)).filters))};
  if(engine){
   message('user',query);
   patch({query,filters:applied,outputMode:'text',introComplete:true,
    searchContext:{query,filters:applied,complex:true,engineFilters:engine.filters,profile:engine.carGptContext?.profile,...(brain?{handoff:engine.carGptContext}:{})}});
   if(brain&&!engine.results.length&&engine.filters.unstockedMakes?.length&&engine.filters.colours?.length){
    void openBrainResults({baseFilters:engine.filters,fallback:engine});return;
   }
   showEngineSearch(engine,query,{opening:true});return;
  }
  if(complex){
   patch({stage:'conversation',phase:'idle',query,filters:applied,results:[],selectedCar:null,services:[],introComplete:true,error:'',searchContext:{query,filters:{...applied},unsupported:[...unsupported],complex:true}});
   submit(query);return;
  }
  const parts=[applied.make!=='Any'?applied.make:null,applied.model!=='Any'?applied.model:null,applied.max<50?`under ₹${applied.max} lakh`:null,applied.city].filter(Boolean);
  const reply=unsupported.length?`Let’s work through “${query}”. I can’t verify ${unsupported.join(' or ')} in this listing snapshot. Which matters most: your budget, preferred model or transmission?`:`Let’s keep looking for “${query}”. I don’t have an exact match in this listing snapshot${parts.length?` for ${parts.join(', ')}`:''}. Would you like to change the budget, explore other brands, or search in another city?`;
  message('user',query);message('assistant',reply);
  patch({stage:'conversation',phase:'idle',query,filters:applied,results:[],selectedCar:null,services:[],introComplete:true,error:'',searchContext:{query,filters:{...applied},unsupported:[...unsupported]}});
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
 function voiceStartReady(){return !state.narration.active&&!state.liveResultReplyId&&!['thinking','streaming','connecting','speaking'].includes(state.phase);}
 function canStartQueuedVoice(){return queuedVoiceStart&&liveStatus!=='checking'&&(!queuedVoiceStart.recap||voiceStartReady());}
 function startVoice({requestPermission=false,recap=state.outputMode==='text'}={}){
  if(closed)return;
  if(liveStatus==='checking'||(recap&&!voiceStartReady())){queuedVoiceStart={requestPermission,recap};return;}
  queuedVoiceStart=null;
  const reply=state.messages.at(-1);
  if(recap&&reply?.role==='assistant'&&reply.text&&reply.text!==INTRODUCTION&&(liveStatus==='enabled'||speech.ttsSupported)){
   interrupt();continuousVoice=true;
   patch({outputMode:'voice',phase:'idle',error:'',transcript:'',introComplete:true});
   say(reply.text,{recap:true});return;
  }
  if(liveStatus==='enabled'){
   if(!brainOpening&&activityTimer===null)interrupt();
   liveAssistantId=state.messages.filter(m=>m.role==='assistant').at(-1)?.id||null;liveUserId=null;
   patch({outputMode:'voice',phase:'connecting',error:'',errorCode:'',transcript:'',introComplete:true});
   void live.start({microphone:true,welcome:brainOpening||activityTimer!==null||state.results.length||(state.entryContext?.journey==='buy'&&preferenceSummary(state.filters))||state.messages.some(m=>m.role==='user')?'':'Use the current journey, not a generic Buy greeting.'});return;
  }
  if(!brainOpening&&activityTimer===null)interrupt();
  const token=revision;
  patch({outputMode:'voice',phase:speech.supported?(!requestPermission&&state.permission==='granted'?'connecting':'permission-required'):'idle',stage:state.stage,error:'',errorCode:'',transcript:'',introComplete:true});
  const current=()=>!closed&&token===revision&&state.outputMode==='voice';
  let finalReceived=false,recognitionFailed=false,speechEnded=false;
  speech.start({
   requestPermission,
   onPermission:()=>{if(current())patch({permission:'granted',phase:'connecting'});},
   onStart:()=>{if(current())patch({phase:'listening',permission:'granted'});},
   onSpeechEnd:()=>{if(current()){speechEnded=true;if(state.transcript)patch({transcript:''});}},
   onTranscript:({text,final})=>{
    if(!current()||finalReceived)return;
    if(final){finalReceived=true;submit(text);}
    else if(!speechEnded)patch({transcript:text});
   },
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
  if(mode==='text')queuedVoiceStart=null;
  if(closed||!['text','voice'].includes(mode)||state.outputMode===mode)return;
  if(mode==='voice'){patch({outputMode:mode});return;}
  // Silence playback/capture without cancelling a pending answer or its text stream.
  progressSpeech.stop();
  const stoppedRecap=playingLiveRecap;
  if(stoppedRecap){playingLiveRecap=false;live.stop();}
  live?.setVoice(false);continuousVoice=false;audioRevision++;state={...state,outputMode:mode};speech.stop();speech.cancelSpeech();speech.cancelCue?.();
  const streaming=state.phase==='streaming',finishingNarration=state.narration.active&&!streaming;
  patch({outputMode:mode,level:0,...(stoppedRecap||!['thinking','streaming'].includes(state.phase)?{phase:'idle'}:{}),...(finishingNarration?{narration:{...state.narration,active:false,cue:false,revealed:state.narration.text.length},introComplete:true}:{}),...((brainOpening||activityTimer!==null)&&state.activity?{phase:'thinking'}:{})});
 }
 function pauseVoice(){if(closed)return;queuedVoiceStart=null;continuousVoice=false;interrupt({stopLive:true});patch({phase:'voice-paused',introComplete:true});}
 function stopSpeaking(){if(closed)return;interrupt({stopLive:true});patch({phase:'idle',introComplete:true});}
 function selectCar(id,{entry=false,record=true}={}){
  if(closed)return;
  const car=typeof id==='object'?id:findCar(id);if(!car)return;
  contextCars.set(car.id,car);
  if(brain&&entry&&state.entryContext?.surface==='listing'){patch({selectedCar:car});return;}
  if(state.appointmentKind==='inspection')state={...state,appointmentKind:'test-drive',booking:null};
  interrupt();
  const reply=`Here are the details for the ${car.year} ${car.model}.`;
  const finish=()=>{
   message('assistant',reply,{kind:'detail',car:{...car}});
   patch({stage:'detail',selectedCar:car,phase:'idle',error:'',...(entry?{searchContext:null}:{})});
   if(record)say(reply);
  };
  if(record){message('user',`View details for the ${car.year} ${car.model}`);showLocalActivity('details',finish,car);}
  else finish();
 }

 function appointmentVehicle(){return state.appointmentKind==='inspection'?state.booking?.vehicle||state.entryContext?.vehicle||{}:state.selectedCar||state.booking?.car;}
 function beginBooking(id){
  const car=findCar(id);if(closed||!car)return;
  state={...state,appointmentKind:'test-drive',booking:null,pendingAction:null};
  selectCar(car,{record:false});reschedule();
 }
 function appointmentTitle(){const car=appointmentVehicle();return car?[car.year,car.make&&!String(car.model||'').startsWith(car.make)?car.make:'',car.model].filter(Boolean).join(' ')||car.registration||'Your car':'Your car';}
 function openAppointmentPicker(kind,{car,date,slot='',pendingAction=null}={}){
  const inspection=kind==='inspection';
  const current=state.booking?.kind===kind?state.booking:null;
  const vehicle=inspection?current?.vehicle||state.entryContext?.vehicle:null;
  if(inspection?!(vehicle?.registration||vehicle?.model):!car)return null;
  const previous=inspection||current?.carId===car.id?current:null;
  const booking={...previous,kind,status:'draft',date:date||previous?.date||state.dates[0],slot,
   ...(inspection?{vehicle,location:previous?.location||`Inspection centre, ${state.filters.city} (demo)`}:{car,carId:car.id,location:car.location||car.city})};
  patch({appointmentKind:kind,booking,stage:'slots',selectedCar:inspection?null:car,pendingAction,journeyQuestion:null,error:''});
  return booking;
 }
 function handleAppointmentFollowUp(text,{voice=false}={}){
  if(state.stage!=='slots'&&state.stage!=='confirmation'&&!state.pendingAction)return false;
  const choice=/^(?:(?:okay|ok|yes|no)[, ]+)?(?:i (?:want|need|would like) to |i['’]d like to |(?:can|could) (?:i|you) |let me )?(?:please )?(?:choose|pick|select|see|show(?: me)?|change) (?:(?:a |the )?(?:different|another|other|new|available) |my )?(?:dates?(?: and times?)?|times?(?: slots?)?|slots?)(?: as well| instead| please)?[?.!\s]*$/i;
  if(!choice.test(text))return false;
  const kind=state.booking?.kind||state.appointmentKind;
  const car=state.booking?.car||findCar(state.pendingAction?.id)||state.selectedCar;
  if(kind==='test-drive'&&!car)return false;
  interrupt();
  if(!voice)message('user',text);
  const label=kind==='inspection'?'inspection':'test drive';
  const reply=`Choose a date and time for your ${label} below.`;
  message('assistant',reply);
  openAppointmentPicker(kind,{car});
  patch({phase:'idle',query:text,introComplete:true});say(reply);
  return true;
 }
 function syncAppointmentContext(){
  if(brain){syncBrainContext();return;}
  if(liveStatus==='enabled'&&!liveToolDepth)live.updateContext?.({appointmentKind:state.appointmentKind,booking:state.booking,appointmentDates:state.dates,availableSlots:BOOKING_SLOTS.filter(t=>!BOOKING_UNAVAILABLE.includes(t))});
 }
 function selectDate(date){
  date=resolveChatDate(date,state.dates);if(!date){patch({error:'Choose one of the available demo dates.'});return false;}
  patch({booking:{...(state.booking||{}),kind:state.appointmentKind,date,slot:'',status:'draft'},pendingAction:null,error:''});syncAppointmentContext();return true;
 }
 function selectSlot(date,slot){
  if(closed)return false;date=resolveChatDate(date||state.booking?.date,state.dates);slot=normalizeChatSlot(slot);
  if(!state.dates.includes(date)||!BOOKING_SLOTS.includes(slot)){patch({error:'Choose one of the available demo dates and times.'});return false;}
  if(BOOKING_UNAVAILABLE.includes(slot)){patch({error:'That demo time is unavailable. Choose another time.'});return false;}
  const inspection=state.appointmentKind==='inspection';
  patch({booking:{...(state.booking||{}),kind:state.appointmentKind,...(inspection?{vehicle:{...appointmentVehicle()},car:null,carId:null}:{carId:state.selectedCar?.id||state.booking?.carId,car:state.selectedCar||state.booking?.car}),date,slot,status:'draft'},pendingAction:null,error:''});syncAppointmentContext();return true;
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
  patch({phase:'thinking',...working(inspection?'confirmInspection':'confirmDrive'),stage:'booking-pending',journeyQuestion:null,booking:{...state.booking,location,id:reference,reference,status:'pending'},error:''});
  const finish=()=>{
   timer=null;if(closed||token!==revision)return;
   const dateText=new Date(`${date}T12:00:00+05:30`).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Kolkata'});
   const booking={...state.booking,status:'confirmed'},reply=`Your ${label} for the ${title} is scheduled for ${dateText} at ${slot}.`;
   const similarCars=car?similarListings(car).map(({id,model})=>({id,model})):[];
   message('assistant',reply,{kind:'booking',booking,similarCars});patch({phase:'idle',stage:'confirmation',booking});say(reply);
  };
  if(immediate&&(liveStatus==='enabled'||!previewPause))finish();else timer=schedule(finish,Math.max(immediate?0:delay,previewPause));return true;
 }
 function cancelBooking({record=true}={}){
  if(closed||!state.booking)return;interrupt();const label=state.booking.kind==='inspection'?'inspection':'test drive';if(record)message('user',`Cancel my ${label}`);const booking={...state.booking,status:'cancelled'},reply=`Your ${label} has been cancelled.`;message('assistant',reply,{kind:'booking-update',booking});patch({phase:'idle',stage:'confirmation',booking,error:''});say(reply);
 }
 function beginInspection({record=true,location=''}={}){
  if(state.entryContext?.journey==='sell'&&!state.sellPreview&&(state.entryContext.vehicle?.registration||state.entryContext.vehicle?.model))entryOpening({showStatus:false});
  const vehicle=state.entryContext?.vehicle||{};
  if(!vehicle.registration&&!vehicle.model){patch({error:'Tell me your vehicle registration or make and model first.'});return false;}
  interrupt();state={...state,appointmentKind:'inspection',selectedCar:null,booking:{kind:'inspection',vehicle:{...vehicle},location:location||`Inspection centre, ${state.filters.city} (demo)`,date:state.dates[0],slot:'',status:'draft'}};
  reschedule({record});return true;
 }
 function reschedule({record=true}={}){
  if(closed||state.appointmentKind!=='inspection'&&!state.selectedCar)return;interrupt();
  const kind=state.appointmentKind,booking={...(state.booking||{}),kind,date:state.booking?.date||state.dates[0],slot:state.booking?.slot||'',status:'draft',...(kind==='test-drive'?{car:state.selectedCar,carId:state.selectedCar.id}:{})},label=kind==='inspection'?'inspection':'test drive';
  if(record)message('user',booking.reference?`Reschedule my ${label}`:`Book ${kind==='inspection'?'an inspection':'a test drive'} for the ${appointmentTitle()}`);
  const reply=booking.reference?`Choose a new date and time for your ${label}.`:`Choose a date and time for your ${label}, or tell me when you’d like to visit.`;
  showLocalActivity(kind==='inspection'?'inspection':'drive',()=>{
   message('assistant',reply,{kind:'booking-prompt',...(kind==='inspection'?{vehicle:{...appointmentVehicle()}}:{car:{...state.selectedCar}})});patch({phase:'idle',stage:'slots',booking,journeyQuestion:null,error:''});say(reply);
  });
 }
 function showChallans(registration=state.entryContext?.vehicle?.registration,{record=false}={}){
  const clean=normalizeRegistration(registration||'');if(!validRegistration(clean))return {error:'Provide a valid registration first'};
  if(state.entryContext){const previous=state.entryContext.vehicle||{};state={...state,entryContext:{...state.entryContext,vehicle:previous.registration&&normalizeRegistration(previous.registration)!==clean?{registration:clean}:{...previous,registration:clean}}};}
  const data=demoChallans(clean);if(record)message('user','Show my demo challans');
  const reply=`Here are ${data.items.length} demo challans for ${clean}, totalling ₹${data.total.toLocaleString('en-IN')}. These are illustrative examples, not live vehicle records.`;
  message('assistant',reply,{kind:'challans',challans:data});patch({challans:data,stage:'conversation',journeyQuestion:null,error:''});return data;
 }
 function suspend(){
  if(closed)return;queuedVoiceStart=null;continuousVoice=false;const wasPending=state.booking?.status==='pending';interrupt({stopLive:true});
  patch({phase:'idle',introComplete:true,...(wasPending?{stage:'slots',booking:{...state.booking,status:'draft'},error:'The demo booking was stopped before confirmation.'}:{})});
 }
 function close(){if(closed)return;for(const url of new Set(state.messages.flatMap(message=>(message.attachments||[]).map(file=>file.previewUrl).filter(Boolean))))URL.revokeObjectURL(url);suspend();closed=true;listeners.clear();speech.destroy();live?.destroy();}

 function brainContext(){
  const entry=state.entryContext;
  const profile={...entry?.brainProfile,...state.searchContext?.profile};
  for(const field of entry?.answered??[]){
   if(field!=='budget'&&state.filters[field]==='Any')profile[field]='any';
  }
  const previousShortlists=state.messages.findLast(turn=>turn.carIds?.length)?.previousResults;
  const finance=state.messages.findLast(turn=>turn.finance)?.finance;
  return buildContext({profile,business:currentBusinessState(),
   screen:entry?.screen??{route:entry?.surface,visibleIds:entry?.carIds,openCar:entry?.selectedId},
   handoff:state.searchContext?.handoff,
   session:{filters:searchBase(),shownIds:state.results.map(car=>car.id),shortlist:state.results.map(car=>({id:car.id,label:`${car.year} ${car.model}`})),previousShortlists,finance,comparison:state.comparison?.cars,reference:state.selectedCar?.id,turns:state.messages,pendingAction:state.pendingAction},
  });
 }
 function currentBusinessState(){
  const entry=state.entryContext,vehicle=entry?.vehicle,booking=state.booking;
  return {journey:entry?.journey||'all',stage:state.stage,city:state.filters.city,
   vehicle:sellVehicleName(vehicle||{}),
   hasRegistration:Boolean(vehicle?.registration),loanType:entry?.loanType,
   pendingQuestion:state.journeyQuestion?.key,
   appointment:booking&&[booking.kind,booking.status,booking.date,booking.slot].filter(Boolean).join(' ')};
 }
 function updateLiveReply(update){
  if(!liveAssistantId||!state.messages.some(turn=>turn.id===liveAssistantId)){
   message('assistant','',{kind:'conversation'});liveAssistantId=messageId;
  }
  state={...state,messages:state.messages.map(turn=>turn.id===liveAssistantId?update(turn):turn)};
 }
 function syncBrainContext(){
  if(liveStatus!=='enabled'||liveToolDepth)return;
  const context=brainContext(), serialized=JSON.stringify(context);
  if(serialized===lastBrainUpdate)return;
  lastBrainUpdate=serialized;
  live.updateContext?.(context);
 }
 function liveContext(){
  if(brain)return brainContext();
  const carData=car=>car?Object.fromEntries(['id','year','make','model','variant','price','city','km','fuel','transmission','body','seats'].filter(k=>car[k]!=null).map(k=>[k,car[k]])):null;
  return {journey:state.entryContext?.journey||'all',surface:state.entryContext?.surface||'chat',sellPreview:state.entryContext?.journey==='sell'?state.sellPreview:null,vehicle:state.entryContext?.vehicle||{},answered:state.entryContext?.answered||[],nextQuestion:state.journeyQuestion,loanType:state.entryContext?.loanType,loanApproval:state.entryContext?.loanApproval,filters:state.engineFilters??state.filters,selectedCar:buildCarDetailContext(state.selectedCar),visibleListingIds:state.entryContext?.carIds||[],recommendationIds:state.results.map(c=>c.id),catalogueSize:comparisonCars().length,catalogue:[...new Map([...(state.selectedCar?[state.selectedCar]:[]),...state.results,...comparisonCars()].map(c=>[c.id,c])).values()].slice(0,80).map(carData),appointmentKind:state.appointmentKind,appointmentDates:state.dates,availableSlots:BOOKING_SLOTS.filter(t=>!BOOKING_UNAVAILABLE.includes(t)),challans:state.challans,booking:state.booking?{kind:state.booking.kind,vehicle:state.booking.vehicle,location:state.booking.location,reference:state.booking.reference,status:state.booking.status,carId:state.booking.car?.id||state.booking.carId,date:state.booking.date,slot:state.booking.slot}:null,recentConversation:state.messages.slice(-24).map(m=>({role:m.role,text:m.text.slice(0,2500)})),inventoryStatus:'Dated local prototype snapshot, not live inventory',prices:'Lakh INR; general model knowledge does not establish Cars24 availability'};
 }
 function liveTurn(role,text){
  let id=role==='assistant'?liveAssistantId||liveSellPreviewId:liveUserId;
  const finance=liveFinance?.turn===buyTurn&&liveFinance.revision===revision?liveFinance.estimate:null;
  const metadata=role==='assistant'?{liveResponse:true,...(finance?{finance}: {})}:{};
  if(role==='assistant'&&state.messages.some(m=>m.id===id&&m.engineReply))return;
  if(id&&state.messages.some(m=>m.id===id))state={...state,messages:state.messages.map(m=>m.id===id?{...m,text,...metadata}:m)};
  else{message(role,text,metadata);id=messageId;if(role==='assistant')liveAssistantId=id;else liveUserId=id;}
 }
 async function fallbackBrainTurn(text){
  const comparison=resolveComparison(text,{cars:comparisonCars(),currentCar:state.selectedCar,results:state.results,city:state.filters.city});
  if(comparison?.status==='ready'){
   message('user',text);
   patch({query:text});
   await brainTools('compare',{ids:comparison.comparison.cars.map(car=>car.id)});
   return;
  }
  if(comparison){askComparison(comparison,text);return;}
  const searchSpeech=pendingSearchSpeech;
  interrupt();pendingSearchSpeech=searchSpeech;const version=revision;
  message('user',text);patch({phase:'thinking',...working(activityKind(text),state.selectedCar),query:text,journeyQuestion:null});
  const start=performance.now();
  const result=await searchEngine({query:text,city:state.filters.city,expandedCities:true});
  await allowPreview(start);
  if(closed||version!==revision)return;
  pendingSearchSpeech=null;
  if(result){showEngineSearch(result,text);return;}
  const reply='I didn’t get that. What would you like help with?';
  message('assistant',reply);patch({phase:'idle',stage:'conversation'});say(reply);
 }
 function handleBrainOffer(text,{voice=false}={}){
  const action=state.pendingAction;
  if(!action)return false;
  patch({pendingAction:null});
  const answer=text.replace(/[,.!?]/g,' ').replace(/\s+/g,' ').trim();
  const accept=/^(?:(?:yes|sure)(?: please)?(?: (?:book it|confirm(?: it)?))?|confirm(?: it| (?:the |my )?test drive)?|go ahead(?: and book it)?|book it)$/i.test(answer);
  const decline=/^(?:no(?: thanks| thank you)?|not now|cancel)$/i.test(answer);
  if(!accept&&!decline)return false;
  if(!voice)message('user',text);
  if(decline){
   const reply='I’ll leave that slot open.';
   message('assistant',reply);patch({phase:'idle',stage:'conversation'});say(reply);return true;
  }
  state={...state,appointmentKind:'test-drive',booking:null};
  book(action.id,action.date,action.slot,{record:false,immediate:true});
  return true;
 }
 const brainTools=createBrainTools({
  getFilters:searchBase,findCar,shownCars:()=>state.results,reference:()=>state.selectedCar,loadDetail:fetchCarDetail,save:saveCar,
  resetFilters:()=>engineSearchBase(openFilters(state.filters.city)),
  getBusinessState:currentBusinessState,
  findListings:({model,year,city,allowNearby=false})=>{
   const cars=comparisonCars(),wagonR=vehicleModelKey(model)==='wagon r';
   const match=wagonR?null:resolveVehicleModel(model,cars);
   if(!wagonR&&!match)return [];
   const candidates=cars.filter(car=>(wagonR?isWagonRFamily(car.model):sameVehicleModel(car.model,match.model))&&(!year||car.year===year));
   const local=city?candidates.filter(car=>sameCity(car.city,city)):candidates;
   return rankComparisonListings(allowNearby&&!local.length?candidates:local,city||state.filters.city,state.results).slice(0,5)
    .map(car=>({id:car.id,model:car.model,year:car.year,city:car.city,priceLakh:car.price}));
  },
  sellEstimate:({make,model,year,registration})=>{
   if(registration&&!validRegistration(registration))return {error:'Check the vehicle registration number'};
   const entry=state.entryContext;
   const current=(entry?.journey==='sell'?state.sellPreview?.vehicle:null)||entry?.vehicle;
   const vehicle=mergeVehicleReply(current,{
    ...(registration&&{registration:normalizeRegistration(registration)}),
    ...(make&&{make}),...(model&&{model}),...(year&&{year:String(year)}),
   });
   if(!vehicle.model)return {error:'Provide the seller car make and model to estimate from sample listings'};
   const preview=buildSellPreview(vehicle,valuationCars);
   if(liveToolDepth){
    updateLiveReply(turn=>({...turn,sellPreview:preview}));
    const sellContext=entry?.journey==='sell'?{
     entryContext:{...entry,vehicle:preview.vehicle},
     journeyQuestion:{key:'continue',options:[{label:'Book an inspection',value:'sell'},{label:'Edit car details',value:'edit-vehicle'}]},
    }:{};
    patch({sellPreview:preview,...sellContext});
   }
   return {vehicle:preview.name,range:preview.range||null,demo:true};
  },
  showChallans:registration=>{
   const vehicle=state.sellPreview?.vehicle||state.entryContext?.vehicle;
   const clean=normalizeRegistration(registration||vehicle?.registration||'');
   if(!validRegistration(clean))return {error:'Provide a valid vehicle registration first'};
   const challans=demoChallans(clean);
   if(liveToolDepth){updateLiveReply(turn=>({...turn,challans}));emit();}
   return challans;
  },
  appointmentSlots:({kind,date,car})=>{
   const resolved=date&&resolveChatDate(date,state.dates);
   const booking=openAppointmentPicker(kind,{car:car||state.booking?.car||state.selectedCar,date:resolved||undefined});
   const availability={kind,dates:resolved?[resolved]:state.dates,slots:BOOKING_SLOTS.filter(slot=>!BOOKING_UNAVAILABLE.includes(slot)),pickerVisible:Boolean(booking),selectedDate:booking?.date,demo:true};
   return date&&!resolved?{...availability,error:'That date is outside the demo calendar'}:availability;
  },
  decline:()=>{
   if(liveToolDepth){
    updateLiveReply(turn=>{
     if(turn.carIds?.length||turn.serviceActions?.length||turn.comparison||turn.sellPreview||turn.challans)return turn;
     if(liveRequest)liveRequest.declined=true;
     return {...turn,engineReply:true,text:OUTSIDE_SCOPE};
    });
    emit();
   }
   return {outsideScope:true,reply:OUTSIDE_SCOPE};
  },
  search:async (filters,label)=>{
   const version=revision,turn=buyTurn,fromLiveTool=liveToolDepth>0;
   const result=await searchEngine({query:'Show cars',city:state.filters.city,baseFilters:filters,expandedCities:true,typedFilters:true});
   if(!result||closed||version!==revision||turn!==buyTurn)return null;
   showEngineSearch(result,'',{narrate:false,fromLiveTool,label});
   if(fromLiveTool)liveAssistantId||=messageId;
   return result;
  },
  showComparison:cars=>{
   if(liveToolDepth){
    const comparison=buildCarComparison(cars);
    updateLiveReply(turn=>({...turn,comparison}));
    patch({comparison,selectedCar:cars.find(car=>car.id===comparison.recommendation.winnerId)||cars[0]});
    return;
   }
   recordComparison(buildCarComparison(cars),state.query,{record:false,narrate:false});
   liveAssistantId=messageId;
  },
  offerBooking:(car,args)=>{
   const date=args.date?resolveChatDate(args.date,state.dates):undefined;
   const slot=args.slot?normalizeChatSlot(args.slot):'';
   const unavailable=(args.date&&!date)||(args.slot&&(!BOOKING_SLOTS.includes(slot)||BOOKING_UNAVAILABLE.includes(slot)));
   const offer=!unavailable&&date&&slot?{tool:'book_test_drive',id:car.id,date,slot}:null;
   openAppointmentPicker('test-drive',{car,date:date||undefined,slot:offer?slot:'',pendingAction:offer});
   return {offer,confirmed:false,pickerVisible:true,status:offer?'awaiting-confirmation':'choose-date-and-time',...(unavailable?{error:'That demo slot is unavailable'}:{})};
  },
  showService:(service,car)=>{
   if(car)contextCars.set(car.id,car);
   if(liveToolDepth){
    updateLiveReply(turn=>({...turn,serviceActions:[...(turn.serviceActions||[]).filter(action=>action.route!==service.route),service]}));
    emit();return;
   }
   patch({services:[service],stage:'services',journeyQuestion:null});
  },
 });
 function runLiveTool(name,args={}){
  if(brain){
   if(!brainToolNames.has(name))return {error:'Unknown Cars24 tool'};
   const request=liveRequest,turn=buyTurn,version=revision;
   const run=async()=>{
    if(closed||request!==liveRequest||turn!==buyTurn||version!==revision)return {error:'The shopper has moved to another request'};
    if(request?.declined)return {error:'This request is outside Cars24'};
    const kind=activityForTool(name,args,state.appointmentKind);
    if(kind){
     const car=typeof args?.id==='string'&&!/^this car$/i.test(args.id)?findCar(args.id):state.selectedCar;
     patch({phase:'thinking',...working(kind,car)});
    }
    liveToolDepth++;
    try{
     const result=await brainTools(name,args);
     if(name==='calc_emi'&&result.estimate&&turn===buyTurn&&version===revision)liveFinance={turn,revision:version,estimate:result};
     return result;
    }finally{liveToolDepth--;}
   };
   if(!request)return run();
   request.grounded=true;
   if(parallelLookups.has(name)){
    const lookup=request.tools.then(run,run);
    request.lookups.push(lookup);
    return lookup;
   }
   request.tools=Promise.allSettled([request.tools,...request.lookups]).then(run);
   request.lookups=[];
   return request.tools;
  }
  const beforeMessage=messageId;liveToolDepth++;
  try{
   if(name==='get_context'){if(state.selectedCar?.snapshotVersion?.startsWith('cars24-demo-1000-')&&!state.selectedCar.detail)return fetchCarDetail(state.selectedCar).then(()=>liveContext());return liveContext();}
   if(name==='get_car_details'){const car=findCar(args.id||state.selectedCar?.id);if(!car)return {error:'Unknown car ID. No vehicle facts were substituted.'};const result=()=>{contextCars.set(car.id,car);patch({selectedCar:car});return buildCarDetailContext(car);};return car.snapshotVersion?fetchCarDetail(car).then(result):result();}
   if(name==='set_journey'){
    if(!['buy','sell','loans','challan','checks','insurance','ownership'].includes(args.journey))return {error:'Unknown journey'};
    if(JOURNEY_SERVICES.some(s=>s.id===args.journey))chooseJourney(args.journey);
    else{state={...state,engineFilters:null,searchContext:null,entryContext:{...(state.entryContext||{}),journey:args.journey,answered:[],vehicle:state.entryContext?.vehicle||{},key:JSON.stringify([args.journey])}};entryOpening();}
   }else if(name==='search_cars'){
    if(typeof args.query!=='string')return {error:'Query required'};
    const describeCars=cars=>cars.map(c=>({id:c.id,year:c.year,model:c.model,priceLakh:c.price,km:c.km,fuel:c.fuel,transmission:c.transmission,city:c.city}));
    const legacySearch=()=>{
     const parsed=interpretFollowUp(args.query,state.filters);if(parsed.unsupported?.length)return {error:'Unsupported inventory criteria',unsupported:parsed.unsupported};
     const cars=entryMatches(parsed.filters);cars.forEach(car=>contextCars.set(car.id,car));const text=cars.length?`Found ${cars.length} matching cars in ${parsed.filters.city}.`:'No exact matches in this catalogue. Your filters are retained.';
     message('assistant',text,{kind:cars.length?'results':'conversation',carIds:cars.map(c=>c.id),filters:parsed.filters});
     liveAssistantId=messageId;
     patch({filters:parsed.filters,results:cars,selectedCar:cars[0]||null,stage:cars.length?'results':'conversation',journeyQuestion:null,liveResultReplyId:cars.length?messageId:null});
     return {cars:cars.map(c=>({id:c.id,year:c.year,model:c.model,priceLakh:c.price,km:c.km,fuel:c.fuel,transmission:c.transmission,city:c.city})),filters:state.filters,displayed:true};
    };
    if(!aiSearchEnabled())return legacySearch();
    const query=args.query.trim().slice(0,600);
    if(!query)return {error:'Query required'};
    const token=revision,turn=buyTurn;
    const restart=/\b(start over|new search|reset|all cars|clear filters)\b/i.test(query);
    const clear=parseClearPreference(query);
    const base=restart?undefined:clear?applySearchAction(searchBase(),{field:clear,value:'Any'}):searchBase();
    return searchEngine({query:clear?'Show cars':query,city:state.filters.city,profile:state.searchContext?.profile,baseFilters:base,expandedCities:brain}).then(engine=>{
     if(closed||revision!==token||turn!==buyTurn)return {error:'Search cancelled'};
     if(!engine)return legacySearch();
     const {cars}=showEngineSearch(engine,query,{narrate:false,fromLiveTool:true});
     liveAssistantId=messageId;
     return {cars:describeCars(cars),filters:engine.filters,route:engine.route,notice:engine.notice,blockers:engine.blockers,displayed:true};
    });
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
    if(brain||args.field!==state.journeyQuestion?.key)return {error:'No pending question for this preference',filters:searchBase()};
    answerPreference(args.field,args.value,args.value,{record:false});
   }else if(name==='set_loan_type'){
    if(state.entryContext?.journey!=='loans'||!['Car loan','Personal loan'].includes(args.value))return {error:'Select a valid loan type'};selectLoanType(args.value);
   }else return {error:'Unsupported action; nothing changed'};
   return {updated:true,journey:state.entryContext?.journey,sellPreview:state.sellPreview,vehicle:state.entryContext?.vehicle,filters:state.filters,nextQuestion:state.journeyQuestion};
  }finally{if(messageId!==beforeMessage&&state.messages.at(-1)?.role==='assistant')liveAssistantId=messageId;liveToolDepth--;}
 }
 live?.bind({context:liveContext,
  playResponseAudio:()=>state.outputMode==='voice'&&(!brain||Boolean(liveRequest?.grounded&&!liveRequest.declined)),
  onConnection:liveConnection=>{if(!closed){if(liveConnection==='disconnected'||liveConnection==='connecting')progressSpeech.stop();if(liveConnection==='disconnected')lastBrainUpdate='';patch({liveConnection});}},
  onPermission:()=>{if(!closed)patch({permission:'granted'});},
  onPhase:phase=>{if(!closed)patch({phase:state.outputMode==='text'&&['listening','speaking'].includes(phase)?'idle':phase});},
  onLevel:level=>{if(!closed)patch({level});},
  onSpeechEnd:()=>{if(!closed&&state.transcript)patch({transcript:''});},
  onInput:(text,{final=true}={})=>{
   if(closed)return;
   if(!final){if(state.outputMode==='voice')patch({phase:'listening',transcript:text});return;}
   if(!liveUserId){
    buyTurn++;liveAssistantId=null;liveSellPreviewId=null;liveRequest=brain?newLiveRequest():null;
    state={...state,liveResultReplyId:null};
   }
   liveTurn('user',text);
   patch({query:text,phase:'thinking',...working(activityKind(text),state.selectedCar),narration:{...state.narration,active:false},...(state.stage==='entry'||state.stage==='intro'?{stage:'conversation'}:{})});
  },
  onVoiceQuery:text=>{
   if(closed)return false;
   if(handleAppointmentFollowUp(text,{voice:true}))return true;
   if(brain&&handleBrainOffer(text,{voice:true})){liveRequest=null;return true;}
   if(brain&&handleComparisonQuery(text,{voice:true})){liveRequest=null;return true;}
   if(handleBusinessFollowUp(text,{voice:true}))return true;
   if(brain)brainOpening=null;
   return !brain&&canTryBuySearch(text)?tryBuySearch(text,{voice:true}):false;
  },
  onOutput:text=>{
   if(closed||liveRequest&&!liveRequest.grounded)return;
   liveTurn('assistant',text);patch({introComplete:true,error:'',activity:null,narration:{text,revealed:text.length,active:true,started:true,kind:'response',cue:false,live:true}});
  },
  onComplete:({hasAudio=false}={})=>{
   const ungrounded=liveRequest&&!liveRequest.grounded;
   liveRequest=null;
   liveUserId=null;liveAssistantId=null;liveFinance=null;
   if(closed)return;
   const finishReply=()=>{
    if(ungrounded)message('assistant',OUTSIDE_SCOPE);
    const hasReply=ungrounded||state.liveResultReplyId||(state.narration.live&&state.narration.active);
    const turn=hasReply&&state.messages.at(-1);
    if(hasReply||state.activity)patch({activity:null,liveResultReplyId:null,narration:{...state.narration,active:false}});
    if(brain)syncBrainContext();
    if(brain&&!hasAudio&&turn?.role==='assistant'&&state.outputMode==='voice'){
     const token=revision,audioToken=audioRevision;
     queueMicrotask(()=>{if(!closed&&token===revision&&audioToken===audioRevision&&state.outputMode==='voice'&&state.messages.at(-1)?.id===turn.id)say(turn.text,{recap:true});});
    }
   };
   // Gemini can finish an actionable shopping request without calling an inventory tool.
   // Reuse the existing transcript and try the local rules before declining the request.
   if(ungrounded&&state.query&&canTryBuySearch(state.query)){
    const token=revision;
    void tryBuySearch(state.query,{voice:true}).then(handled=>{
     if(!handled&&!closed&&token===revision)finishReply();
    });
   }else finishReply();
  },
  onInterrupted:()=>{progressSpeech.stop();liveUserId=null;liveAssistantId=null;liveFinance=null;liveRequest=null;if(!closed)patch({transcript:'',liveResultReplyId:null,narration:{...state.narration,active:false},level:0});},
  onTool:runLiveTool,
  onError:error=>{playingLiveRecap=false;liveRequest=null;if(!closed)patch({phase:error.code==='not-allowed'?'permission-denied':'idle',...(error.code==='not-allowed'?{permission:'denied'}:{}),error:error.message,errorCode:error.code,level:0,liveResultReplyId:null,narration:{...state.narration,active:false}});}
 });
 function setVoiceSettings(value){
  if(closed)return;interrupt({stopLive:true});const settings=saveVoiceSettings(value);liveStatus=state.liveConfigured&&settings.provider==='gemini'?'enabled':'disabled';
  patch({voiceSettings:settings,provider:liveStatus==='enabled'?'gemini-live':'browser',phase:'idle',error:'',level:0});
 }
 const api={
  reconnectLive(){if(liveStatus!=='enabled')return;live.stop();return live.start({microphone:state.outputMode==='voice',outputVoice:state.outputMode==='voice'});},
  setVoiceSettings,refreshVoiceSettings(){const settings=readVoiceSettings();if(JSON.stringify(settings)!==JSON.stringify(state.voiceSettings))setVoiceSettings(settings);},
  getGalleryState(key){const value=galleryStates.get(key);return value?{...value}:undefined;},setGalleryState(key,value){if(!closed)galleryStates.set(key,{...value});},
  setOutputMode,
  setContinuousVoice(enabled){continuousVoice=Boolean(enabled);},
  applyEntryContext,refreshInventory,chooseJourney,answerPreference,answerVehicle,selectLoanType,getCar:findCar,
  enterVehicleManually,
  ...(brain?{runBrainTool:brainTools}:{}),
  snapshot,subscribe(fn){if(closed)return()=>{};listeners.add(fn);fn(snapshot());return()=>listeners.delete(fn);},
  setListingContext(filters){if(closed)return;interrupt();patch({engineFilters:null,filters:{...openFilters(city),...filters},results:[],selectedCar:null,stage:state.messages.length?'conversation':'intro',searchContext:null,error:'',phase:'idle'});},
  recordComparison,chooseComparisonCar,comparisonCars,runNextAction,
  intro,continueSearch,takeSearchResults(){const turn=state.messages.filter(m=>m.kind==='results').at(-1);if(!state.searchContext||state.searchContext.complex||state.stage!=='results'||!state.results.length||!turn||turn.id===lastSearchHandoff)return null;lastSearchHandoff=turn.id;return {query:state.query,originQuery:state.searchContext.query,filters:{...state.filters},ai:true,need:null};},openConversation(){if(!closed){interrupt();patch({stage:'conversation',phase:'idle',introComplete:true,error:''});}},requestPermission(){if(!closed){interrupt();patch({phase:'permission-required',introComplete:true,error:''});}},startVoice,startListening:startVoice,pauseVoice,pause:pauseVoice,resume:startVoice,stopListening:pauseVoice,stopSpeaking,submit,submitExample(query){submit(query,{fresh:true});},
  selectCar,showResults({record=true}={}){if(!closed){interrupt();if(record)message('user','Show my search results');const reply=state.results.length?'Here are your search results.':'There are no search results yet. Tell me which car you would like.';message('assistant',reply,{kind:state.results.length?'results':'conversation',carIds:state.results.map(car=>car.id)});patch({phase:'idle',stage:state.results.length?'results':'conversation',selectedCar:null,error:''});say(reply);}},
  beginInspection,selectDate,showChallans,
  beginBooking,selectSlot,book,confirmBooking(){return book(state.selectedCar,state.booking?.date,state.booking?.slot);},cancelBooking,reschedule,rescheduleBooking:reschedule,
  showSlots(){reschedule();},suspend,close,destroy:close
 };
 return api;
}
