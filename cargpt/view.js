import {nextActions} from './next-actions.js';
import {renderChatSlotPicker,renderDemoChallans,renderSellEstimate} from '../ui/cargpt-services.js';
import {CARS} from './catalogue.js';
import {JOURNEY_SERVICES} from './context.js';
import {renderCarGPTServicePicker} from '../ui/cargpt-service-picker.js';
import '../components/car-card/car-card.js';
import {carImage,cardData} from '../car-card-adapter.js';
import {getCardFamily} from '../car-card-settings.js';
import {BOOKING_SLOTS,BOOKING_UNAVAILABLE} from './session.js';
import {mountC3Visuals} from './visuals.js';
import {leaveCarGPT} from './entry.js';
import {mountAttachments,mountCarGPTMenu,mountVoiceSettings} from '../ui/cargpt-attachments.js';
import {galleryMarkup,gallerySelection} from '../ui/cargpt-gallery.js';
import {mountComparisonWidget,mountComparisonChoices,mountComparisonPage} from '../ui/car-comparison-ui.js';
import {createReplyReveal} from './reply-reveal.js';
const e=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=name=>`<i class="cargpt-icon" data-icon="${name}" aria-hidden="true"></i>`;
const asset=name=>`./cargpt/assets/${name}.svg`;
const button=(label,action,extra='',cls='cargpt-chip')=>`<button type="button" class="${cls}" data-c3-action="${action}" ${extra}>${label}</button>`;
const operationMarkup='<p class="cargpt-operation" role="status" hidden></p>';
const introduction='Hey I’m CarGPT, your voice assistant. Tell the brand and budget of car you want to buy and I’ll help you short list it.';
const examples=['Show me cars within ₹12 Lakh budget','Car for 6 people under ₹8 lakhs','Kia Seltos under ₹7 lakhs'];
const stream=(text,s,{paced=false}={})=>{
 const full=String(text??''),live=paced||(s.narration?.live&&s.narration.text===full);
 const source=live?'data-c3-live':`data-c3-full="${e(full)}"`;
 return `<span class="cargpt-stream" data-c3-current="${Boolean(s.messages)}" ${source}><span class="cargpt-stream-visible">${live?'':e(full)}</span><span class="cargpt-stream-pending" aria-hidden="true"></span></span>`;
};
function resultContext(note){
 const breakdown=note.match(/^(\d+ in .+) · nearest first$/);
 if(breakdown)return `That includes ${breakdown[1]}. The closest listings appear first.`;
 const text=note.replace(/ · ([a-z])/gi,(_,letter)=>`. ${letter.toUpperCase()}`);
 return /[.!?]$/.test(text)?text:`${text}.`;
}
const isCarResult=message=>['results','alternatives'].includes(message?.kind);
const resultGroups=message=>[...(message.previousResults||[]),message];
function resultText(message){
 const groups=resultGroups(message);
 const notes=groups.filter(group=>group.contextNote).map(group=>{
  const prefix=group.resultLabel&&groups.length>1?`${group.resultLabel}. `:'';
  return prefix+resultContext(group.contextNote);
 });
 return [message.text,...notes].filter(Boolean).join(' ');
}
const presentedResultsBySession=new WeakMap();
const identity=()=>'<div class="cargpt-identity"><span aria-hidden="true">✦</span> CarGPT</div>';
const labels={idle:'Ready',listening:'Listening',thinking:'Thinking',streaming:'Responding',speaking:'Speaking','permission-required':'Ready','permission-denied':'Mic permission needed','voice-paused':'Voice paused','mic-off':'Mic off'};

export function mountCarGPT(root,{session,bridge}) {
 const shell=`<section class="cargpt-view" aria-label="CarGPT voice assistant" data-stage="intro"><header class="cargpt-header"><div class="cargpt-menu-controls"></div><strong>CarGPT</strong><button type="button" class="cargpt-header-control" data-c3-action="exit" aria-label="Close CarGPT">${icon('cross-large-outline')}</button></header><div class="cargpt-feed" tabindex="-1"></div><footer class="cargpt-dock"><div class="cargpt-visuals"></div><p class="cargpt-transcript" aria-live="polite"></p><div class="cargpt-controls"><button type="button" class="cargpt-control" data-c3-action="microphone" aria-label="Start microphone"><img src="${asset('mic-on')}" alt=""></button><span class="cargpt-orb-space" aria-hidden="true"></span><button type="button" class="cargpt-control" data-c3-action="close" aria-label="Switch to typing"><i class="keyboard-cable-outline icon-2xl" aria-hidden="true"></i></button></div><p class="cargpt-status" role="status"></p></footer><form class="cargpt-composer" aria-label="Message CarGPT"><div class="cargpt-draft-attachments"></div><div class="cargpt-composer-body"><div class="cargpt-attachment-controls"></div><input name="cargpt-prompt" aria-label="Message CarGPT" placeholder="Type a prompt..." maxlength="600" autocomplete="off"><button type="submit" class="cargpt-send" aria-label="Start voice chat">${icon('voice-1-wave-outline')}</button></div></form></section>`;
 if(bridge.renderMarkup)bridge.renderMarkup(root,shell);else root.innerHTML=shell;
 const view=root.firstElementChild,feed=view.querySelector('.cargpt-feed'),transcript=view.querySelector('.cargpt-transcript'),status=view.querySelector('.cargpt-status');
 const replyReveal=createReplyReveal(feed,finishResult);
 const visuals=mountC3Visuals(view.querySelector('.cargpt-visuals'));
 let operationHost=null;
 function paintOperation(label){
  if(!operationHost||operationHost.textContent===label)return;
  const wasHidden=operationHost.hidden;
  operationHost.hidden=!label;
  operationHost.textContent=label;
  if(wasHidden&&label)operationHost.scrollIntoView({block:'nearest',behavior:'instant'});
 }
 session.refreshVoiceSettings?.();
 let voiceSettingsPanel=null;
 let snapshot=session.snapshot(),lastMarkup='',firstPaint=true,destroyed=false,date='',slot='',voiceMode=bridge.entryMode==='voice'||(snapshot.outputMode!=='text'&&!bridge.textEntry&&!snapshot.searchContext),conversationScroll=0,queuedQuery=String(bridge.initialQuery||''),photoViewer=null,viewerOpening=false,viewerRevision=0;const messageTimes=new Map(),galleryStates={get:key=>session.getGalleryState(key),set:(key,value)=>session.setGalleryState(key,value)};
 let comparisonDisposers=[],comparisonPage=null,comparisonInput='pointer';
 const comparisonWidgets=new Map();
 const revealedComparisons=new Set(snapshot.messages.filter(turn=>turn.kind==='comparison').map(turn=>String(turn.id)));
 const presentedResults=presentedResultsBySession.get(session)||new Set();
 presentedResultsBySession.set(session,presentedResults);
 function pendingResult(s){
  const turn=s.messages.at(-1);
  if(!isCarResult(turn)||presentedResults.has(turn.id))return null;
  const waiting=s.liveResultReplyId===turn.id;
  // Wait for the provider to finish its sentence before adding the inventory context.
  return {id:turn.id,waiting,text:waiting?(turn.liveResponse?turn.text:''):resultText(turn)};
 }
 function finishResult(){
  const result=pendingResult(snapshot);
  if(destroyed||!result||result.waiting||replyReveal.pending)return;
  const text=feed.querySelector('[data-c3-pending-results] .cargpt-stream-visible');
  if(!text||text.textContent!==result.text)return;
  const fade=text.lastElementChild?.getAnimations().find(animation=>animation.playState==='running'||animation.pending);
  if(fade){fade.finished.then(finishResult,finishResult);return;}
  presentedResults.add(result.id);
  paint(snapshot);
 }
 const markComparisonInput=event=>{comparisonInput=event.type==='keydown'||event.detail===0?'keyboard':'pointer';};
 view.addEventListener('keydown',markComparisonInput,true);view.addEventListener('click',markComparisonInput,true);
 const clearComparisons=(retainId)=>{
  comparisonDisposers.forEach(dispose=>dispose());
  comparisonDisposers=[];
  for(const [id,widget] of comparisonWidgets){
   if(id===retainId)continue;
   widget.dispose();
   comparisonWidgets.delete(id);
  }
 };
 const composer=view.querySelector('.cargpt-composer'),input=composer.querySelector('input'),send=composer.querySelector('.cargpt-send');
 const welcome=()=>`<div class="cargpt-welcome">${identity()}<p>${introduction}</p>${prompts()}</div>`;
 let serviceSelection=null;
 const choosingService=s=>s.stage==='entry'&&s.entryContext?.journey==='all';
 function cancelServiceSelection(){const pending=serviceSelection;serviceSelection=null;pending?.animations.forEach(animation=>animation.cancel());visuals.cancelTravel();delete view.dataset.serviceHandoff;feed.inert=false;composer.inert=false;return pending?.journey;}
 const exit=(instant=false)=>{cancelServiceSelection();session.suspend();leaveCarGPT(view,bridge.close,{instant});};
 async function selectService(journey,{instant=false}={}){
  if(serviceSelection)return;
  if(!choosingService(snapshot)||!voiceMode){session.chooseJourney(journey);return;}
  const pending={journey,animations:[]};serviceSelection=pending;feed.inert=true;composer.inert=true;view.querySelector('[data-c3-action="exit"]').focus({preventScroll:true});view.dataset.serviceHandoff='moving';
  await visuals.dock({instant});if(destroyed||serviceSelection!==pending)return;
  view.dataset.serviceHandoff='controls';view.querySelector('.cargpt-controls').hidden=false;status.hidden=false;visuals.update({suppressMaterial:false});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,easing=getComputedStyle(view).getPropertyValue('--c3-ease').trim();
  pending.animations=[...view.querySelectorAll('.cargpt-control'),status].map((node,index)=>node.animate(reduced?[{opacity:0},{opacity:1}]:[{opacity:0,transform:'translateY(8px) scale(.96)'},{opacity:1,transform:'none'}],{duration:instant?0:160,delay:instant?0:Math.min(index,1)*40,easing,fill:'both'}));
  await Promise.all(pending.animations.map(animation=>animation.finished.catch(()=>{})));if(destroyed||serviceSelection!==pending)return;
  cancelServiceSelection();session.setContinuousVoice(true);session.chooseJourney(journey);
 }
 const prompts=()=>{
  const replies=snapshot.searchContext?.replies||(snapshot.searchContext?['Show me cars under ₹12 lakh','Any make','Search in Gurugram']:examples);
  const contextual=Boolean(snapshot.searchContext?.engineFilters);
  const suggested=replies.map(q=>button(e(q),'example',`data-query="${e(q)}" aria-label="${contextual?e(q):'Try example: '+e(q)}"`)).join('');
  const actions=actionable(nextActions(snapshot).filter(action=>!replies.includes(action.label))).replace(/^<div[^>]*>|<\/div>$/g,'');
  return `<div class="cargpt-prompts"${contextual?' role="group" aria-label="Suggested next steps"':''}>${suggested}${actions}</div>`;
 };
 const actionable=actions=>actions.length?`<div class="cargpt-prompts cargpt-follow-ups" role="group" aria-label="Suggested next steps">${actions.map(action=>button(e(action.label),'next-action',`data-id="${e(action.id)}"`)).join('')}</div>`:'';
 const lookup=id=>session.getCar(id);
 const selected=s=>s.selectedCar||CARS.find(c=>c.id===s.booking?.carId)||null;
 function dateLabel(value,options={day:'numeric',month:'short',year:'numeric'}){return value?new Date(`${value}T12:00:00`).toLocaleDateString('en-IN',options):'';}
 function card(car){return `<car-card class="cargpt-result-card" data-card-surface="cargpt" data-c3-car="${e(car.id)}" data-car-id="${e(car.id)}"></car-card>`;}
 function resultCards(group,key,showLabel){
  const cars=(group.carIds||[]).map(lookup).filter(Boolean);
  return `${showLabel&&group.resultLabel?`<p class="cargpt-response">${e(group.resultLabel)}</p>`:''}${group.kind==='alternatives'?'<p class="cargpt-response">Nearby alternatives · differ from your request</p>':''}<div class="cargpt-recommendations" data-c3-rail="${e(key)}" role="region" tabindex="0" aria-label="${e(showLabel&&group.resultLabel||'Recommended cars')}">${cars.map(car=>{
   const redundantNotes=[car.make,car.model].filter(Boolean).map(name=>`${name} instead`);
   const note=group.carDifferences?.[car.id]?.filter(text=>
    !redundantNotes.some(label=>text===label||text.startsWith(`${label} of `))
   ).join(' · ');
   return note?`<div>${card(car)}<p class="cargpt-context-note">${e(note)}</p></div>`:card(car);
  }).join('')}</div>`;
 }
 const serviceActions=services=>services?.length?`<div class="cargpt-prompts">${services.map(service=>button(e(service.label),'service',`data-route="${e(service.route)}" data-family="${e(service.family)}"`)).join('')}</div>`:'';
 function hydrateCards(){
  for(const card of feed.querySelectorAll('car-card[data-c3-car]')){
   const car=lookup(card.dataset.c3Car);
   if(!car)continue;
   const data=cardData(car,bridge.saved.has(car.id),true,{showDemoComparisonPrice:true});
   card.data={...data,layout:'slider',family:getCardFamily('contextual')};
  }
 }

 function hydrateComparisons(){
  for(const node of feed.querySelectorAll('[data-c3-comparison]')){
   const id=node.dataset.c3Comparison;
   const turn=snapshot.messages.find(message=>String(message.id)===id);
   if(!turn?.comparison)continue;
   const existing=comparisonWidgets.get(id);
   if(existing){
    if(existing.node.parentElement!==node)node.append(existing.node);
    continue;
   }
   const animateReveal=!revealedComparisons.has(id)&&comparisonInput!=='keyboard';
   revealedComparisons.add(id);
   const container=document.createElement('div');
   node.append(container);
   const dispose=mountComparisonWidget(container,{value:turn.comparison,animateReveal,
    onOpen:slot=>openComparison(turn.comparison,slot,container.querySelector('button'))});
   comparisonWidgets.set(id,{node:container,dispose});
  }
  feed.querySelectorAll('[data-c3-comparison-picker]').forEach(node=>{const turn=snapshot.messages.find(message=>String(message.id)===node.dataset.c3ComparisonPicker);if(turn)comparisonDisposers.push(mountComparisonChoices(node,{cars:session.comparisonCars(),anchor:turn.comparisonAnchor,onSelect:id=>session.chooseComparisonCar(id,turn.comparisonAnchor?.id)}));});
 }
 function openComparison(initial,initialSlot,trigger){
  if(comparisonPage||destroyed)return;session.suspend();const previousScroll=feed.scrollTop,previousURL=location.href,key='cargpt-comparison-'+Date.now();let current=initial,disposed=false,chatAction=null;
  const host=document.createElement('div');host.className='cc-page-host';view.append(host);const hidden=[...view.children].filter(node=>node!==host);hidden.forEach(node=>{node.inert=true;node.setAttribute('aria-hidden','true');});
  history.pushState({...history.state,cargptComparison:key},'',location.pathname+location.search+'#comparison');
  const close=(commit=true)=>{if(disposed)return;disposed=true;window.removeEventListener('popstate',onPop);dispose();host.remove();hidden.forEach(node=>{node.inert=false;node.removeAttribute('aria-hidden');});comparisonPage=null;
   if(history.state?.cargptComparison===key)history.replaceState(null,'',previousURL);
   if(commit&&chatAction){
    voiceMode=chatAction.kind==='voice';session.setOutputMode(voiceMode?'voice':'text');
    if(current.id!==initial.id)session.recordComparison(current,undefined,{record:false,narrate:false});
    session.useComparisonContext(current);
    paint(session.snapshot());
    if(chatAction.kind==='question'){session.submit(chatAction.text,{fromComparison:true});input.focus({preventScroll:true});}
    else{
     if(chatAction.text){input.value=chatAction.text;onInput();}
     if(voiceMode){session.setContinuousVoice(true);session.startVoice({requestPermission:true,recap:false});}
     else composer.querySelector('.cargpt-add')?.click();
    }
   }else if(commit&&current.id!==initial.id)session.recordComparison(current,`Compare ${current.cars.map(car=>car.year+' '+car.model).join(' with ')} for ${current.priority==='price'?'lower price':current.priority==='km'?'lower mileage':'a newer car'}`);
   else if(!destroyed){feed.scrollTop=previousScroll;(trigger?.isConnected?trigger:feed).focus({preventScroll:true});}
  };
  const onPop=()=>close();window.addEventListener('popstate',onPop);
  const back=()=>{if(history.state?.cargptComparison===key)history.back();else close();};
  const dispose=mountComparisonPage(host,{initial,animateReveal:comparisonInput!=='keyboard',cars:session.comparisonCars(),initialSlot,onChange:value=>current=value,onBack:back,onChat:action=>{if(chatAction)return;chatAction=action;back();}});
  comparisonPage={destroy:()=>close(false)};
 }

 function bookingPanel(s,pending=null){
  const booking=s.booking||{},inspection=(booking.kind||s.appointmentKind)==='inspection',label=inspection?'Inspection':'Test drive',vehicle=booking.vehicle||s.entryContext?.vehicle||{},car=['confirmation','booking-pending'].includes(s.stage)?booking.car||CARS.find(c=>c.id===booking.carId)||selected(s):selected(s),bookDate=booking.date||date,bookSlot=booking.slot||slot;
  if(s.stage==='booking-pending')return `${identity()}<p class="cargpt-response small">${e(car?.model)} · ${e(dateLabel(bookDate))} · ${e(bookSlot)}</p>`;
  if(s.stage==='confirmation'){
   const location=booking.location||car?.location||car?.city||'Gurugram',directions=`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(location)}`;
   const turn=s.messages?.filter(m=>m.role==='assistant').at(-1);
   const response=turn?.text||'Your test-drive ticket is ready.';
   const similar=!pending&&turn?.similarCars?.length&&booking.status==='confirmed'
    ?resultCards({carIds:turn.similarCars.map(car=>car.id),resultLabel:`Similar cars to the ${car?.model}`},`${turn.id}-similar`,true):'';
   return `${identity()}<p class="cargpt-response">${pending?stream(pending.text,s,{paced:true}):stream(response,s)}</p><section class="cargpt-ticket" aria-label="${label} ${booking.status==='cancelled'?'cancellation':'confirmation'}" ${!s.historyMessage&&booking.status==='confirmed'?'data-c3-active-ticket tabindex="-1"':''}><div class="cargpt-ticket-top">${car&&!inspection?`<img src="${e(carImage(car))}" alt="${e(car.model)}">`:''}<div><h2>${label} ${booking.status==='cancelled'?'cancelled':'scheduled'}</h2><p>${e(inspection?[vehicle.year,vehicle.make&&!String(vehicle.model||'').startsWith(vehicle.make)?vehicle.make:'',vehicle.model].filter(Boolean).join(' ')||vehicle.registration||'Your car':[car?.year,car?.model].filter(Boolean).join(' '))}</p>${inspection&&vehicle.registration?`<small>${e(vehicle.registration)}</small>`:''}</div></div><div class="cargpt-ticket-body"><div class="cargpt-ticket-datetime"><div><span>Date</span><strong>${e(dateLabel(bookDate))}</strong></div><div><span>Time</span><strong>${e(bookSlot)}</strong></div></div><div class="cargpt-ticket-location"><div><span>${inspection?'Inspection':'Test drive'} location:</span><strong>${e(location)}</strong>${inspection?'':button('View full address','address',`data-id="${e(car?.id)}"`,'cargpt-text-button')}</div>${inspection?'':`<a class="cargpt-directions" href="${e(directions)}" target="_blank" rel="noopener noreferrer" aria-label="Get directions to ${e(location)}">${icon('arrow-lbow-up-right-filled')}</a>`}</div></div><div class="cargpt-ticket-actions">${button('Cancel','cancel-booking',booking.status==='cancelled'||s.historyMessage?'disabled':'','cargpt-ticket-cancel')}${button('Reschedule','reschedule',s.historyMessage?'disabled':'','cargpt-ticket-reschedule')}</div></section>${inspection&&booking.status==='confirmed'?'<p class="cargpt-response small">Demo inspection · no real appointment reserved</p>':''}${similar}`;
  }
  const name=inspection?[vehicle.year,vehicle.make&&!String(vehicle.model||'').startsWith(vehicle.make)?vehicle.make:'',vehicle.model].filter(Boolean).join(' ')||vehicle.registration:[car?.year,car?.model].filter(Boolean).join(' ');
  const location=inspection?booking.location:car?.location||car?.city;
  const context=[name,location].filter(Boolean).join(' · ');
  const picker=renderChatSlotPicker({dates:s.dates,slots:BOOKING_SLOTS,unavailable:BOOKING_UNAVAILABLE,date:booking.date||s.dates?.[0]||'',slot:booking.slot||'',kind:inspection?'inspection':'test-drive',expanded,error:s.error});
  return (context?`<p class="cargpt-response">${e(context)}</p>`:'')+picker;
 }
 function detail(s){const car=selected(s);if(!car)return '';return `${identity()}<div class="cargpt-detail"><h2>${e(car.year+' '+car.model)}</h2><p>${e(car.variant)}</p><div class="cargpt-detail-badges"><span>${e(car.seller)}</span></div><button type="button" class="cargpt-detail-photo" data-c3-action="source" data-id="${e(car.id)}" aria-label="Open original vehicle listing"><img src="${e(carImage(car))}" alt="${e(car.year+' '+car.model)}"></button><p>${car.km.toLocaleString('en-IN')} km · ${e(car.fuel)} · ${e(car.transmission)}</p><strong class="cargpt-detail-price">₹${car.price.toFixed(2)} lakh${car.originalPriceRupees>car.priceRupees?` <del>₹${(car.originalPriceRupees/100000).toFixed(2)} lakh</del>`:''}</strong>${car.emiMonthlyRupees?`<p class="cargpt-detail-emi">Easy EMI from ₹${car.emiMonthlyRupees.toLocaleString('en-IN')}/month</p>`:''}<div class="cargpt-detail-summary"><strong>Listed in ${e(car.city)}</strong><p>Listed at ${e(car.location||car.city)}. Ask for the final on-road quote.</p></div><h3>In short</h3><p class="cargpt-detail-description">${e(car.year+' '+car.model+' '+car.variant)}. ${e(car.fuel)} ${e(car.transmission.toLowerCase())}, ${car.km.toLocaleString('en-IN')} km.</p><a href="${e(car.listingUrl)}" target="_blank" rel="noopener noreferrer">View original Cars24 listing ↗</a><hr><div class="cargpt-detail-prompts">${button('More images','gallery',`data-id="${e(car.id)}"`)}${button('EMI Options','emi',`data-id="${e(car.id)}"`)}${button('Book Test drive','book',`data-id="${e(car.id)}"`)}${button('Show me similar cars','similar')}</div></div>`;}
 function userMessage(message){if(!messageTimes.has(message.id))messageTimes.set(message.id,new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'}));return `<div class="cargpt-user-message" data-c3-message="${e(message.id)}">${message.attachments?.length?`<div class="cargpt-sent-attachments">${message.attachments.map(file=>file.previewUrl?`<img src="${e(file.previewUrl)}" alt="${e(file.name)}">`:`<span>${e(file.name)}</span>`).join('')}</div>`:''}<p>${e(message.text)}</p><small class="cargpt-message-meta">${e(messageTimes.get(message.id))}<span class="cargpt-message-receipt" role="img" aria-label="Sent">${icon('check-outline')}${icon('check-outline')}</span></small></div>`;}
 function retainedMessages(s,pending,options){
  const messages=(s.messages||[]).filter(m=>m.role!=='assistant'||m.text!==introduction),latest=messages.filter(m=>m.role!=='user').at(-1)?.id;
  return messages.map(message=>{
   if(message.role==='user')return userMessage(message);
   const current=message.id===latest,paintState=current?s:{};
   const reveal=pending?.id===message.id;
   const bookingTurn=['booking','booking-update'].includes(message.kind)&&message.booking&&message.booking.status!=='draft';
   let content='';
   if(message.kind==='service-picker'){if(!current||s.entryContext?.journey!=='all')return '';content=renderCarGPTServicePicker(JOURNEY_SERVICES);}
   else if(bookingTurn){content=bookingPanel({...s,stage:'confirmation',booking:message.booking,selectedCar:message.booking.car,historyMessage:message.booking.id!==s.booking?.id||message.booking.status!==s.booking?.status,messages:[message],narration:current?s.narration:null});}
   else if(reveal){content=`${identity()}<p class="cargpt-response">${stream(pending.text,s,{paced:true})}</p>`;}
   else if(isCarResult(message)){
    const groups=resultGroups(message);
    content=`${identity()}<p class="cargpt-response">${stream(resultText(message),{})}</p>${groups.map((group,index)=>resultCards(group,`${message.id}-${index}`,groups.length>1)).join('')}<p class="cargpt-response">Open a car for photos, EMI options or a test drive.</p>`;
   }
   else if(message.kind==='comparison'&&message.comparison){content=`${identity()}<p class="cargpt-response">${stream(message.text,paintState)}</p><div data-c3-comparison="${e(message.id)}"></div>`;}
   else if(message.kind==='comparison-picker'){content=`${identity()}<p class="cargpt-response">${stream(message.text,paintState)}</p><div data-c3-comparison-picker="${e(message.id)}"></div>`;}
   else if(message.kind==='detail'&&message.car){content=`${identity()}<p class="cargpt-response">${stream(message.text,paintState)}</p>${detail({...s,selectedCar:message.car}).replace(identity(),'')}`;}
   else if(message.kind==='sell-estimate'&&message.sellPreview){content=identity()+renderSellEstimate({...message.sellPreview,text:[message.sellPreview.text,message.vehicleNotice].filter(Boolean).join(' ')});}
   else if(message.kind==='challans'&&message.challans){content=`${identity()}<p class="cargpt-response">${stream(message.text,paintState)}</p>${renderDemoChallans(message.challans)}`;}
   else if(message.kind==='booking-prompt'&&(message.car||message.vehicle)){if(s.provider==='gemini-live'&&!message.liveResponse)return ''; content=`${identity()}<p class="cargpt-response small">${stream(message.text,paintState)}</p>`;}
   else if(message.kind==='gallery'&&message.car){const key='gallery-'+message.id;content=`${identity()}<p class="cargpt-response small">${stream(message.text,paintState)}</p>${galleryMarkup(message.car,galleryStates.get(key),key)}`;}
   else if(message.text)content=`${identity()}<p class="cargpt-response">${stream(message.text,paintState)}</p>`;
   if(!reveal&&message.text&&!paintState.narration?.active){
    if(message.liveResponse&&message.finance&&!message.financeTopic){
     const {downRupees,months,ratePct}=message.finance;
     content+=`<p class="cargpt-response">Estimate assumes ₹${downRupees.toLocaleString('en-IN')} down, ${months} months and ${ratePct}% annual interest.</p>`;
    }
    if(message.kind!=='comparison'&&message.comparison)content+=`<div data-c3-comparison="${e(message.id)}"></div>`;
    if(message.kind!=='sell-estimate'&&message.sellPreview)content+=renderSellEstimate(message.sellPreview);
    if(message.kind!=='challans'&&message.challans)content+=renderDemoChallans(message.challans);
    content+=serviceActions(message.serviceActions);
   }
   if(!content)return '';
   if(current&&!reveal&&(s.stage!=='services'||!message.serviceActions?.length))content+=options;
   return `<div class="cargpt-turn" data-c3-message="${e(message.id)}" ${current?'data-c3-latest-agent="true"':''} ${reveal?`data-c3-pending-results${pending.text||bookingTurn?'':' hidden'}`:''} ${current&&['gallery','detail','booking-prompt'].includes(message.kind)?`data-c3-current-widget="${message.kind==='booking-prompt'?'slots':message.kind}"`:''}>${content}</div>`;
  }).join('');
 }
 function journeyOptions(question){
  return `<div class="cargpt-journey-options" role="group" aria-label="${e(question.text||'Next steps')}">${question.options.map(option=>button(e(option.label),option.value==='edit-vehicle'?'manual-vehicle':question.key==='continue'?'journey-continue':question.key==='loan'?'loan-type':question.key==='registration'?'manual-vehicle':question.key.startsWith('vehicle-')?'vehicle-answer':'preference',`data-field="${e(question.key)}" data-value="${e(option.value)}"`)).join('')}</div>`;
 }
 function markup(s,pending){

  if(s.stage==='intro')return welcome();

  const ready=!s.narration?.active&&!['speaking','streaming','thinking'].includes(s.phase)&&!pending&&!s.activity&&!s.error;
  const options=ready?(s.stage==='services'?serviceActions(s.services):s.journeyQuestion?journeyOptions(s.journeyQuestion):s.searchContext?.engineFilters?prompts():actionable(nextActions(s))):'';
  const hasReply=s.messages.some(m=>m.role==='assistant'&&m.text&&m.text!==introduction);
  const history=s.messages.some(m=>m.text!==introduction)?retainedMessages(s,pending,options):welcome();
  if(s.stage==='gallery'&&selected(s)&&!s.messages.some(m=>m.kind==='gallery'&&m.car?.id===selected(s)?.id)){
   const car=selected(s);
   return `${history}<div class="cargpt-turn" data-c3-current-widget="gallery">${identity()}${galleryMarkup(car,galleryStates.get(car.id),car.id)}</div>`;
  }
  if(s.stage==='slots')return `${history}<div class="cargpt-turn" data-c3-current-widget="slots">${bookingPanel(s)}</div>`;
  if(s.stage==='booking-pending')return `${history}<div class="cargpt-turn" data-c3-current-widget="booking-pending">${bookingPanel(s)}</div>`;
  if(s.stage==='confirmation'){const retained=(s.messages||[]).some(m=>['booking','booking-update'].includes(m.kind)&&m.booking?.id===s.booking?.id);return history+(retained?'':bookingPanel(s));}
  return history+(hasReply?'':options);
 }
 function paint(s){
  if(destroyed)return;const previous=snapshot;snapshot=s;view.dataset.stage=s.stage==='intro'?'composer':s.stage;view.dataset.mode=voiceMode?'voice':'text';view.dataset.phase=s.phase;view.dataset.servicePicker=String(choosingService(s));
  const openedPicker=s.stage==='slots'&&(firstPaint||previous.stage!=='slots');
  const pending=pendingResult(s);
  const next=markup(s,pending)+(s.provider==='gemini-live'&&s.error&&!voiceMode?`<p class="cargpt-response small" role="status">${e(s.error)}</p>`:'');if(next!==lastMarkup){
   const opening=firstPaint;firstPaint=false;
   const scroll=feed.scrollTop,focused=feed.contains(document.activeElement)?document.activeElement:null;
   const dateRailScroll=openedPicker?0:feed.querySelector('.cargpt-date-rail')?.scrollLeft??0;
   const followActions=!feed.querySelector('.cargpt-follow-ups,[data-c3-pending-results]')&&feed.scrollHeight-feed.clientHeight-scroll<24;
   const oldReply=feed.querySelector('[data-c3-live]');
   const replyId=oldReply?.closest('[data-c3-message]')?.dataset.c3Message;
   const railPositions=new Map([...feed.querySelectorAll('.cargpt-recommendations')].map(rail=>[rail.dataset.c3Rail,rail.scrollLeft]));
   const focusedRail=focused?.dataset.c3Rail;
   const shadowAction=focused?.shadowRoot?.activeElement?.dataset.action;
   const cardFocus=shadowAction&&focused.matches('car-card[data-c3-car]')?{id:focused.dataset.c3Car,message:focused.closest('[data-c3-message]')?.dataset.c3Message,action:shadowAction}:null;
   const focusKey=focused?.dataset?{action:focused.dataset.c3Action,id:focused.dataset.id,slot:focused.dataset.slot,date:focused.dataset.date}:null;
   const oldWidget=['detail','gallery','slots','booking-pending'].includes(previous.stage),newWidget=['detail','gallery','slots','booking-pending'].includes(s.stage);
   if(!oldWidget&&newWidget)conversationScroll=scroll;
   // A status repaint within the same turn must preserve the mounted reveal.
   const lastTurn=s.messages.at(-1);
   const retainComparison=lastTurn?.comparison&&lastTurn.id===previous.messages.at(-1)?.id;
   clearComparisons(retainComparison?String(lastTurn.id):undefined);
   if(bridge.renderMarkup){
    bridge.renderMarkup(feed,next,operationMarkup);
    operationHost=feed.querySelector('.cargpt-operation');
   }else{
    if(!operationHost){const template=document.createElement('template');template.innerHTML=operationMarkup;operationHost=template.content.firstElementChild;}
    feed.innerHTML=next;feed.append(operationHost);
   }
   const newReply=feed.querySelector('[data-c3-live]');
   if(replyId&&newReply?.closest('[data-c3-message]')?.dataset.c3Message===replyId)newReply.replaceWith(oldReply);
   hydrateCards();hydrateComparisons();lastMarkup=next;feed.scrollTop=oldWidget&&!newWidget?conversationScroll:scroll;
   const dateRail=feed.querySelector('.cargpt-date-rail');
   if(dateRail)dateRail.scrollLeft=dateRailScroll;
   feed.querySelectorAll('.cargpt-recommendations').forEach(rail=>{rail.scrollLeft=railPositions.get(rail.dataset.c3Rail)||0;});
   feed.querySelectorAll('.cargpt-gallery').forEach(gallery=>{const rail=gallery.querySelector('.cargpt-photo-gallery');rail.scrollLeft=(galleryStates.get(gallery.dataset.galleryKey)?.index||0)*rail.clientWidth;});
   if(focusedRail)[...feed.querySelectorAll('.cargpt-recommendations')].find(rail=>rail.dataset.c3Rail===focusedRail)?.focus({preventScroll:true});
   const priorUser=previous.messages?.filter(m=>m.role==='user').at(-1)?.id,currentUser=s.messages?.filter(m=>m.role==='user').at(-1)?.id;
   const priorAgent=previous.messages?.filter(m=>m.role==='assistant').at(-1)?.id,currentAgent=s.messages?.filter(m=>m.role==='assistant').at(-1)?.id;
   const ticket=feed.querySelector('[data-c3-active-ticket]');
   const confirmed=s.stage==='confirmation'&&ticket&&(opening||previous.booking?.status!=='confirmed'||previous.booking.id!==s.booking.id);
   const anchor=opening?(s.messages?.length>1?feed.querySelector('[data-c3-latest-agent]')||feed.lastElementChild:null):currentUser!==priorUser?[...feed.querySelectorAll('[data-c3-message]')].find(n=>n.dataset.c3Message===String(currentUser)):currentAgent!==priorAgent?(s.stage==='slots'?feed.querySelector('[data-c3-current-widget="slots"]'):feed.querySelector('[data-c3-latest-agent]')):previous.stage!==s.stage?(newWidget?feed.querySelector('[data-c3-current-widget]'):s.stage==='confirmation'?feed.querySelector('[data-c3-latest-agent]'):null):null;
   if(anchor&&!anchor.hidden)feed.scrollTop=anchor.offsetTop-feed.offsetTop;
   else if(followActions&&feed.querySelector('.cargpt-follow-ups'))feed.scrollTop=feed.scrollHeight;
   if(cardFocus){const card=[...feed.querySelectorAll('car-card[data-c3-car]')].find(node=>node.dataset.c3Car===cardFocus.id&&node.closest('[data-c3-message]')?.dataset.c3Message===cardFocus.message);[...card?.shadowRoot?.querySelectorAll('[data-action]')||[]].find(node=>node.dataset.action===cardFocus.action)?.focus({preventScroll:true});}
   if(focusKey?.action){const target=[...feed.querySelectorAll('[data-c3-action]')].find(n=>n.dataset.c3Action===focusKey.action&&n.dataset.id===focusKey.id&&n.dataset.slot===focusKey.slot&&n.dataset.date===focusKey.date&&n.closest('[data-c3-message]')?.dataset.c3Message===focused?.closest('[data-c3-message]')?.dataset.c3Message);target?.focus({preventScroll:true});}
  }
  let operationLabel=s.phase==='connecting'||s.activity?.kind==='connect'?'':s.activity?.label||'';
  if(!operationLabel&&s.stage==='booking-pending'){
   const kind=s.booking?.kind||s.appointmentKind;
   operationLabel=kind==='inspection'?'Confirming your inspection…':'Confirming your test drive…';
  }else if(!s.activityEnabled&&s.phase==='thinking'&&s.stage!=='intro'){
   operationLabel=s.provider==='gemini-live'?'Thinking…':'Finding cars that fit your request…';
  }
  paintOperation(operationLabel);
  const handoff=bridge.matches&&session.takeSearchResults?.();if(handoff)queueMicrotask(()=>{if(!destroyed)bridge.matches(handoff);});
  const followReply=feed.scrollHeight-feed.scrollTop-feed.clientHeight<24;
  let grew=false;
  const liveReply=feed.querySelector('[data-c3-live] .cargpt-stream-visible');
  replyReveal.update(liveReply,pending?.text??s.narration?.text??'',Boolean(pending||s.narration?.active));
  if(pending&&!pending.waiting&&!replyReveal.pending)queueMicrotask(finishResult);
  feed.querySelectorAll('.cargpt-stream:not([data-c3-live])').forEach(node=>{
   const full=node.dataset.c3Full;
   const bound=node.dataset.c3Current==='true'&&s.narration?.active&&s.narration.text===full;
   const count=bound?Math.max(0,Math.min(full.length,s.narration.revealed||0)):full.length;
   const shown=full.slice(0,count),hidden=full.slice(count),visible=node.querySelector('.cargpt-stream-visible'),pending=node.querySelector('.cargpt-stream-pending');
   const previousText=visible.textContent;
   if(previousText!==shown){
    if(bound&&shown.startsWith(previousText)){
     const chunk=document.createElement('span');chunk.className='cargpt-stream-chunk';chunk.textContent=shown.slice(previousText.length);visible.append(chunk);grew=true;
    }else visible.textContent=shown;
   }else if(!bound&&visible.firstElementChild)visible.textContent=shown;
   if(pending.textContent!==hidden)pending.textContent=hidden;
  });
  if(grew&&followReply)feed.scrollTop=feed.scrollHeight;
  const liveCaption=voiceMode&&s.phase==='listening'?s.transcript||'':'';
  if(transcript.textContent!==liveCaption)transcript.textContent=liveCaption;
  status.textContent=s.activity?'':s.provider==='gemini-live'&&s.error?s.error:s.phase==='connecting'?'':s.phase==='idle'&&s.error&&['network','unsupported','audio-capture','recognition-error'].includes(s.errorCode)?'Voice unavailable':labels[s.phase]||'Ready';
  const listening=s.phase==='listening',speaking=s.phase==='speaking';const control=view.querySelector('[data-c3-action="microphone"]');control.setAttribute('aria-label',listening?'Pause microphone':speaking?'Interrupt and speak':'Start microphone');control.setAttribute('aria-pressed',String(listening));control.disabled=s.phase==='permission-required';view.querySelector('.cargpt-controls [data-c3-action=close]').disabled=false;control.querySelector('img').src=asset(['voice-paused','mic-off','permission-denied'].includes(s.phase)?'mic-off':'mic-on');
  const picker=choosingService(s),waiting=picker&&view.dataset.serviceHandoff!=='controls';
  view.querySelector('.cargpt-controls').hidden=waiting;view.querySelector('.cargpt-controls').inert=waiting;status.hidden=waiting;transcript.hidden=waiting;
  if(!closingVoice)visuals.update({phase:picker?'idle':s.phase,level:picker?0:s.level||0,permissionDenied:s.phase==='permission-denied',active:picker||voiceMode,intro:false,anchor:picker&&!serviceSelection?feed.querySelector('.cargpt-service-orb'):null,suppressMaterial:waiting});
  // A contextual chip is a real user turn. Let the native permission/start
  // handshake settle first so submitting it cannot cancel an in-flight grant.
  if(queuedQuery&&(!voiceMode||!s.supported||s.permission==='denied'||s.phase==='listening'||s.error)){
   const query=queuedQuery;queuedQuery='';queueMicrotask(()=>{if(!destroyed)session.submit(query);});
  }
 }
 let closingVoice=false;
 async function closeVoice(instant=false){if(closingVoice)return;const picker=choosingService(snapshot),journey=cancelServiceSelection();if(picker){voiceMode=false;session.setOutputMode('text');if(journey)session.chooseJourney(journey);paint(session.snapshot());input.focus({preventScroll:true});return;}closingVoice=true;attachments.close();session.setOutputMode('text');view.dataset.voiceClosing='true';await visuals.dismissTo(view.querySelector('[data-c3-action="close"]'),{instant});if(destroyed)return;voiceMode=false;delete view.dataset.voiceClosing;closingVoice=false;paint(session.snapshot());input.focus({preventScroll:true});}
 const headerMenu=mountCarGPTMenu(view.querySelector('.cargpt-menu-controls'),{container:view,onNewConversation:bridge.restart,onAbout:bridge.about,onVoiceSettings:()=>{
  if(voiceSettingsPanel)return;const trigger=view.querySelector('[aria-label="CarGPT menu"]');
  voiceSettingsPanel=mountVoiceSettings(view,{session,trigger,onClose:()=>{voiceSettingsPanel=null;},onApply:value=>{
   const switchingToVoice=value.mode==='voice'&&!voiceMode;
   session.setVoiceSettings(value);voiceMode=value.mode==='voice';session.setOutputMode(voiceMode?'voice':'text');paint(session.snapshot());
   if(voiceMode){session.setContinuousVoice(true);session.startVoice({requestPermission:false,recap:switchingToVoice});}
  }});
 }});
 const attachments=mountAttachments(composer.querySelector('.cargpt-attachment-controls'),{tray:composer.querySelector('.cargpt-draft-attachments'),container:view,onChange:()=>onInput()});
 function galleryContext(node){const gallery=node.closest('.cargpt-gallery');if(!gallery)return null;const key=gallery.dataset.galleryKey,id=gallery.dataset.galleryCar,car=lookup(id)||snapshot.messages.find(m=>m.car?.id===id)?.car||selected(snapshot);return{gallery,key,car,...gallerySelection(car,galleryStates.get(key))};}
 function syncGallery(context,index){const {gallery,key}=context;galleryStates.set(key,{...galleryStates.get(key),category:context.category,index});gallery.querySelectorAll('.cargpt-gallery-dots>span').forEach((n,i)=>n.dataset.active=String(i===index));gallery.querySelectorAll('.cargpt-gallery-thumbnails>button').forEach((n,i)=>n.setAttribute('aria-pressed',String(i===index)));gallery.querySelectorAll('.cargpt-gallery-photo').forEach((n,i)=>n.tabIndex=i===index?0:-1);}
 const onGalleryScroll=event=>{if(event.target===feed&&choosingService(snapshot))visuals.layout();if(!event.target.matches?.('.cargpt-photo-gallery'))return;const context=galleryContext(event.target);if(context){const index=Math.max(0,Math.min(context.photos.length-1,Math.round(event.target.scrollLeft/event.target.clientWidth)));if(index!==context.index)syncGallery(context,index);}};
 // Portalling a modal can briefly move focus outside the phone before its
 // initial focus settles. Capture Escape there too, including while loading.
 const onPhotoKey=event=>{if(event.key!=='Escape')return;if(viewerOpening||view.querySelector('.cargpt-photo-viewer')){event.preventDefault();event.stopPropagation();viewerRevision++;viewerOpening=false;photoViewer?.destroy();photoViewer=null;}else if(choosingService(snapshot)&&voiceMode&&!view.querySelector('.cargpt-menu-popup')){event.preventDefault();event.stopPropagation();closeVoice(true);}};
 view.addEventListener('scroll',onGalleryScroll,true);
 document.addEventListener('keydown',onPhotoKey,true);
 session.setOutputMode(voiceMode?'voice':'text');
 const unsubscribe=session.subscribe(paint);
 const onClick=event=>{const hit=event.target.closest('[data-c3-action]');if(!hit||hit.disabled)return;const a=hit.dataset.c3Action,id=hit.dataset.id;
  if(a==='close'){closeVoice(event.detail===0);}
  else if(a==='exit')exit(event.detail===0);
  else if(a==='microphone'){if(snapshot.phase==='listening')session.pauseVoice();else{session.setContinuousVoice?.(true);session.startVoice({requestPermission:true});}}
  else if(a==='start-voice'){voiceMode=true;session.setContinuousVoice?.(true);session.startVoice({requestPermission:true});}
  else if(a==='choose-journey')selectService(hit.dataset.journey,{instant:event.detail===0});
  else if(a==='preference')session.answerPreference(hit.dataset.field,hit.dataset.value,hit.textContent);
  else if(a==='manual-vehicle')session.enterVehicleManually();
  else if(a==='vehicle-answer')session.answerVehicle(hit.dataset.field.slice(8),hit.dataset.value);
  else if(a==='loan-type')session.selectLoanType(hit.dataset.value);
  else if(a==='journey-continue'){if(snapshot.entryContext?.journey==='sell')session.beginInspection();else if(snapshot.entryContext?.journey==='challan')session.showChallans();else bridge.continueJourney(snapshot.entryContext);}
  else if(a==='next-action')session.runNextAction(id);
  else if(a==='example'){snapshot.entryContext||snapshot.searchContext?.engineFilters?session.submit(hit.dataset.query):session.submitExample(hit.dataset.query);}
  else if(a==='results')session.showResults();
  else if(a==='similar')session.submit('Show me similar cars');
  else if(a==='select-car')session.selectCar(id);
  else if(a==='book'){date='';slot='';session.beginBooking(id);}
  else if(a==='date'){session.selectDate(hit.dataset.date);}
  else if(a==='slot'){session.selectSlot(snapshot.booking?.date||snapshot.dates[0],hit.dataset.slot);}
  else if(a==='confirm-booking'){session.confirmBooking();}
  else if(a==='cancel-booking')session.cancelBooking();
  else if(a==='reschedule'){date='';slot='';session.reschedule();}
  else if(a==='service'){session.suspend();bridge.service(hit.dataset.route,hit.dataset.family);}
  else if(a==='source'){const car=snapshot.selectedCar?.id===id?snapshot.selectedCar:lookup(id);if(car?.listingUrl)window.open(car.listingUrl,'_blank','noopener,noreferrer');}
  else if(a==='emi'){session.selectCar(snapshot.selectedCar?.id===id?snapshot.selectedCar:id,{record:false});session.submit('Show EMI options');}
  else if(a==='gallery'){session.selectCar(snapshot.selectedCar?.id===id?snapshot.selectedCar:id,{record:false});session.submit('Show photos');}
  else if(a==='gallery-category'){const c=galleryContext(hit);galleryStates.set(c.key,{...galleryStates.get(c.key),category:hit.dataset.category,index:0});lastMarkup='';paint(snapshot);[...feed.querySelectorAll('.cargpt-gallery')].find(n=>n.dataset.galleryKey===c.key)?.querySelector(`[data-category="${hit.dataset.category}"]`)?.focus({preventScroll:true});}
  else if(a==='gallery-photo'){const c=galleryContext(hit),index=Number(hit.dataset.photo);syncGallery(c,index);c.gallery.querySelector('.cargpt-photo-gallery').scrollTo({left:index*c.gallery.querySelector('.cargpt-photo-gallery').clientWidth,behavior:event.detail&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'instant'});}
  else if(a==='gallery-enlarge'){const c=galleryContext(hit),index=Number(hit.dataset.photo),token=++viewerRevision;photoViewer?.destroy();viewerOpening=true;import('../ui/cargpt-photo-viewer.js').then(({mountPhotoViewer})=>{if(!destroyed&&token===viewerRevision){photoViewer=mountPhotoViewer(view,{src:c.photos[index],title:`${c.car.year} ${c.car.model} · ${c.category} · ${index+1}`,trigger:hit,onClose:()=>{viewerOpening=false;photoViewer=null;}});}});}
  else if(a==='gallery-feedback'){const c=galleryContext(hit),value=hit.getAttribute('aria-pressed')==='true'?'':hit.dataset.feedback;galleryStates.set(c.key,{...galleryStates.get(c.key),category:c.category,index:c.index,feedback:value});c.gallery.querySelectorAll('[data-feedback]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.feedback===value)));}
  else if(a==='gallery-share'){const c=galleryContext(hit);navigator.clipboard?.writeText(c.car.listingUrl).then(()=>bridge.notice('Car listing link copied.')).catch(()=>bridge.notice('Open the original listing to share this car.'));}
  else if(a==='address'){const car=lookup(id)||selected(snapshot);bridge.notice(car?.location||car?.city);}
 };
 const onCardSave=event=>{const card=event.target.closest('car-card[data-c3-car]');if(!card)return;const wished=card.wishlisted;card.wishlisted=bridge.saved.has(card.dataset.c3Car);if(!bridge.save(card.dataset.c3Car,wished))return;feed.querySelectorAll('car-card[data-c3-car]').forEach(other=>{if(other.dataset.c3Car===card.dataset.c3Car&&other!==card)other.wishlisted=card.wishlisted;});};
 const onCardDetails=event=>{const card=event.target.closest('car-card[data-c3-car]');if(card){if(snapshot.searchContext){session.suspend();bridge.details(card.dataset.c3Car);}else session.selectCar(card.dataset.c3Car);}};
 const onCardTestDrive=event=>{const card=event.target.closest('car-card[data-c3-car]');if(card)session.beginBooking(card.dataset.c3Car);};
 const onCardAssurance=event=>{const card=event.target.closest('car-card[data-c3-car]');if(card)bridge.notice([card.data.assuranceLead,card.data.assurance,...card.data.assurances||[]].filter(Boolean).join(' · '));};
 view.addEventListener('test-drive',onCardTestDrive);view.addEventListener('assurance-details',onCardAssurance);
 view.addEventListener('wishlist-toggle',onCardSave);view.addEventListener('view-details',onCardDetails);
 const onVisibility=()=>{if(document.hidden){cancelServiceSelection();session.suspend();paint(session.snapshot());}};view.addEventListener('click',onClick);document.addEventListener('visibilitychange',onVisibility);
 const onInput=()=>{const typing=!!input.value.trim()||attachments.snapshot().length>0;send.setAttribute('aria-label',typing?'Send message':'Start voice chat');send.dataset.typing=String(typing);send.innerHTML=icon(typing?'arrow-up-outline':'voice-1-wave-outline');};
 const onSubmit=event=>{event.preventDefault();const query=input.value.trim();if(query||attachments.snapshot().length){input.value='';const files=attachments.take();onInput();session.submit(query||'Attached files',{attachments:files});}else{attachments.close();voiceMode=true;session.setContinuousVoice?.(true);session.startVoice({requestPermission:true});}};
 const onKey=event=>{if(event.key==='Escape'&&(viewerOpening||view.querySelector('.cargpt-photo-viewer'))){event.preventDefault();event.stopPropagation();viewerRevision++;viewerOpening=false;photoViewer?.destroy();photoViewer=null;return;}const rail=event.target.closest('.cargpt-recommendations,.cargpt-challan-rail');if(rail&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();rail.scrollTo({left:event.key==='Home'?0:event.key==='End'?rail.scrollWidth:rail.scrollLeft+(event.key==='ArrowRight'?1:-1)*261,behavior:'instant'});return;}const tabs=event.target.closest('.cargpt-gallery-tabs');if(tabs&&['ArrowLeft','ArrowRight','Home','End'].includes(event.key)){event.preventDefault();const buttons=[...tabs.querySelectorAll('button:not(:disabled)')],index=buttons.indexOf(event.target),next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[next].click();return;}if(event.key!=='Escape'||event.defaultPrevented||view.querySelector('.cargpt-menu-popup,.cargpt-photo-viewer'))return;event.preventDefault();if(voiceMode)closeVoice(true);else exit(true);};
 input.addEventListener('input',onInput);composer.addEventListener('submit',onSubmit);view.addEventListener('keydown',onKey);
 if(voiceMode&&!choosingService(snapshot)&&snapshot.permission!=='denied'&&snapshot.supported){session.setContinuousVoice(true);session.startVoice({requestPermission:true});}
 return ()=>{replyReveal.destroy();paintOperation('');cancelServiceSelection();view.removeEventListener('keydown',markComparisonInput,true);view.removeEventListener('click',markComparisonInput,true);voiceSettingsPanel?.destroy();comparisonPage?.destroy();clearComparisons();view.removeEventListener('keydown',onKey);document.removeEventListener('keydown',onPhotoKey,true);view.removeEventListener('scroll',onGalleryScroll,true);input.removeEventListener('input',onInput);composer.removeEventListener('submit',onSubmit);destroyed=true;viewerRevision++;photoViewer?.destroy();unsubscribe();headerMenu.destroy();attachments.destroy();session.suspend();visuals.destroy();view.removeEventListener('click',onClick);view.removeEventListener('test-drive',onCardTestDrive);view.removeEventListener('assurance-details',onCardAssurance);view.removeEventListener('wishlist-toggle',onCardSave);view.removeEventListener('view-details',onCardDetails);document.removeEventListener('visibilitychange',onVisibility);};
}
