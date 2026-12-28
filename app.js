import {mountMastheadL2Scroll,renderMastheadL2} from './ui/masthead.js';
import {createGarageTransition} from './ui/garage-transition.js';
import {normalizeHomepageVersion,homepageProductOrder,readHomepageVersionSession,rememberHomepageVersion,updateHomepageVersionLabel,renderHomepageVersionPicker} from './ui/homepage-version.js';
import {SERVICE_CATALOGS} from './service-catalog.js';
import {createStudioLoginPreference,mountStudioConsole} from './ui/studio-console.js';
import {renderSearchBarEntry,SERVICE_SEARCH_PLACEHOLDER} from './ui/search-bar.js';
import {fetchCarDetail,loadDemoInventory} from './demo-inventory.bundle.js';
import {createBuyDiscovery} from './buy-discovery.bundle.js';
import {createBuyDiscovery as createMainBuyDiscovery} from './buy-discovery-main.bundle.js';
import {captureJourneyActivity,contextualCases,renderContextualCards,mountContextualCards,demoContextRecord,contextualReviewCases,rememberBuyContext} from './ui/contextual-cards.js';
import {MOCK_TOUR_PROFILE,createTourFeedCars} from './video-tour-mock.bundle.js';
import {createTourSession,mountVideoTourFeed,mountTourCarousel} from './video-tour.bundle.js';
import {getBuyCardFamily,getCardFamily,setCardFamily,cardReviewScope} from './car-card-settings.js';
import {createSimilarCars,rankSimilarCars,mountSimilarCarsWidget} from './ui/similar-cars.js';
import {renderSellerDetailSlider,mountSellerDetailSlider,createCarPreviewPreloader} from './ui/seller-detail-slider.js';
import {createSourceFlow} from './flow.bundle.js';
import {isL1Page,renderL1Page,buyListingWidgets} from './l1-pages.bundle.js';
import {buyLoanBudget,createBuyLoanFlow} from './ui/buy-loan.js';
import {buyHomeMarkup,createBuyHome,renderBuyPreferencesStart,mountBuyPreferencesPage,mountInlineBuyPreferences,PREFERENCE_STEPS,firstPreferenceStep,preferenceAnsweredInListing,emptyPicks} from './ui/buy-home.js';
import {buyPreferenceProfile,buyPreferenceAnswers,buyPreferenceMatches} from './buy-preferences.js';
import {serviceTopMarkup} from './ui/service-top-markup.js';
import {renderCDP,renderCDPPanel,renderCDPGallery,mountCDPGallery,getCDPGalleryPhotos,mountPhotoPreview,calculateCDPEmi} from './cdp.bundle.js';
import {createOnboarding,createSellDetails,onboardingHeader,onboardingFooter,mountOnboardingLogin} from './onboarding.bundle.js';
import {HOME_SERVICE_TABS,glassArtwork} from './ui/navigation-artwork.js';
import {renderServiceTabs} from './ui/service-tabs.js';
import {renderBottomNav,mountBottomNav} from './ui/bottom-navigation.js';
import {renderActivity,mountActivity,activityRecords,demoActivityRecords,ACTIVITY_CASES} from './ui/activity.js';
import {renderProfile} from './ui/profile.js';
import {renderLoginSheet,mountLoginSheet} from './ui/login.js';
import './ui/garage/index.js';
import {renderShowrooms} from './ui/showroom.js';
import {CLP_FILTER_OPTIONS} from './clp-filter-options.js';
import {renderAccountButton} from './ui/home-masthead.js';
import {mountServiceTabs} from './ui/service-tabs-chrome.js';
import {createCarGPTSession as createBaseCarGPTSession} from './cargpt/session.js';
import {createGeminiLiveClient} from './cargpt/live.js';
import {createSearchAcknowledgement} from './ui/search-acknowledgement.js';
const searchAcknowledgement=createSearchAcknowledgement({createLiveClient:createGeminiLiveClient});
for(const event of ['pointerdown','keydown'])document.addEventListener(event,()=>searchAcknowledgement.interrupt(),{capture:true});
window.addEventListener('popstate',()=>searchAcknowledgement.cancel());
document.addEventListener('visibilitychange',()=>{if(document.hidden)searchAcknowledgement.cancel();});
const createCarGPTSession=options=>createBaseCarGPTSession({...options,live:createGeminiLiveClient(),saveCar:id=>requestCarSave(id,true)});
import {createSearchTransition} from './ui/search-transition.js';

import {createLocationPicker,createLocationPreference,DEMO_CITY,normalizeLocationCity} from './ui/location-picker.js';
import {mountCarGPT} from './cargpt/view.js';
import {resolveEntryContext,visibleCarId,vehicleForEntry} from './cargpt/context.js';
import {revealCarGPT,leaveCarGPT} from './cargpt/entry.js';
import {mountCarGPTDiscovery} from './ui/cargpt-discovery.js';
import {playArrival,warmArrivalArtwork} from './ui/arrival-choreography.js';
import {readVoiceSettings} from './ui/cargpt-voice-options.js';
import {arrivalScript,arrivalLanguage,arrivalCaptionLanguage,arrivalVoiceSetup,prepareArrivalCue,createArrivalIntro} from './cargpt/arrival-intro.js';
// Post-onboarding arrival: play the cue, speak the introduction, then dock.
// Runs once after fresh onboarding when enabled in the Control Panel or preview URL.
let arrivalRendered={route:null,complete:null},arrival=null,arrivalRoute=null,arrivalVoice=null;
const arrivalVariantKey='cars24-cargpt-arrival-variant';
const savedArrivalVariant=localStorage.getItem(arrivalVariantKey);
const previewArrivalVariant=new URLSearchParams(location.search).get('arrival')==='on'?'1':'off';
let arrivalVariant=['off','1','2'].includes(savedArrivalVariant)?savedArrivalVariant:previewArrivalVariant;
const syncArrivalVariant=()=>{for(const select of document.querySelectorAll('[name="arrival-variant"]'))select.value=arrivalVariant;};
document.addEventListener('change',event=>{
 if(event.target.name!=='arrival-variant')return;
 arrivalVariant=event.target.value;
 localStorage.setItem(arrivalVariantKey,arrivalVariant);
 syncArrivalVariant();
 if(arrivalVariant==='off'){
  arrival?.destroy();
  discardArrivalVoice();
 }else warmArrivalArtwork(arrivalVariant);
});
function arrivalEnabled(){const flag=new URL(location.href).searchParams.get('arrival');if(arrivalVariant==='off'||flag==='off')return false;return flag==='on'||!navigator.webdriver;}
function arrivalStarting(){const prev=arrivalRendered;return prev.complete===false&&Boolean(prev.route)&&prev.route!=='splash'&&state.onboardingComplete===true&&state.personaSource==='fresh'&&state.route!=='splash'&&arrivalEnabled();}
function warmArrival(){
 if(arrivalVoice||!arrivalEnabled()||state.personaSource!=='fresh')return;
 warmArrivalArtwork(arrivalVariant);
 const live=createGeminiLiveClient({setup:arrivalVoiceSetup});
 const warm={live,playCue:prepareArrivalCue(),cancelled:false};
 warm.availability=live.configure().then(enabled=>{
  // Reuse this connection on landing. Opening it here never starts the microphone.
  if(enabled&&!warm.cancelled)void live.start({microphone:false,outputVoice:false});
  return enabled;
 });
 arrivalVoice=warm;
}
function discardArrivalVoice(){
 if(!arrivalVoice)return;
 arrivalVoice.cancelled=true;
 arrivalVoice.live.destroy();
 arrivalVoice=null;
}
function startArrival(){
 arrival?.destroy();arrivalRoute=state.route;
 const language=arrivalLanguage(readVoiceSettings().language,navigator.language);
 const captionLanguage=arrivalCaptionLanguage(language.code);
 const caption=arrivalScript({profile:state.profile,vehicle:state.vehicle,task:state.onboardingTask,serviceFamily:state.serviceFamily},captionLanguage);
 const live=arrivalVoice?.live||createGeminiLiveClient({setup:arrivalVoiceSetup});
 const {availability,playCue}=arrivalVoice||{};
 arrivalVoice=null;
 // Unlock audio inside the onboarding tap that got us here.
 void live.prepareOutput().catch(()=>{});
 const handle=playArrival({app,variant:arrivalVariant,caption,captionLanguage,intro:createArrivalIntro({caption,language,live,availability,playCue}),onDone:()=>{live.destroy();if(arrival===handle)arrival=null;}});
 arrival=handle;
}
import './components/car-card/car-card.js';
import {cardData,carImage,cardSource,listingCardContext} from './car-card-adapter.js';
import {createBooking} from './booking.bundle.js';
import {deckCard,deckRail,mountHomeDeck} from './home-deck.bundle.js';
import {offerFor} from './roadmap-model.js';
import {createRoadmap,freshRetail} from './roadmap.js';
import {mountSplash,transitionFromSplash} from './splash.bundle.js';
import {onboardingStock} from './onboarding-stock.js';
import {aiSearchEnabled,loadSearchEngine,runSearchEngine,legacySearchFilters,logSearchAction} from './ai-search-runtime.js';
import {renderCoreMarkup,createServiceTop,makeLogoMarkup,MAKE_NAMES,iconMarkup,iconForContext,mountSearch,unmountSearch,resetSearch,searchSnapshot,activeSearchServiceRequest,clearSearchRankingHistory,recentSearchRankingQueries,mountConsoleSwitch,mountConsolePersonas} from './search.bundle.js';
import {homePriceBand,ALL_DEMO_CARS,makeSelection,makeLabel,OWNERSHIP_GROUPS,ownershipLandingTab,landingBucket,bodyLabel,toggleBody,bodyChoices,DEFAULT_PROFILE,BUDGETS,CITIES,SERVICES,CARS,budgetLabel,matches,homeOrder,profileLine,validRegistration,normalizeRegistration,preferenceKmLabel} from './model.js';
const defaultInventoryCar=()=>currentInventory()[0]||ALL_DEMO_CARS[0];
const inventoryRoutes=new Set(['listings','car-detail','cdp-panel','cdp-gallery','saved','recently-viewed','contextual-similar','comparison','retail-section']);
let inventoryStatus='idle';

const $=s=>document.querySelector(s), e=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app=$('#app');
const buyLoan=createBuyLoanFlow({
 app,renderMarkup:renderCoreMarkup,viewCars:openBuyLoanCars,getApprovedAmount:approvedBuyLoanAmount,
 mountLogin:mountOnboardingLogin,onVerified:name=>{setBuyerAuthenticated(true);if(typeof name==='string'&&name.trim())state.profile.name=state.draft.name=name.trim();},getProfileName:()=>state.profile.name||'',
 onOnboardingOffer:()=>{onboarding.selectLoanBudget();$('#announcement').textContent='Your pre-approved loan offer is selected as your budget.';},
 isBudgetApplied:offer=>{
  const profile=state.context.searchProfile||state.profile;
  // A newly refined offer has its own cap; an older selected loan band does not apply the new offer.
  return state.route==='listings'&&(offer?.preApproved
   ?profile.budget===buyLoanBudget(offer.amount)
   :Boolean(profile.buyLoanBudget)&&profile.budget===profile.buyLoanBudget);
 },
});
const buyLoanURL=new URL(location.href);
const buyLoanMode=buyLoanURL.searchParams.get('buyLoan');
if(buyLoanMode==='offer'||buyLoanMode==='none'){
 buyLoan.setMode(buyLoanMode);
 buyLoanURL.searchParams.delete('buyLoan');history.replaceState(history.state,'',buyLoanURL);
}
const searchTransition=createSearchTransition(app);
const locationPreference=createLocationPreference();
const locationPicker=createLocationPicker(app,{onApply:applyLocation});
const studioLogin=createStudioLoginPreference();
const ENTRY_LOGIN_SKIP_KEY='cars24-console-login-skipped-v1';
let skippedEntryLogin=false;
try{skippedEntryLogin=localStorage.getItem(ENTRY_LOGIN_SKIP_KEY)==='true';}catch{}
let studioConsole,syncConsolePersonas;
const initialCity=()=>locationPreference.read().city||DEMO_CITY;
const initialProfile=()=>({...DEFAULT_PROFILE,city:initialCity(),model:'Any',seats:'Any',timing:'Just exploring',intent:'all',budget:'any',body:'Any',make:'Any',fuel:'Any',transmission:'Any',km:'Any'});
const state={activityHistory:[],activityViews:{global:{service:'all',status:'progress'},profile:{service:'all',status:'progress'}},activityDemo:'',homepageIntent:null,loginSkipped:false,buyDiscovery:null,journeyActivity:{buy:null,sell:null},persona:'first-time',personaSource:'fresh',buyerAuthenticated:studioLogin.resolve(),onboardingComplete:false,loanApproval:null,l1Drafts:{},retail:freshRetail(),locationGranted:false,locationStepComplete:false,locationChoice:'',guestLocation:false,route:'splash',onboarding:true,homeTab:'all',lastServiceTab:null,onboardingTask:'',profile:initialProfile(),draft:initialProfile(),history:[],context:{},vehicle:{registration:'',make:'',model:'',year:'',variant:'',km:'',city:initialCity()},scenario:'success',query:'',saved:new Set(),cardLayout:'list',directoryLayout:'list',service:'',serviceFamily:'',error:'',authReturn:'',consent:false,locationReturn:'home',editing:false};
const navItems=HOME_SERVICE_TABS;
let disposeActivity=()=>{};
let disposeMasthead=()=>{};
let disposeLogin=()=>{};
let disposeServiceTabs=()=>{};
let disposeSellerSlider,disposeBottomNav,disposeBottomNavCarGPT,galleryController,photoPreview;
let disposeVideoTour,disposeTourCarousel,tourHistorySerial=Number(history.state?.tourEntry)||0;
const tourHistoryEntries=new Map();
let disposeCarGPT,carGPTSession,busyTimer,toastTimer,resizeObserver,disposeSplash,homeDeck,disposeCarGPTDiscovery;
let homeDeckTab,homeDeckIndex=0,authRevision=0;
const noSavedCars=new Set();
const visibleSaved=()=>state.buyerAuthenticated?state.saved:noSavedCars;
const carGPTConversations=new Map();
function rememberCarGPTConversation(){
 const journey=carGPTSession?.snapshot().entryContext?.journey;if(!journey)return;
 for(const [key,session] of carGPTConversations)if(session===carGPTSession)carGPTConversations.delete(key);
 carGPTConversations.set(journey,carGPTSession);
}
function clearCarGPTConversations(){for(const session of new Set([...carGPTConversations.values(),carGPTSession]))session?.destroy();carGPTConversations.clear();carGPTSession=null;}
function listingCarGPTFilters(includeInline=false){
 const profile=state.context.searchProfile||state.profile;
 const band=homePriceBand(profile.budget);const range=band?[band.min,band.max]:String(profile.budget).startsWith('search:')?profile.budget.split(':').slice(1).map(Number):(BUDGETS.find(b=>b[0]===profile.budget)||BUDGETS.at(-1)).slice(2);
 const filters={city:profile.city,min:range[0],max:range[1],body:profile.body,make:profile.make,model:profile.model,fuel:profile.fuel,transmission:profile.transmission};
 if(includeInline){const extra=structuredClone(state.context.searchProfile?(profile.clpFilters||{}):(state.retail.clp?.extra||{}));filters.min=Math.max(filters.min,extra.budget?.min==null?0:extra.budget.min/100000);filters.max=Math.min(filters.max,extra.budget?.max==null?Infinity:extra.budget.max/100000,state.buyerAuthenticated&&state.loanApproval?.active?state.loanApproval.cap:Infinity);filters.clpFilters=extra;filters.clpProfile=structuredClone(profile);if(state.retail.clp?.seller&&state.retail.clp.seller!=='all')filters.clpSeller=state.retail.clp.seller;}
 return filters;
}
function clearCarGPTSession(){
 const session=carGPTSession;
 carGPTSession=null;
 session?.destroy();
}
function restartCarGPT(){
 const old=carGPTSession,prior=old.snapshot();
 const cars=prior.entryContext?.carIds.map(id=>old.getCar(id)).filter(Boolean)||[];
 const selected=prior.entryContext?.selectedId?old.getCar(prior.entryContext.selectedId):null;
 clearCarGPTSession();
 carGPTSession=createCarGPTSession({city:state.profile.city||'Gurugram'});carGPTSession.setOutputMode(prior.outputMode);
 if(prior.entryContext)carGPTSession.applyEntryContext({...prior.entryContext,cars});
 if(selected)carGPTSession.selectCar(selected,{entry:true});
 render();
}
function captureCarGPTContext(selectedId){
 const contextTab=(state.context.page||state.homeTab)==='all'?state.lastServiceTab:state.context.page||state.homeTab;
 const selectedCar=selectedId?(typeof selectedId==='object'?selectedId:ALL_DEMO_CARS.find(car=>car.id===selectedId)):['car-detail','cdp-panel','cdp-gallery'].includes(state.route)?currentCDPCar():null;
 let listing=null;
 if(state.route==='listings'){
  const discovery=retail.carGPTListings(),byId=new Map([...ALL_DEMO_CARS,...discovery.cars].map(car=>[car.id,car]));
  const nodes=[...app.querySelectorAll('.clp-card[data-car-id]')],ids=[...new Set(nodes.map(node=>node.dataset.carId))];
  const cars=ids.length?ids.map(id=>byId.get(id)).filter(Boolean):discovery.cars;
  const page=app.querySelector('#page-scroll'),box=page?.getBoundingClientRect(),toolbar=app.querySelector('.clp-toolbar')?.getBoundingClientRect();
  const visibleId=box?visibleCarId(nodes.map(node=>({...node.getBoundingClientRect().toJSON(),id:node.dataset.carId})),{top:Math.max(box.top,toolbar?.bottom||box.top),bottom:box.bottom}):null;
  const engineFilters=state.context.searchMeta?.engine?.filters;
  const filters=listingCarGPTFilters(true);
  listing={cars,visibleId,filters:engineFilters?{...filters,...legacySearchFilters(engineFilters,filters.city)}:filters,engineFilters};
 }
 return resolveEntryContext({route:state.route,homeTab:state.homeTab,lastServiceTab:state.lastServiceTab,profile:state.profile,vehicle:vehicleForEntry(state.vehicle,state.l1Drafts?.[contextTab]),onboarding:onboarding.snapshot(),onboardingTask:state.onboardingTask,loanApproval:state.buyerAuthenticated?state.loanApproval:null,listing,selectedCar});
}
function continueCarGPTJourney({journey,vehicle,loanType}){
 carGPTSession?.suspend();
 const origin=state.history.at(-1)?.route||'';
 const resuming=origin==='service-entry'&&state.serviceFamily===journey
  ||journey==='loans'&&['loan-profile','loan-offer'].includes(origin)
  ||['sell','challan'].includes(journey)&&origin.startsWith(journey+'-');
 function open(){
  if(vehicle)state.vehicle={...state.vehicle,...vehicle,city:state.vehicle.city};
  state.homeTab=journey;state.serviceFamily=journey;
  if(journey==='sell')return go(state.vehicle.model?'sell-review':'sell-entry');
  if(journey==='challan')return go('challan-entry');
  if(journey==='loans'){state.service=loanType||'Used-car loan';return go(loanType==='Personal loan'?'service-entry':'loan-profile');}
  state.service=journey==='checks'?'Car inspection':journey==='insurance'?'Car insurance':'Vehicle services';return go('service-entry');
 }
 return resuming?open():beginServiceLocation(open);
}
function openCarGPT(selectedId,context={},trigger=null){
 const searchRequest=currentSearchRequest();
 const source=trigger||document.activeElement;
 const returnFocus=source?.dataset?.cargptNudge?`[data-cargpt-nudge="${CSS.escape(source.dataset.cargptNudge)}"]`:source?.dataset?.fdAction?'[data-fd-action="assistant"]':source?.dataset?.action?`[data-action="${source.dataset.action}"]`:null;
 const entry=captureCarGPTContext(selectedId),revision=authRevision,origin=state.context;
 const enter=async()=>{
  const selected=entry.cars?.find(car=>car.id===entry.selectedId)||(['detail','listing'].includes(entry.surface)?entry.cars?.[0]:null);
  if(selected?.snapshotVersion){try{await fetchCarDetail(selected);}catch{selected.detailError=true;}}
  if(revision!==authRevision||origin!==state.context)return;
  clearCarGPTSession();
  state.onboarding=false;carGPTSession=createCarGPTSession({city:state.profile.city||'Gurugram'});
  carGPTSession.applyEntryContext(entry,{opening:!selectedId&&!context.initialQuery&&!context.curatedSearch});
  if(context.curatedSearch)carGPTSession.continueSearch(context.curatedSearch);
  if(selected)carGPTSession.selectCar(selected,{entry:true,record:false});
  else if(selectedId)carGPTSession.selectCar(typeof selectedId==='object'?selectedId:ALL_DEMO_CARS.find(car=>car.id===selectedId)||selectedId,{entry:true,record:false});
  logSearchAction(searchRequest,'car-gpt');
  go('cargpt',{returnToBottomNav:['home','activity','showrooms','orders','garage','l1'].includes(state.route),returnFocus,...context,cargptEntryMode:'voice'});
 };revealCarGPT({trigger,anchor:source,enter,findTrigger:()=>returnFocus?app.querySelector(returnFocus):null});
}
function closeCarGPT(){
 const {returnToBottomNav,cdpReturn,clpReturn,returnToSearch,returnFocus}=state.context;
 clearCarGPTSession();
 if(returnToBottomNav||cdpReturn||clpReturn||returnToSearch)back();
 else go('listings',{},true);
 if(returnFocus)app.querySelector(returnFocus)?.focus({preventScroll:true});
}
function icon(name){return iconMarkup(name);}
function glass(i,size='',cls=''){return glassArtwork(i,cls);}
function action(label,act,value='',cls='primary',extra=''){return `<button class="${cls}" data-action="${act}" data-value="${e(value)}" ${extra}>${e(label)}</button>`;}
function choice(label,act,value='',sub='',g=null,selected=null,make=''){return `<button class="choice${selected?' selected':''}" data-action="${act}" data-value="${e(value)}" ${selected!==null?`aria-pressed="${!!selected}"`:''}>${make?makeLogoMarkup(make):g!==null?glass(g):''}<span class="choice-label">${e(label)}${sub?`<small>${e(sub)}</small>`:''}</span>${selected!==null?`<span class="check" aria-hidden="true">${icon("check")}</span>`:`<span class="chev" aria-hidden="true">${icon("next")}</span>`}</button>`;}
function field(label,name,placeholder='',value='',type='text',extra=''){return `<label class="field">${e(label)}<input name="${name}" type="${type}" placeholder="${e(placeholder)}" value="${e(value)}" ${extra}></label>`;}
function select(label,name,items,value=''){return `<label class="field">${label==='Make'?`<span class="make-field-label">${e(label)}${makeLogoMarkup(value)}</span>`:e(label)}<select name="${name}"><option value="">Choose ${e(label.toLowerCase())}</option>${items.map(x=>`<option ${x===value?'selected':''}>${e(x)}</option>`).join('')}</select></label>`;}
function registration(value=state.vehicle.registration,{minimal=false}={}){const tag=minimal?'div':'label';return `<${tag} class="field">${minimal?'':'Vehicle registration number'}<div class="reg-wrap"><span class="plate-prefix" aria-hidden="true">IND</span><input class="registration" name="registration" ${minimal?'aria-label="Vehicle registration number"':'aria-describedby="reg-help"'} autocomplete="off" placeholder="DL 01 AB 1234" value="${e(value)}" maxlength="13" required></div></${tag}>${minimal?'':'<p id="reg-help" class="field-hint">Use a sample number such as DL 01 AB 1234.</p>'}`;}
function errors(){return `<div id="form-error" class="error" role="alert">${e(state.error)}</div>`;}
function footer(primary,secondary='',note=''){return `<div class="actions">${primary}${secondary}${note?`<p class="inline-note">${e(note)}</p>`:''}</div>`;}
function focusView(title,content,foot='',opts={}){const useL2=!state.onboarding&&['saved','recently-viewed','activity-detail'].includes(state.route);const onboardSkip=state.onboarding?action('Skip','complete-onboarding','','text-btn'):'';return `<div class="view ${state.onboarding?'onboarding-shell':''} ${opts.cls||''}">${state.onboarding?onboardingHeader(({sell:'Sell your car',loans:'Get loans',ownership:'Vehicle ownership',buy:'Enter your preferences'})[state.profile.intent]||'Your details'):useL2?renderMastheadL2({title,sticky:false,trackScroll:true,actions:opts.header==='back-only'?[]:[{action:'home',ariaLabel:'Back to homepage',icon:icon('cross-large-outline')}] }):`<header class="focus-header">${action('','back','','icon-btn',`aria-label="Back"`).replace('></button>',`>${icon('arrow-left-filled')}</button>`)}${opts.header==='back-only'?'':`<img class="mini-brand" src="./assets/home-imgLight.svg" alt="Cars24">${action('','home','','icon-btn close',`aria-label="Back to homepage"`).replace('></button>',`>${icon('cross-large-outline')}</button>`)}`}</header>`}<div class="form-content" id="page-scroll">${opts.progress?`<p class="progress-label">Step ${opts.progress} of 4</p><div class="progress-track" aria-label="Step ${opts.progress} of 4">${[1,2,3,4].map(i=>`<span class="${i<=opts.progress?'done':''}"></span>`).join('')}</div>`:''}${opts.art!==undefined?`<div class="hero-art small">${glass(opts.art)}</div>`:''}${title&&!useL2?`<h2 tabindex="-1">${title}</h2>`:''}${content}${state.onboarding?'':foot}</div>${state.onboarding?onboardingFooter(`${foot}${onboardSkip}`,'onboard-focus-footer'):''}</div>`;}
const INTENT_CURRENT_CITY='Delhi';
const SESSION_KEY='cars24-prototype-session-v2';
const RETIRED_LOCATION_ROUTES=['buyer-access','buyer-city','buyer-login','buyer-code','city','location'];
const ACTIVITY_SURFACES=['account','activity','account-activity','profile-login','activity-detail','recently-viewed','saved','garage','orders','retail-orders'];
const ACCOUNT_PAGES={
 'activity-detail':['Activity','View your activity'],
 'saved':['Saved cars','See the cars you’ve saved'],
 'recently-viewed':['Recently viewed','See the cars you’ve viewed'],
 'orders':['My Orders','See your test drives and inspections'],
 'retail-orders':['My Orders','See your test drives and inspections'],
 'appointment-thank-you':['My appointment','See your appointment details'],
 'garage':['My Garage','See your cars and documents'],
 'resume':['Your previous visit','See your saved activity'],
 'loan-offer':['Your car budget','See your loan approval'],
 'service-review':['Your service','Review your saved service details'],
 'challan-result':['Your challans','See your vehicle’s challans']
};
const emptyVehicle=()=>({registration:'',make:'',model:'',year:'',variant:'',km:'',city:state.profile.city||initialCity()});
function accountPage(){
 if(state.buyerAuthenticated)return '';
 const page=ACCOUNT_PAGES[state.route]||(!state.onboarding&&['booking','booking-slots','booking-review'].includes(state.route)?['Book an appointment','Continue your appointment']:null)||(state.route==='cdp-panel'&&['reservation','reserve-result','test-drive-result'].includes(state.context.panel)?['Reserve this car','Continue your reservation']:null);
 if(!page)return '';
 const [title,copy]=page;
 return focusView(title,`<section class="activity-empty"><span class="activity-empty-icon">${icon(state.route==='garage'?'garage':'orders')}</span><h2>Login to continue</h2><p>${copy}.</p>${action('Login','profile-login')}</section>`,'',{header:state.route==='saved'?'back-only':undefined});
}
function storedSurfaceContext(context={},scrollTop=context.scrollTop||0){const keys=['sellStep','sellQuery','family','page','appointmentHome','contextualReturn','contextualIndex','activityId','activityOrigin','loginOrigin','loginActivityId','loginActivityOrigin','returnActivityFocus','contextualFocus','surfaceReturnFocus','id','serviceRegistration','authIntent','loginBackdrop','searchProfile','searchCity','legacyComposition','activityQuery','bookingKind','bookingPreview','homeBrowseEntry','entryLocationPending','searchMeta','searchEntry','contextualSearchDraft','contextualSearchCity','contextualResume','snapshot','searches','city','listing'];return {...Object.fromEntries(keys.filter(key=>context[key]!==undefined).map(key=>[key,context[key]])),scrollTop};}
function syncActivityURL(){
 const url=new URL(location.href),route=state.route;
 // Only the CLP/CDP starting points own ?view=clp|cdp; journey pages keep a plain URL so reload restores the saved session.
 const flowView=['clp','cdp'].includes(url.searchParams.get('view'));
 if(route==='car-detail'&&(state.context.legacyComposition||flowView)){
  url.searchParams.set('view','cdp');url.searchParams.set('car',state.context.id||'figma-creta');history.replaceState(history.state,'',url);return;
 }
 if(route==='listings'&&state.context.legacyComposition||route==='home'&&url.searchParams.get('view')==='cdp'){
  url.searchParams.set('view',route==='listings'?'clp':'home');url.searchParams.delete('car');history.replaceState(history.state,'',url);return;
 }
 if(['listings','car-detail'].includes(route))return;
 if(ACTIVITY_SURFACES.includes(route)){
  url.searchParams.set('view',route==='account'?'profile':route);
  for(const key of ['activity','from','source'])url.searchParams.delete(key);
  if(state.buyerAuthenticated&&route==='activity-detail'&&state.context.activityId)url.searchParams.set('activity',state.context.activityId);
  if(route==='activity-detail'||route==='profile-login')url.searchParams.set('from',state.context.activityOrigin||state.context.loginOrigin||'account');
  if(state.buyerAuthenticated&&route==='profile-login'&&state.context.loginActivityId){url.searchParams.set('activity',state.context.loginActivityId);url.searchParams.set('source',state.context.loginActivityOrigin||'activity');}
  history.replaceState(null,'',url);
 }else if(route==='home'&&['profile',...ACTIVITY_SURFACES].includes(url.searchParams.get('view'))){
  url.searchParams.set('view','home');for(const key of ['activity','from','source'])url.searchParams.delete(key);history.replaceState(null,'',url);
 }
}
function restoreActivityEntry(view){
 const params=new URLSearchParams(location.search),target=view==='profile'?'account':view,activityId=params.get('activity'),origin=params.get('from');
 const restored=restoreSession();if(restored==='guest-service-entry')return;if(restored&&target==='profile-login'&&state.route===target&&state.context.authIntent)return;state.onboarding=false;
 const origins=[...ACTIVITY_SURFACES,'home','l1'];
 const from=origins.includes(origin)?origin:target==='profile-login'?'account':target==='activity-detail'?'activity':'account';
 if(target==='profile-login'&&state.buyerAuthenticated){if(restored)return;go(from==='profile-login'?'account':from,{},true);return;}
 const source=['activity','account-activity','home','l1'].includes(params.get('source'))?params.get('source'):'activity';
 if(target==='account-activity'&&!state.history.some(entry=>entry.route==='account'))state.history.push({route:'account',homeTab:state.homeTab,context:{}});
 const seedParent=route=>{if(route==='account-activity'&&!state.history.some(entry=>entry.route==='account'))state.history.push({route:'account',homeTab:state.homeTab,context:{}});if(!state.history.length||state.history.at(-1).route!==route)state.history.push({route,homeTab:state.homeTab,context:{}});};
 if(['activity-detail','profile-login','recently-viewed','saved'].includes(target)){
  const parent=['recently-viewed','saved'].includes(target)?'account':from,prior=state.history.at(-1);
  if(parent==='activity-detail'){
   if(!prior||prior.route!==parent||(activityId&&prior.context?.activityId!==activityId)){seedParent(source);state.history.push({route:parent,homeTab:state.homeTab,context:{activityId,activityOrigin:source}});}
   else if(state.history.length===1){const ancestors=source==='account-activity'?[{route:'account',homeTab:state.homeTab,context:{}}]:[];state.history.unshift(...ancestors,{route:source,homeTab:state.homeTab,context:{}});}
  }else seedParent(parent);
 }

 const sameEntity=target==='activity-detail'?(!activityId||state.context.activityId===activityId):target==='profile-login'?(!activityId||state.context.loginActivityId===activityId):true;
 if(restored&&state.route===target&&sameEntity)return;
 go(target,{...(target==='activity-detail'?{activityId,activityOrigin:from}:{}),...(target==='profile-login'?{loginOrigin:from,...(activityId?{loginActivityId:activityId,loginActivityOrigin:source}:{})}:{})},true);
}
function saveSession(){
 saveBookingProgress();
 try{const {previous,...retailState}=state.retail;const scrollTop=app.querySelector('#page-scroll,#l1-scroll')?.scrollTop||0;localStorage.setItem(SESSION_KEY,JSON.stringify({version:2,homepageIntent:state.homepageIntent,activityHistory:state.activityHistory,activityViews:state.activityViews,activityDemo:state.activityDemo,loginSkipped:state.loginSkipped,buyDiscovery:state.buyDiscovery,persona:state.persona,journeyActivity:state.journeyActivity,route:state.route,context:storedSurfaceContext(state.context,scrollTop),history:state.history.map(({route,homeTab,context})=>({route,homeTab,context:storedSurfaceContext(context)})),scenario:state.scenario,consent:state.consent,authReturn:state.authReturn,editing:state.editing,profile:state.profile,draft:state.draft,vehicle:state.vehicle,homeTab:state.homeTab,lastServiceTab:state.lastServiceTab,onboarding:state.onboarding,onboardingComplete:state.onboardingComplete,buyerAuthenticated:state.buyerAuthenticated,locationGranted:state.locationGranted,locationStepComplete:state.locationStepComplete,locationChoice:state.locationChoice,onboardingTask:state.onboardingTask,service:state.service,serviceFamily:state.serviceFamily,loanApproval:state.loanApproval,l1Drafts:state.l1Drafts,accountVehicleDraft:state.accountVehicleDraft,guestVehicleDraft:state.buyerAuthenticated?state.guestVehicleDraft:{vehicle:state.vehicle,l1Drafts:state.l1Drafts},saved:[...state.saved],retail:retailState,onboardingState:onboarding.snapshot()}));}catch{}
}
function rememberGlobalLocation(city,current){
 locationPreference.remember({city,currentLocationUsed:current,locationEstablished:true});
 state.locationStepComplete=true;
 state.locationChoice=current?'demo-current':'selected-city';
 state.vehicle.city=city;
}
function profileAtCity(profile,city){
 if(profile.city===city)return profile;
 const next={...profile,city};
 delete next.locality;delete next.address;
 return next;
}
async function moveEngineResultsToCity(city,context,meta){
 const removedChips=(meta.pendingChips||meta.removedChips).filter(key=>key!=='city');
 const next=await runSearchEngine({query:meta.engineQuery,selectedModel:meta.selectedModel,city,cityOverride:city,removedChips,...searchRankingPreferences()});
 if(state.context!==context||context.searchMeta!==meta)return;
 if(!next){toast('Could not refresh results for that city. Try again.');return;}
 context.searchProfile=profileAtCity(context.searchProfile,city);
 context.searchMeta={...meta,engine:next,city,cityOverride:city,removedChips,pendingChips:undefined};
 context.aiVisibleCount=24;
 context.scrollTop=$('#page-scroll')?.scrollTop||0;
 state.context.clpFiltersEdited=true;
 render();
}
function applyLocation(city,current){
 const localKey=locationProfileKey();
 const localProfile=localKey&&state.context[localKey];
 const profile=localProfile||state.profile;
 const changed=profile.city!==city;
 if(!localProfile)rememberGlobalLocation(city,current);
 if(state.route==='preferences'||state.route==='intent')state.draft=profileAtCity(state.draft,city);
 if(changed){
  const nextProfile=profileAtCity(profile,city);
  if(localKey&&state.context.searchMeta?.engine){void moveEngineResultsToCity(city,state.context,state.context.searchMeta);return;}
  if(localKey)state.context[localKey]=nextProfile;else state.profile=nextProfile;
  app.querySelectorAll('.home-location-name,.clp-city-title strong,.clp-location .masthead-l2-action-text').forEach(node=>{node.textContent=city;});
  app.querySelectorAll('.brand-location>span').forEach(node=>{if(node.firstChild?.nodeType===Node.TEXT_NODE)node.firstChild.nodeValue=city;});
  app.querySelectorAll('.flow-list-city').forEach(node=>{if(node.firstChild?.nodeType===Node.TEXT_NODE)node.firstChild.nodeValue=city+' ';});
  app.querySelectorAll('.clp-city small').forEach(node=>node.remove());
  const results=app.querySelector('.clp-results,.flow-list-results');
  if(results){
   const scroll=app.querySelector('#page-scroll,#l1-scroll,.flow-listing-scroll'),top=scroll?.scrollTop;
   if(state.context.searchMeta){
    state.context.clpFiltersEdited=true;
    state.context.searchMeta={...state.context.searchMeta,edited:true,answer:'Updated sample results for your selected filters.',filters:{...state.context.searchMeta.filters,city}};
   }
   const html=isBuyListingPage()?buyListing():retail.view('listings');
   const template=document.createElement('template');template.innerHTML=html;
   const next=template.content.querySelector('.clp-results,.flow-list-results');
   if(next){
    renderCoreMarkup(results,next.innerHTML);
    hydrateCarCards();updateListingWishlistCount();retail.afterRender(results);
    if(scroll)scroll.scrollTop=top;
   }
  }
 }
 if(state.route==='intent')onboarding.refresh();
 if(state.buyerAuthenticated)captureJourneyActivity(state);retail.persist();saveSession();updateInspector();
}
function locationProfileKey(){
 if(state.route!=='listings')return null;
 return state.context.searchProfile?'searchProfile':state.context.searchFilters?'searchFilters':null;
}
function changeLocationPermission(choice){
 if(!['once','always-allow','denied'].includes(choice))return;
 const preference=choice==='once'?locationPreference.allowOnce():locationPreference.remember({permission:choice});
 locationPicker.setPermission(preference.permission);
 studioConsole?.refresh();
}
function locationPermissionOptions(preference){
 return {permission:preference.permission,onPermissionDecision:changeLocationPermission};
}
function openSharedLocation(trigger){
 const localKey=locationProfileKey();
 const preference=locationPreference.read();
 if(state.onboarding&&state.route==='intent')return locationPicker.open(trigger,state.profile.city,{
  ...locationPermissionOptions(preference),embedded:true,askPermission:false,currentCity:INTENT_CURRENT_CITY,
 });
 return locationPicker.open(trigger,(state.context[localKey]||state.profile).city,{
  ...locationPermissionOptions(preference),scope:localKey?'temporary':'global',currentAtOffice:!localKey&&state.locationChoice==='demo-current',
  required:!preference.locationEstablished&&!localKey,
 });
}
function requestOnboardingLocation(city,apply,onDismiss,currentCity=DEMO_CITY){
 if(!app.firstElementChild)render();
 const active=app.ownerDocument.activeElement;
 const preference=locationPreference.read();
 // As on the phone: nobody is asked for a city when the app may look where they are.
 if(state.onboarding&&preference.permission==='always-allow')return apply(currentCity,true);
 locationPicker.open(app.contains(active)?active:app,city,{
  ...locationPermissionOptions(preference),apply,onDismiss,required:!preference.locationEstablished,
  onBack:state.route==='intent'&&state.context.entryLocationPending?onDismiss:undefined,
  embedded:state.onboarding,currentCity,currentAtOffice:state.locationChoice==='demo-current',
 });
}
function awaitingEntryLogin(){return state.route==='splash'||state.route==='onboarding-login';}
function offersOnboardingLogin(){return !studioLogin.resolve();}
function rememberLoginState(authenticated,{skip=false}={}){
 studioLogin.remember(authenticated);
 skippedEntryLogin=skip;
 try{
  if(skip)localStorage.setItem(ENTRY_LOGIN_SKIP_KEY,'true');
  else localStorage.removeItem(ENTRY_LOGIN_SKIP_KEY);
 }catch{}
}
function openEntryLocation(){
 state.loginSkipped=!state.buyerAuthenticated;
 syncOnboardingLoanOffer();
 return go('intent',{entryLocationPending:true},true);
}
function finishOnboardingLogin(authenticated,name){
 if(state.route!=='onboarding-login')return;
 setBuyerAuthenticated(authenticated,{skip:!authenticated});
 state.profile={...state.profile,name};
 state.draft={...state.draft,name};
 return openEntryLocation();
}
function finishIntentLocation(city,current){
 state.locationStepComplete=true;
 delete state.context.entryLocationPending;
 if(city)applyLocation(city,current);
 else{
  onboarding.refresh();
  updateInspector();
  saveSession();
 }
 app.focus({preventScroll:true});
}
function beginServiceLocation(next){
 const previous=normalizeLocationCity(state.profile.city)||locationPreference.read().city||DEMO_CITY;
 requestOnboardingLocation(previous,(city,current)=>{
  rememberGlobalLocation(city,current);
  state.profile=profileAtCity(state.profile,city);
  state.draft=profileAtCity(state.draft,city);
  next();
 },()=>{
  state.locationStepComplete=true;
  next();
 });
}
function restoreSession({returning=false}={}){
 try{const saved=JSON.parse(localStorage.getItem(SESSION_KEY));if(saved?.version!==2||!saved.profile||!saved.draft)return false;
 const restoreCity=profile=>{
  if(!profile?.city)return profile;
  const city=normalizeLocationCity(profile.city);
  if(city===profile.city)return profile;
  if(city)return {...profile,city};
  const next={...profile,city:DEMO_CITY};delete next.locality;delete next.address;return next;
 };
 const restoreEntry=entry=>{
  if(!entry||!RETIRED_LOCATION_ROUTES.includes(entry.route))return entry;
  const route=entry.context?.returnRoute;
  return route&&!RETIRED_LOCATION_ROUTES.includes(route)?{...entry,route,context:entry.context.returnContext||{}}:null;
 };
 const restoreContext=context=>{
  const next={...context};
  for(const key of ['searchProfile','searchFilters'])if(next[key])next[key]=restoreCity(next[key]);
  for(const key of ['loginBackdrop','authIntent'])if(RETIRED_LOCATION_ROUTES.includes(next[key]?.route)){
   const restored=restoreEntry(next[key]);
   if(restored)next[key]=restored;else delete next[key];
  }
  return next;
 };
 if(saved.locationChoice==='demo-current'&&!locationPreference.read().currentLocationUsed)locationPreference.remember({city:saved.profile.city,currentLocationUsed:true,locationEstablished:true});
 const {onboardingState,version,...fields}=saved;Object.assign(state,fields,{profile:restoreCity(saved.profile),draft:restoreCity(saved.draft),vehicle:restoreCity(saved.vehicle)||state.vehicle,context:restoreContext(saved.context),saved:new Set(saved.saved||[]),retail:{...freshRetail(),...saved.retail},history:(saved.history||[]).map(restoreEntry).filter(Boolean).map(entry=>({...entry,context:restoreContext(entry.context)})),personaSource:'saved',persona:returning?'returning':saved.persona||'first-time'});state.buyerAuthenticated=(returning||!awaitingEntryLogin())&&studioLogin.resolve(returning?true:saved.buyerAuthenticated===true);
 if(state.buyerAuthenticated&&!saved.buyerAuthenticated&&saved.accountVehicleDraft){
  state.vehicle=saved.accountVehicleDraft.vehicle||emptyVehicle();state.l1Drafts=saved.accountVehicleDraft.l1Drafts||{};
 }else if(!state.buyerAuthenticated){
  if(saved.buyerAuthenticated||!saved.guestVehicleDraft)state.accountVehicleDraft||={vehicle:state.vehicle,l1Drafts:state.l1Drafts};
  state.vehicle=saved.guestVehicleDraft?.vehicle||emptyVehicle();
  state.l1Drafts=saved.guestVehicleDraft?.l1Drafts||{};
 }
 const booked=state.retail.booking;if(state.buyerAuthenticated&&booked?.kind==='inspection'&&booked.status==='booked'&&!booked.sellEntryReset){const number=normalizeRegistration(booked.vehicleSnapshot?.registration||'');if(number&&normalizeRegistration(state.l1Drafts?.sell||'')===number)delete state.l1Drafts.sell;booked.sellEntryReset=true;}onboarding.restore(onboardingState);
 if(saved.onboardingComplete||returning){state.onboarding=false;const returningHome=state.persona==='returning';if(returningHome)state.homeTab='all';const buyerListings=false;state.route=buyerListings?'listings':state.homeTab==='ownership'?'garage':'home';state.context={appointmentHome:saved.context?.appointmentHome,contextualIndex:saved.context?.contextualIndex||0,...(buyerListings&&saved.journeyActivity?.buy?{searchProfile:structuredClone(saved.journeyActivity.buy.profile),legacyComposition:true}:{}),scrollTop:!buyerListings&&saved.route==='home'?saved.context?.scrollTop||0:0};if(buyerListings&&saved.journeyActivity?.buy){state.retail.clp=structuredClone(saved.journeyActivity.buy.clp||{});state.retail.emiActive=saved.journeyActivity.buy.emiActive;}}
 else if(['buyer-code'].includes(state.route))state.route='buyer-login';
 else if(state.route==='auth-code')state.route='auth-phone';
 else if(['ownership-setup','onboarding-details'].includes(state.route)){state.route='onboarding-task';state.context={family:state.profile.intent};}
 else if(state.route==='loading')state.route=state.profile.intent==='sell'?'sell-entry':'intent';
 if(!returning&&ACTIVITY_SURFACES.includes(saved.route)){state.route=saved.route;state.context=restoreContext(saved.context);}
 state.context=restoreContext(state.context);
 const entry=state.context.authIntent,entryPage=entry?.route==='l1'?entry.context?.page:entry?.route==='home'?entry.context?.tab:null;
 if(state.route==='profile-login'&&entry?.kind==='navigate'&&['loans','checks','challan','insurance','care'].includes(entryPage)){
  const origin=state.context.loginBackdrop||state.history.at(-1)||{route:'home',homeTab:'all',context:{},onboarding:false};
  if(Number.isInteger(origin.historyLength))state.history.length=Math.min(state.history.length,origin.historyLength);else if(state.history.at(-1)?.route===origin.route)state.history.pop();
  Object.assign(state,{route:origin.route,homeTab:origin.homeTab||state.homeTab,context:origin.context||{},onboarding:origin.onboarding??false});
  go(entry.route,entry.context||{},entry.replace);return 'guest-service-entry';
 }
 if(returning){state.persona='returning';state.activityDemo='overview';state.buyerAuthenticated=studioLogin.resolve(true);state.locationStepComplete=true;}
 if(RETIRED_LOCATION_ROUTES.includes(state.route)){
  const origin=restoreEntry(saved)||state.history.pop();
  state.route=origin?.route||(state.draft.intent==='buy'?'preferences':'intent');state.context=origin?.context||{};
  const pending=onboardingState?.pending?.destination&&onboarding.snapshot().pending?.destination;
  const destination=pending&&!RETIRED_LOCATION_ROUTES.includes(pending)?pending:state.homeTab==='ownership'?'garage':onboarding.hasPreferences(state.draft)&&state.draft.intent==='buy'?'listings':'home';
  render();onboarding.enter({destination,profile:state.draft});return true;
 }
 if(awaitingEntryLogin()&&studioLogin.resolve()){setBuyerAuthenticated(true);state.loginSkipped=false;openEntryLocation();return true;}
 if(state.buyerAuthenticated&&state.route==='profile-login'){completeProfileLogin();return true;}
 if(state.buyerAuthenticated&&state.route==='auth-phone'){completeLegacyLogin();return true;}
 if(['home','listings'].includes(state.route)&&!state.locationStepComplete){onboarding.enter({destination:state.route,profile:state.profile});return true;}
 render();return true;}catch{return false;}
}
function isLoginRoute(route){return ['profile-login','auth-phone','auth-code'].includes(route);}
function setBuyerAuthenticated(authenticated,{skip=false}={}){
 garageTransition?.cancel();
 if(authenticated!==state.buyerAuthenticated){
  authRevision++;
  clearSearchRankingHistory();
  const draft={vehicle:state.vehicle,l1Drafts:state.l1Drafts};
  if(authenticated){
   state.guestVehicleDraft=structuredClone(draft);
   const account=state.accountVehicleDraft;
   if(account&&!draft.vehicle.registration&&!draft.vehicle.model&&!Object.values(draft.l1Drafts||{}).some(Boolean)){
    state.vehicle=account.vehicle||emptyVehicle();state.l1Drafts=account.l1Drafts||{};
   }
  }else{
   state.accountVehicleDraft=draft;
   state.vehicle=state.guestVehicleDraft?.vehicle||emptyVehicle();
   state.l1Drafts=state.guestVehicleDraft?.l1Drafts||{};
   clearTimeout(busyTimer);
   clearCarGPTSession();
   unmountSearch();
   resetSearch();
   searchAcknowledgement.cancel();
   booking.reset();
   retail.disposeVoice(true);
   state.retail.transcript='';
   state.retail.voiceStatus='';
   if(state.retail.accountSearch){Object.assign(state.retail,state.retail.accountSearch);delete state.retail.accountSearch;}
   if(state.loanApproval?.active&&state.profile.intent==='loans'&&state.profile.budget===`search:0:${state.loanApproval.cap}`)state.profile.budget='any';
   const tours=[...tourHistoryEntries.values()];
   for(const entry of [state,...state.history,state.context.loginBackdrop,...tours,...tours.flatMap(tour=>tour.history)].filter(Boolean)){
    delete entry.context?.sellerSlider;
    delete entry.context?.searchMeta;
    delete entry.context?.searchQuery;
    delete entry.context?.voiceQuery;
    delete entry.context?.initialQuery;
    if(entry.context&&Object.hasOwn(entry.context,'activityQuery'))delete entry.context.searchProfile;
    delete entry.context?.activityQuery;
    delete entry.context?.serviceRegistration;
   }
  }
 }
 state.buyerAuthenticated=authenticated;
 rememberLoginState(authenticated,{skip});
 studioConsole?.refresh();
}
function completeProfileLogin(phone=''){
 setBuyerAuthenticated(true);state.loginSkipped=false;
 if(phone)state.profile.phone=phone;
 const {authIntent:intent,loginBackdrop}=state.context;
 if(loginBackdrop?.url)history.replaceState(history.state,'',loginBackdrop.url);
 back({authSuccess:true});
 return resumeAuth(intent);
}
function completeLegacyLogin(){
 setBuyerAuthenticated(true);
 if(state.authReturn==='sell'){state.profile.intent='sell';state.homeTab='sell';return go('sell-valuation');}
 state.service='Credit score';
 return go('handoff',{title:'Continue to your credit service.',copy:'Your credit task has been retained. No credit score or lending decision is simulated.',icon:4});
}
function refreshSignedInAccountButtons(){
 serviceTop.refresh();
 const template=document.createElement('template');
 template.innerHTML=renderAccountButton({profile:state.profile,authenticated:true});
 const replacement=template.content.firstElementChild;
 for(const button of app.querySelectorAll('[data-action="account"][data-account-auth]')){
  if(button.closest('#service-top'))continue;
  button.classList.add('account-authenticated');
  button.dataset.accountAuth=replacement.dataset.accountAuth;
  button.replaceChildren(replacement.firstElementChild.cloneNode(true));
 }
}
function changeStudioLogin(authenticated){
 if(awaitingEntryLogin()){
  setBuyerAuthenticated(authenticated);
  state.loginSkipped=!authenticated;
  if(authenticated&&state.route==='onboarding-login')return openEntryLocation();
  studioConsole?.refresh();
  return;
 }
 if(authenticated&&state.route==='intent'&&state.context.entryLocationPending&&state.loginSkipped){
  setBuyerAuthenticated(true);
  state.loginSkipped=false;
  return;
 }
 if(authenticated&&state.route==='profile-login')return completeProfileLogin();
 if(authenticated&&isLoginRoute(state.route))return completeLegacyLogin();
 if(authenticated&&['buyer-login','buyer-code'].includes(state.route))return onboarding.handle('onboard-verify','');
 if(authenticated===state.buyerAuthenticated)return;
 const scroll=app.querySelector('#page-scroll,#l1-scroll');
 if(scroll)state.context.scrollTop=scroll.scrollTop;
 searchTransition.cancel();
 if(!authenticated)leaveCarGPT(null,()=>{},{instant:true});
 setBuyerAuthenticated(authenticated);
 state.loginSkipped=!authenticated;
 if(authenticated&&app.parentElement?.querySelector('[data-testid=location-dialog],.location-picker-host')){refreshSignedInAccountButtons();saveSession();return;}
 if(isLoginRoute(state.route)){clearLoginOverlay();displayedRoute=null;}
 render();
}
function requireLogin(intent){
 if(state.buyerAuthenticated)return false;
 const active=document.activeElement;
 if(active?.dataset?.action)intent.returnFocus=`[data-action="${CSS.escape(active.dataset.action)}"]${active.dataset.value?`[data-value="${CSS.escape(active.dataset.value)}"]`:''}`;
 go('profile-login',{loginOrigin:state.route,authIntent:intent});return true;
}
function requireServiceLogin(action,value){return !state.onboarding&&requireLogin({kind:'action',action,value});}
function resumeAuth(intent){
 if(!intent)return;
 /* Details and the swipe CDP paint save state at render time; repaint like the direct save-detail action. */if(intent.kind==='save-car'){const saved=requestCarSave(intent.id,intent.wished);if(saved&&state.route==='car-detail'){const pos=$('#page-scroll')?.scrollTop;render();if(pos)$('#page-scroll').scrollTop=pos;}return saved;}
 if(intent.kind==='booking-action'){if(intent.bookingId===state.retail.booking?.id)return booking.handle(intent.action,intent.value);return;}
 if(intent.kind==='booking-preview')return booking.preview(intent.bookingKind,intent.car);
 if(intent.kind==='booking')return booking.start(intent.bookingKind,intent.car,intent.editing);
 if(intent.kind==='reservation'){if(intent.id)state.context.id=intent.id;return openCDPPanel('reservation');}
 if(intent.kind==='sell-lookup')return lookup('sell');
 if(intent.kind==='challan-lookup')return lookup('challan',intent.fromHome);
 if(intent.kind==='l1-task')return l1Task(intent.label);
 if(intent.kind==='action')return app.querySelector(`[data-action="${CSS.escape(intent.action)}"]${intent.value?`[data-value="${CSS.escape(intent.value)}"]`:''}`)?.click();
 if(intent.kind==='navigate')return go(intent.route,intent.context,intent.replace);
}
let garageTransition;
function go(route,context={},replace=false){
 saveContextualPosition();
 if(garageTransition?.navigate(route,()=>go(route,context,replace)))return;
 locationPicker.clear();
 if(route==='search'&&!['search','ai-search'].includes(state.route)&&searchTransition.open(()=>go(route,context,replace)))return;
 searchTransition.cancel();
 if(isLoginRoute(route)&&!isLoginRoute(state.route)){const scroll=app.querySelector('#page-scroll,#l1-scroll'),parent=!displayedRoute?state.history.at(-1):null,active=document.activeElement,focusSelector=active?.dataset?.action?`[data-action="${CSS.escape(active.dataset.action)}"]${active.dataset.value?`[data-value="${CSS.escape(active.dataset.value)}"]`:''}`:null;context={...context,loginBackdrop:parent?{...parent,onboarding:false}:{url:displayedURL,focusSelector,historyLength:state.history.length,route:state.route,homeTab:state.homeTab,onboarding:state.onboarding,context:{...state.context,...(scroll?{scrollTop:scroll.scrollTop}:{})}}};}
 if(!state.buyerAuthenticated&&route==='booking'&&context.bookingKind!=='inspection'){const next={...context,...(route==='home'?{tab:context.tab||state.homeTab}:{})};if(requireLogin({kind:'navigate',route,context:next,replace}))return;}
if(ACTIVITY_SURFACES.includes(state.route)){const focused=document.activeElement;if(app.contains(focused)&&focused.dataset?.action)state.context.surfaceReturnFocus=`[data-action="${CSS.escape(focused.dataset.action)}"]${focused.dataset.value?`[data-value="${CSS.escape(focused.dataset.value)}"]`:''}`;}if(route==='activity-detail')context={activityOrigin:state.route,...context};if(state.buyerAuthenticated)captureJourneyActivity(state);currentActivities();similar?.beforeNavigate(route,context);if(['home','garage'].includes(route)&&!state.locationStepComplete&&!context.reviewEntry)return onboarding.enter({destination:route,profile:state.profile});if(['home','garage'].includes(route)){state.onboardingComplete=true;state.onboarding=false;}const leavingScroll=app.querySelector('#page-scroll,#l1-scroll');if(leavingScroll)state.context.scrollTop=leavingScroll.scrollTop;clearTimeout(busyTimer);if(['activity','account-activity'].includes(state.route))activityViewState().scrollTop=state.context.scrollTop||0;if(!replace)state.history.push({route:state.route,homeTab:state.homeTab,context:{...state.context}});state.route=route;if(route==='home'&&context.tab)state.homeTab=context.tab;if(route==='l1'&&context.page)state.homeTab=context.page;state.context=['activity','account-activity'].includes(route)?{scrollTop:(state.activityViews?.[route==='activity'?'global':'profile']?.scrollTop)||0,...context}:context;state.error='';render();}
function openL1Page(page,replace=false,context={}){
 if(!isL1Page(page))return;
 if(page==='all')return openAllHome(replace);
 state.onboarding=false;
 const url=new URL(location.href);url.searchParams.set('view',page==='all'?'l1-all':page);history.replaceState(null,'',url);
 go('l1',{page,...context},replace);
}
function l1Task(label){
 const page=state.context.page||state.homeTab;
 if(page==='buy'){
  if(label==='Get started')return currentHomeContext('buy')?onboarding.start(true,state.context.searchProfile||state.profile):startBuy();
  const bands=/^Budget cars/.test(label)?[0,7]:/^Mid range cars/.test(label)?[7,15]:/^Premium cars/.test(label)?[15,50]:null;
  const body=['SUV','Hatchback','Sedan'].includes(label)?label:null;
  if(bands||body||label==='Automatic cars')return go('listings',{legacyComposition:true,searchProfile:{...initialProfile(),city:state.profile.city,intent:'buy',...(bands?{budget:`search:${bands[0]}:${bands[1]}`}:{body:body||'Any',transmission:label==='Automatic cars'?'Automatic':'Any'})}});
 }
 const input=app.querySelector('.l1-registration');
 if(/get instant car price/i.test(label)){
  state.vehicle.registration=normalizeRegistration(input?.value||'');
  if(!validRegistration(state.vehicle.registration)){input?.setAttribute('aria-invalid','true');input?.focus();return toast('Enter a vehicle number, for example DL 01 AB 1234.');}
  return lookup('sell');
 }
 if(/get challan details/i.test(label)){
  state.vehicle.registration=normalizeRegistration(input?.value||'');
  if(!validRegistration(state.vehicle.registration)){input?.setAttribute('aria-invalid','true');input?.focus();return toast('Enter a vehicle number, for example DL 01 AB 1234.');}
  return lookup('challan');
 }
 if(/view plans/i.test(label))return openService('Car insurance',{serviceRegistration:normalizeRegistration(input?.value||'')});
 if(/brand|suzuki|hyundai|mahindra|honda|tata|toyota|ford/i.test(label)&&page==='sell')return startManualSell();
 if(label==='Apply now'){if(!state.onboarding&&requireLogin({kind:'l1-task',label}))return;return openService('Loan against car');}
 if(label==='Apply for loan'){if(!state.onboarding&&requireLogin({kind:'l1-task',label}))return;return openService('Personal loan');}
 if(label==='View all'&&page==='challan')return toast('The source FAQ content is shown below.');
 if(/car.*loan|used.*loan/i.test(label))return openService('Used-car loan');
 if(/loan against/i.test(label))return openService('Loan against car');
 if(/personal loan/i.test(label))return openService('Personal loan');
 if(/gold/i.test(label))return openService('Gold loan');
 if(/credit/i.test(label))return openService('Check credit score');
 if(/emi/i.test(label))return openService('Pay your EMI');
 if(/bike.*insurance/i.test(label))return openService('Bike insurance');
 if(/health/i.test(label))return openService('Health insurance');
 if(/life.*insurance/i.test(label))return openService('Life insurance');
 if(/insurance|renew|cover/i.test(label))return openService('Car insurance');
 if(/history/i.test(label))return openService('Vehicle history');
 if(/odometer/i.test(label))return openService('Odometer records');
 if(/rto/i.test(label))return openService('RTO records');
 if(/new car check|pdi/i.test(label))return openService('New-car PDI');
 if(/inspection|used car check/i.test(label))return openService('Used-car inspection');
 if(/challan/i.test(label))return openServiceForm('challan-entry');
 if(/sell|valuation|price for your car/i.test(label))return openServiceForm('sell-entry');
 if(/scrap/i.test(label))return openService('Scrap my car');
 if(/new bike/i.test(label))return openService('New bikes');
 if(/new car/i.test(label))return openService('New cars');
 if(/car|lakh|suv|hatchback|sedan|browse|explore|view all/i.test(label))return go('listings');
 go('handoff',{title:label,copy:'This is a local service preview. No request, application or payment is submitted.',icon:state.context.page==='loans'?4:5});
}
function updateL1Links(){
 const active=state.route==='l1'?state.context.page:state.route==='home'?state.homeTab:null;
 document.querySelectorAll('[data-action="l1-page"]').forEach(link=>{if(link.dataset.value===active)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
}
function openFlowEntry(flow,locationOrder){
 if(!['onboarding','home','clp','cdp'].includes(flow))return;
 const url=new URL(location.href);url.searchParams.set('view',flow);
 if(flow==='onboarding'){if(locationOrder==='before'||locationOrder==='after')url.searchParams.set('location',locationOrder==='before'?'first':'last');else url.searchParams.delete('location');}
 history.replaceState(null,'',url);
 state.onboarding=flow==='onboarding';
 if(flow==='onboarding'){
  if(locationOrder==='before'||locationOrder==='after'){
   onboardingLocationOrder=locationOrder;
   localStorage.setItem(LOCATION_ORDER_KEY,locationOrder);
   locationPreference.forget();
   state.locationStepComplete=false;state.locationGranted=false;state.locationChoice='';state.guestLocation=false;
  }else locationPreference.resetPermission();
  state.editing=false;state.onboardingTask='';return go('splash',{onboardingPreview:true},true);
 }
 if(flow==='home')return go('home',{reviewEntry:true});
 state.homeTab='buy';
 if(flow==='clp')return go('listings',{legacyComposition:true});
 const id=state.context.id||defaultInventoryCar()?.id;
 if(id)retail.visit(id);go('car-detail',{id,legacyComposition:true});
}
/** During onboarding the registration number has the first page under it, and Back leads there. */
function isSellLanding(){return (state.route==='sell-entry'&&!(state.onboarding&&state.history.length))||(state.route==='home'&&state.homeTab==='sell')||(state.route==='l1'&&state.context.page==='sell');}
function openAllHome(replace=false){
 const url=new URL(location.href);url.searchParams.set('view','home');history.replaceState(null,'',url);
 return go('home',{tab:'all',reviewEntry:true},replace);
}
function leaveSellLanding(){state.history=[];return openAllHome(true);}
function back(options={}){saveContextualPosition();if(buyLoan.close())return;garageTransition?.cancel();if(locationPicker.handleBack({exitOnboarding:true}))return;if(searchTransition.back(()=>back(options),state.route==='search'))return;if(loginOverlay&&!options.authSuccess)return dismissLogin();if(photoPreview){photoPreview.close();return;}if(isSellLanding())return leaveSellLanding();if(state.route==='sell-valuation'&&state.vehicle.manualDetails){state.profile.intent='sell';state.onboardingComplete=true;state.history=[];return openL1Page('sell',true);}if(state.route==='listings'&&state.profile.preferenceListing&&!state.context.searchProfile&&!state.context.searchFilters&&!state.context.searchMeta&&!state.context.homePriceEntry)preferenceHomeHistory();const galleryFocus=state.route==='cdp-gallery'?(state.context.galleryOpener||state.context.galleryCategory):null;if(state.buyerAuthenticated)captureJourneyActivity(state);if(!options.browser&&history.state?.tourEntry&&(state.route==='video-tour'||(state.route==='car-detail'&&state.context.videoTourReturn))){disposeVideoTour?.();disposeVideoTour=null;captureTourHistory(true);history.back();return;}const tourFocus=state.route==='video-tour'?state.context.videoTourTrigger:null,tourFocusCarId=state.context.videoTourTriggerCarId;const sellerFocus=state.route==='car-detail'?state.context.sellerSlider?.openerId:null;clearTimeout(busyTimer);const prev=state.history.pop();if(state.route==='preferences'&&state.editingPersonalizedBuy)state.editingPersonalizedBuy=false;if(prev){similar.returned(prev,options.browser);const fromSearch=['search','ai-search'].includes(state.route);state.route=prev.route;state.homeTab=prev.homeTab||state.homeTab;state.context=prev.context;state.error='';render();if(prev.context?.surfaceReturnFocus)app.querySelector(prev.context.surfaceReturnFocus)?.focus({preventScroll:true});if(prev.context?.returnActivityFocus)app.querySelector(`[data-action="activity-open"][data-value="${CSS.escape(prev.context.returnActivityFocus)}"]`)?.focus({preventScroll:true});if(prev.context?.contextualFocus)app.querySelector(`[data-action="contextual-resume"][data-value="${CSS.escape(prev.context.contextualFocus)}"]`)?.focus({preventScroll:true});if(tourFocus)focusTourTrigger(tourFocus,tourFocusCarId);if(fromSearch)app.querySelector('.home-search,.header-search,.clp-search')?.focus({preventScroll:true});if(galleryFocus)app.querySelector(`[data-action="cdp-gallery-open"][data-value="${CSS.escape(galleryFocus)}"]`)?.focus({preventScroll:true});if(sellerFocus)app.querySelector(`car-card[data-inventory-id="${CSS.escape(sellerFocus)}"]`)?.shadowRoot?.querySelector('[data-action="seller-details"]')?.focus({preventScroll:true});}else if(state.route==='account-activity')go('account',{},true);else if(state.onboarding){if(state.route!=='intent')go('intent',{},true);}else go('home',{},true);}
function toast(text){$('.toast')?.remove();const n=document.createElement('div');n.className='toast';n.role='status';n.textContent=text;app.append(n);clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.remove(),2800);}
function fail(message){state.error=message;const n=app.querySelector('.onboard-login-sheet [role=alert]')||$('#form-error');if(n)n.textContent=message;$('#announcement').textContent=message;}
function loading(title,next){go('loading',{title},false);busyTimer=setTimeout(()=>go(next,{},true),650);}
function updateInspector(){studioConsole?.refresh();const p=state.profile;$('#profile-summary').innerHTML=`<h2 class="profile-summary-title">${e(({buy:'A home for your next drive',sell:'Your car’s next chapter',challan:'Your vehicle task comes first',ownership:'A little care goes a long way',loans:'Your loan task comes first',checks:'Your car check comes first',insurance:'Your cover, your way',all:'Explore your car life'})[p.intent]||'Your personal homepage')}</h2>${[['Intent',({buy:'Buy a car',sell:'Sell my car',challan:'Check challans',ownership:'Vehicle ownership',loans:'Get loans',checks:'Car checks',insurance:'Insurance',all:'Explore'})[p.intent]],[isIntentHomepage()?'Priority tray':'Homepage tab',isIntentHomepage()?({buy:'Buy Used Car',sell:'Sell',loans:'Loans',checks:'Car Check',other:'Other Services'})[homepageProductOrder(state.homepageIntent?.intent??p.intent,state.homepageIntent?.task??state.onboardingTask)[0]]:navItems.find(([id])=>id===state.homeTab)?.[1]||'All'],['Setup',state.onboarding?'In progress':'Complete'],['Budget',budgetLabel(p.budget)],['Body',p.body==='Any'?'Open to all':bodyLabel(p.body)],['Make',p.make==='Any'?'Open to every make':makeLabel(p.make)],['Preferences',[p.transmission,p.fuel].map(x=>Array.isArray(x)?x.join(' or '):x).filter(x=>x&&x!=='Any').join(' · ')||'Open'],['Kilometres',preferenceKmLabel(p.km)||'Any distance'],['City',p.city||'Not set']].map(([k,v])=>`<div class="profile-item"${k==='Kilometres'?' data-profile-field="km"':''}><span>${e(k)}</span><strong>${e(v)}</strong></div>`).join('')}`;}
const similar=createSimilarCars({state,getContext:()=>retail.similarContext(),openCar:(id,sourceId)=>{retail.visit(id);go('car-detail',{id,similarSourceId:sourceId});},save:requestCarSave,announce:text=>{$('#announcement').textContent=text;},onBrowserReturn:entryId=>{const index=state.history.findLastIndex(item=>item.context?.similarEntryId===entryId);if(index<0)return;state.history.splice(index+1);back({browser:true});}});
const retail=createRoadmap({renderCoreMarkup,state,go,render,action,choice,field,select,footer,focusView,e,carCard,completeOnboarding,fail,toast,conversation:continueSearchConversation,similar,financeWidget:buyLoan.slot,showLoanBanner:()=>Boolean(buyLoan.offer()?.preApproved),useBuyPreferenceQuestions:()=>usesNewBuyPreferences(),searchPreferences:searchRankingPreferences,keepCompletedPreferences:()=>personalizedBuy(),updateBuyListingStyle:family=>buyHome.setCardFamily(family),
 onVisit:id=>{const item=contextualListing(id);if(item)rememberBuyContext(state,'viewedCar',item);},
 onFilters:answers=>{
  rememberBuyContext(state,'filterDraft',null);
  if(!answers){rememberBuyContext(state,'filters',null);return;}
  const snapshot={...answers,label:contextualFilterLabel(answers.profile,answers.extra),clp:{...state.retail.clp},emiActive:state.retail.emiActive};
  rememberBuyContext(state,'filters',snapshot);
  if(answers.meta?.query)rememberBuyContext(state,'updateSearch',{...snapshot,query:answers.meta.query,profile:{...answers.profile,clpFilters:answers.extra}});
 },
 onFilterDraft:value=>{
  rememberBuyContext(state,'filterDraft',value?{...value,label:contextualFilterLabel(value.profile,value.extra)}:null);
  saveSession();
 }
});
retail.restore();
const booking=createBooking({state,go,render,action,focusView,footer,select,field,icon,CARS:ALL_DEMO_CARS,CITIES,persist:()=>retail.persist(),priceFor:c=>c.price*100000-(offerFor(c,state.retail.offer)?.discount||0),notice:toast,requireAuth:requireLogin,imageFor:carImage});
const sellDetails=createSellDetails({state,go,render,renderCoreMarkup,bookInspection:continueSell,cars:ALL_DEMO_CARS,imageFor:carImage});
const onboarding=createOnboarding({state,go,locationPreference,requestLocation:requestOnboardingLocation,onLoginDone:finishOnboardingLogin,completeOnboarding,persist:()=>retail.persist(),matches:profile=>matches(profile,ALL_DEMO_CARS),choices:profile=>inventoryStatus==='ready'?onboardingStock(ALL_DEMO_CARS,profile):null,eligibility:onboardingLoanEligibility,onExplore:openPreferenceListing,setAuthenticated:setBuyerAuthenticated,announce:text=>{$('#announcement').textContent=text;},locationOrder:()=>onboardingLocationOrder,loanOffer:buyLoan.offer});
const buyDiscoveryOptions={state,cars:ALL_DEMO_CARS,budgets:BUDGETS,imageFor:carImage,budgetLabel,matchCount:p=>matches(p,ALL_DEMO_CARS).length,render,renderCoreMarkup,persist:saveSession,go,openCar:id=>{retail.visit(id);go('car-detail',{id});},openPreferences:()=>{state.editingPersonalizedBuy=true;onboarding.start(true,state.profile);},renderCar:car=>carCard(car,false,'india-mobile'),showBuyListings:previousScroll=>buyHome.showListings(previousScroll),holdBottomNav:()=>serviceTop.bar()?.hold(120),onboardSnapshot:()=>onboarding.snapshot()};
const personalizedDiscovery=createBuyDiscovery(buyDiscoveryOptions),mainDiscovery=createMainBuyDiscovery(buyDiscoveryOptions);
const homepageVersionParam=new URLSearchParams(location.search).get('homeVersion');
// A fresh demo asks for a version; explicit URLs and the current-tab choice reopen directly.
let homepageVersion=normalizeHomepageVersion(homepageVersionParam||readHomepageVersionSession());
const homepagePicker=$('#homepage-version-gate');
let homepagePickerOpen=false;
updateHomepageVersionLabel(homepageVersion);
if(homepageVersionParam)rememberHomepageVersion(homepageVersion);
function showHomepageVersionPicker({initial=false}={}){
 const url=new URL(location.href),hasSelection=Boolean(url.searchParams.get('homeVersion')||readHomepageVersionSession());
 if(!initial&&!url.searchParams.has('chooseHomepageVersion')){
  url.searchParams.set('chooseHomepageVersion','1');
  history.pushState({...history.state,homepageVersionPicker:true},'',url);
 }else if(initial&&!url.searchParams.has('chooseHomepageVersion')&&!history.state?.homepageVersionGate){
  history.replaceState({...history.state,homepageVersionGate:true},'',url);
 }
 renderHomepageVersionPicker(homepagePicker,{selected:hasSelection?homepageVersion:null,showBack:hasSelection});
 document.documentElement.dataset.homepageVersionGate='open';
 homepagePickerOpen=true;
 document.querySelector('.studio').inert=true;
 if(state.route==='splash'){disposeSplash?.();disposeSplash=null;}
}
function hideHomepageVersionPicker(){
 homepagePicker.hidden=true;
 homepagePickerOpen=false;
 delete document.documentElement.dataset.homepageVersionGate;
 document.querySelector('.studio').inert=false;
}
function continueHomepageVersionPicker(){
 const selected=homepagePicker.querySelector('[name="homepage-version-choice"]:checked')?.value;
 if(!selected)return;
 homepageVersion=normalizeHomepageVersion(selected);
 rememberHomepageVersion(homepageVersion);
 const url=new URL(location.href);url.searchParams.delete('chooseHomepageVersion');url.searchParams.set('homeVersion',homepageVersion);
 history.pushState({...history.state,homepageVersionChosen:true},'',url);
 hideHomepageVersionPicker();
 if(state.onboarding&&state.route!=='splash')return startExperience();
 if(state.route==='l1'){state.onboarding=false;go('home',{reviewEntry:true});}else render();
 saveSession();
}
homepagePicker.addEventListener('change',event=>{
 if(event.target.name==='homepage-version-choice')homepagePicker.querySelector('[data-action="homepage-version-continue"]').disabled=false;
});
homepagePicker.addEventListener('submit',event=>{event.preventDefault();continueHomepageVersionPicker();});
const isIntentHomepage=()=>homepageVersion==='intent';
// The cars come first, as in the iOS prototype. The console can still show the personalised Buy home before it.
const BUY_HOME_VERSION_KEY='cars24-buy-home-version-v2';
let buyHomeVersion=localStorage.getItem(BUY_HOME_VERSION_KEY)==='personalized'?'personalized':'cars';

const BUY_PREFERENCES_VARIANT_KEY='cars24-buy-preferences-variant';
const buyPreferenceVariants=new Map([
 ['pages',{name:'Onboarding pages',view:renderBuyPreferencesStart}],
 ['inline',{name:'On the Buy screen',view:()=>'<div data-buy-preferences-inline></div>'}],
 ['stacked-cards',{name:'Stacked cards',view:personalizedDiscovery.carsFirstPreferences}],
 ['inline-quiz',{name:'Inline quiz',view:()=>personalizedDiscovery.carsFirstPreferences({inline:true})}],
]);
const savedBuyPreferenceVariant=localStorage.getItem(BUY_PREFERENCES_VARIANT_KEY);
let buyPreferenceVariant=buyPreferenceVariants.has(savedBuyPreferenceVariant)?savedBuyPreferenceVariant:'pages';
const BUY_PREFERENCES_STYLE_KEY='cars24-buy-preference-matching';
let flexibleBuyPreferences=localStorage.getItem(BUY_PREFERENCES_STYLE_KEY)==='flexible';
let buyPreferencesPage;
const buyChoices=(picks,answer={})=>inventoryStatus==='ready'?onboardingStock(ALL_DEMO_CARS,buyPreferenceProfile(state.profile,picks,false,answer.loanBudget)):null;
const buyOfferCount=(picks,answer)=>inventoryStatus==='ready'?buyPreferenceMatches(ALL_DEMO_CARS,{profile:buyPreferenceProfile(state.profile,picks,flexibleBuyPreferences,answer.loanBudget)}).length:0;
function openBuyHomePreferences(opener){
 if(buyPreferencesPage)return;
 const source=state.context;
 buyPreferencesPage=mountBuyPreferencesPage(app,{
  opener,get offerAmount(){return buyLoan.offer()?.amount;},eligibility:onboardingLoanEligibility,
  countFor:buyOfferCount,stockFor:buyChoices,flexible:()=>flexibleBuyPreferences,
  onApply(picks,answer){
   if(state.context!==source)return;
   const profile=buyPreferenceProfile(state.profile,picks,flexibleBuyPreferences,answer.loanBudget);
   source.surfaceReturnFocus='[data-action="buy-home-preferences-start"] button, button[data-action="buy-home-preferences-start"]';
   buyPreferencesPage.close();
   go('listings',{preferenceEntry:true,buyPreferencesListing:true,searchProfile:profile,buyListingFilterState:{seller:'all',sort:'recommended',layout:'list'}});
  },
  onClose(){buyPreferencesPage=null;},
 });
}
function buyInlinePicks(){
 const profile=retail.buyHome.read().profile;
 const picks=emptyPicks();
 for(const key of PREFERENCE_STEPS){
  const value=profile[key];
  if(!value||value==='any'||value==='Any')continue;
  picks[key]=Array.isArray(picks[key])?[value].flat():String(value);
  if(key==='budget')picks.budgetBand=String(value);
 }
 return picks;
}
function setupBuyInlinePreferences(){
 const host=app.querySelector('[data-buy-preferences-inline]');
 if(!host)return;
 mountInlineBuyPreferences(host,{
  steps:state.context.buyInlineSteps||firstPreferenceStep(),
  picks:{...buyInlinePicks(),...state.context.buyInlinePending},stockFor:buyChoices,flexible:flexibleBuyPreferences,
  emiFor:key=>({'under-5':8000,'5-8':12000,'8-12':8000,'over-12':12000})[key],
  onChange(steps,pending){state.context.buyInlineSteps=steps;state.context.buyInlinePending=pending;},
  onAnswer(key,picks){
   const current=retail.buyHome.read();
   const next=buyPreferenceAnswers(current,key,picks[key],flexibleBuyPreferences);
   if(JSON.stringify(current)!==JSON.stringify(next)){
    retail.buyHome.write(next);buyHome.refreshFeed();
   }
   return buyInlinePicks();
  },
  onDone(){
   state.context.buyInlineSteps=null;state.context.buyInlinePending=null;state.context.buyInlineDone=true;
   const scroll=app.querySelector('#l1-scroll');
   state.context.scrollTop=scroll?.scrollTop||0;render();
   buyHome.showListings(state.context.scrollTop);
  },
 });
}
document.addEventListener('change',event=>{
 if(event.target.name!=='buy-preference-matching')return;
 flexibleBuyPreferences=event.target.value==='flexible';
 localStorage.setItem(BUY_PREFERENCES_STYLE_KEY,event.target.value);
 if(buyPreferencesPage){buyPreferencesPage.refresh();return;}
 if(!isBuyListingPage())return;
 const current=retail.buyHome.read();
 retail.buyHome.write({...current,profile:{...current.profile,preferenceMatch:flexibleBuyPreferences?'any':undefined}});
 state.context.scrollTop=app.querySelector('#l1-scroll')?.scrollTop||0;
 render();
});
/** The logo, the city, the search, the tabs and the banner above every service page. */
const serviceTop=createServiceTop(()=>({profile:state.profile,isSignedIn:state.buyerAuthenticated,open:(state.route==='l1'?state.context.page:state.homeTab)||'all',tabAction:state.route==='l1'?'l1-page':'nav'}));
const usesNewBuyPreferences=()=>buyHomeVersion==='cars'&&['pages','inline'].includes(buyPreferenceVariant);
const buyHome=createBuyHome({...retail.buyHome,clear(){
 retail.buyHome.clear();
 if(buyPreferenceVariant==='inline'){
  state.context.scrollTop=app.querySelector('#l1-scroll')?.scrollTop||0;
  queueMicrotask(render);
 }
},mountFinance:buyLoan.mount,isLoanApproved:car=>car.price<=approvedBuyLoanAmount()&&car.emiMonthlyRupees>0,bars:serviceTop.bars,city:()=>state.profile.city&&state.profile.city!=='Any'?state.profile.city:'Gurugram',isSaved:id=>visibleSaved().has(id),save:requestCarSave,openCar:id=>{retail.visit(id);go('car-detail',{id});},openQuestions:()=>buyDiscoveryOptions.openPreferences(),announce:text=>{$('#announcement').textContent=text;}});
const currentInventory=()=>ALL_DEMO_CARS;
const selectedDiscovery=()=>buyHomeVersion==='main'?mainDiscovery:personalizedDiscovery;
const noSavedBuyPreferences=()=>!(state.profile.preferenceAnswers||[]).some(key=>['budget','body','fuel','km','transmission','make'].includes(key))&&!personalizedDiscovery.setupComplete();
const discovery={view:surface=>buyHomeVersion==='main'?`<div class="buy-main-version">${mainDiscovery.view(surface)}</div>`:personalizedDiscovery.view(surface,true,{firstTime:noSavedBuyPreferences(),valueProp:buyValueProps('Why buy from Cars24')}),handle:(...args)=>selectedDiscovery().handle(...args),input:(...args)=>selectedDiscovery().input(...args),afterRender:(...args)=>selectedDiscovery().afterRender(...args),snapshot:()=>selectedDiscovery().snapshot(),reset:()=>{personalizedDiscovery.reset();mainDiscovery.reset();}};
const personalizedBuy=()=>buyHomeVersion==='personalized'&&personalizedDiscovery.setupComplete();
function buyValueProps(title='Reasons to choose Cars24'){const a='./assets/buy-discovery/value-props/',wave='./assets/clp/inline-8727/';const layer=(cls,name)=>`<img class="${cls}" src="${a+name}.svg" alt="">`;return `<section class="clp-inline-widget clp-value-props" aria-label="${e(title)}"><img class="clp-inline-border" src="${wave}wave-top.svg" alt=""><div class="clp-inline-body"><h2>${e(title)}</h2><div class="clp-value-prop"><span class="clp-value-art">${layer('v-return','2798e')}</span><div><h3>Only 30-day car return in India</h3><p>Buy it. Drive it. Return it if it’s not right for you</p></div></div><div class="clp-value-prop"><span class="clp-value-art">${layer('v-warranty','b76c7')}</span><div><h3>Lifetime warranty</h3><p>Engine, gearbox and drivetrain covered for life</p></div></div><div class="clp-value-prop"><span class="clp-value-art">${[['v-a','b41a4'],['v-b','ca264'],['v-c','a8cd3'],['v-d','3fe51'],['v-e','62571'],['v-f','457fd'],['v-g','007e4'],['v-h','53cc3']].map(([cls,name])=>layer(cls,name)).join('')}</span><div><h3>Best price guaranteed</h3><p>Always the lowest price on the model you want</p></div></div></div><img class="clp-inline-border" src="${wave}wave-bottom.svg" alt=""></section>`;}
const buyListing=()=>retail.buyListing(buyListingWidgets({figma:buyHomeVersion==='main'}),buyHomeVersion==='personalized'?(noSavedBuyPreferences()?{personalized:false,noSparkle:true,firstTime:true}:{personalized:true,valueProp:buyValueProps()}):{mainVersion:true});
document.addEventListener('change',event=>{if(event.target.name!=='buy-home-version')return;buyHomeVersion=event.target.value==='personalized'?'personalized':'cars';localStorage.setItem(BUY_HOME_VERSION_KEY,buyHomeVersion);state.context.scrollTop=0;render();});
// The location comes before the questions, as in the iOS prototype. The console can still put it last.
const LOCATION_ORDER_KEY='cars24-onboarding-location-order-v2';
let onboardingLocationOrder=localStorage.getItem(LOCATION_ORDER_KEY)==='after'?'after':'before';


garageTransition=createGarageTransition(app,()=>({route:state.route,variant:homepageVersion,authenticated:state.buyerAuthenticated}));
const sourceFlow=createSourceFlow({homepageVersion:()=>homepageVersion,state,CARS:ALL_DEMO_CARS,BUDGETS,CITIES,MAKE_NAMES,go:(route,context={},replace=false)=>go(route,{...context,sourceFlow:true},replace),back,render,carCard,booking,retail,toast,select,openCarGPT,openLocation:openSharedLocation,saveCar:requestCarSave,e,renderCoreMarkup,contextual:journeyContext,discovery:surface=>discovery.view(surface)});
let sourceFlowRendered=false;
let disposeContextualCards;

function searchSnapshotProfile(filters){
 return {...initialProfile(),intent:'buy',city:filters.city||state.profile.city,budget:filters.min===0&&filters.max===50?'any':`search:${filters.min}:${filters.max}`,
  body:filters.body,make:filters.make,model:filters.model,fuel:filters.fuel,transmission:filters.transmission,seats:'Any',
  clpFilters:filters.year?{year:{min:filters.year,max:filters.year}}:{}};
}
function rememberSearchResults(result,profile,meta){
 if(!Number.isInteger(result.exactCount))return;
 const {engineRequest,pendingChips,...savedMeta}=meta;
 rememberBuyContext(state,'search',{query:result.query,exactCount:result.exactCount,profile,meta:savedMeta,
  clp:{seller:'all',sort:'recommended',layout:'list'},scrollTop:0});
}
function showSearchResults(result){
 if(result.engine){
  if(state.loanApproval)state.loanApproval.active=false;
  const searchProfile={...initialProfile(),intent:'buy',city:result.filters.city,clpFilters:{}};
  state.onboarding=false;
  state.retail.clp={seller:'all',sort:'recommended',layout:'list'};
  state.retail.filtersOpen=false;state.retail.emiActive=false;
  const searchMeta={query:result.query,engineQuery:result.engineQuery||result.query,selectedModel:result.selectedModel,engineRequest:result.engineRequest,ai:true,engine:result.engine,removedChips:[],city:searchProfile.city};
  rememberSearchResults(result,searchProfile,searchMeta);
  go('listings',{searchProfile,searchMeta,legacyComposition:true},result.replace);
  if(result.inputMode==='voice')void searchAcknowledgement.announce({kind:'cars',filters:result.filters});
  return;
 }
 if(state.loanApproval)state.loanApproval.active=false;const filters=result.filters,searchProfile={...state.profile,intent:'buy',budget:filters.min===0&&filters.max===50?'any':`search:${filters.min}:${filters.max}`,body:filters.body,make:filters.make,model:filters.model,fuel:filters.fuel,transmission:filters.transmission,city:filters.city,seats:'Any',clpFilters:filters.year?{year:{min:filters.year,max:filters.year}}:{}};
 state.homeTab='buy';state.onboarding=false;state.retail.clp={seller:'all',sort:'recommended',layout:'list'};state.retail.filtersOpen=false;state.retail.emiActive=false;
 const searchMeta={query:result.query,ai:result.ai,need:result.need,answer:`Sample listings in ${filters.city} matching “${result.query}”. Use filters to refine the results.`,filters:{...filters}};
 rememberSearchResults(result,searchProfile,searchMeta);
 go('listings',{searchProfile,searchMeta,legacyComposition:true});
 if(result.inputMode==='voice')void searchAcknowledgement.announce({kind:'cars',filters});
}
function currentSearchRequest(){
 if(state.route==='listings')return state.context.searchMeta?.engineRequest;
 if(state.route==='search'||state.route==='ai-search')return activeSearchServiceRequest();
}
function applySearchRefinement(engine,request){
 const meta=state.context.searchMeta;
 if(state.route==='listings'&&meta?.engineRequest===request&&!state.context.clpFiltersEdited&&!meta.pendingChips?.length&&!meta.removedChips?.length&&!meta.cityOverride){
  state.context.searchMeta={...meta,engine};
  state.context.scrollTop=$('#page-scroll')?.scrollTop||0;
  render();
  return true;
 }else if(state.route==='cargpt'&&state.context.engineRequest===request&&engine.route.startsWith('results')){
  const query=state.context.searchQuery,engineQuery=state.context.engineQuery;
  if(carGPTSession?.snapshot().messages.filter(message=>message.role==='user').length!==1)return false;
  showSearchResults({query,engineQuery,engineRequest:request,engine,filters:legacySearchFilters(engine.filters,state.profile.city),replace:true});
  return true;
 }
 return false;
}
function continueSearchConversation(result){
 if(result.exactCount===0&&result.filters)rememberSearchResults(result,searchSnapshotProfile(result.filters),{query:result.query,...(result.engine?{engine:result.engine,city:result.filters.city,removedChips:[]}:{filters:result.filters})});
 logSearchAction(result.engineRequest,'car-gpt');
 rememberCarGPTConversation();clearCarGPTSession();carGPTSession=createCarGPTSession({city:result.filters.city||state.profile.city});
 carGPTSession.continueSearch(result);state.onboarding=false;go('cargpt',{searchFallback:true,returnToSearch:true,...(result.engineRequest?{engineRequest:result.engineRequest,engineQuery:result.engineQuery,searchQuery:result.query}:{})});
 if(result.inputMode==='voice')void searchAcknowledgement.announce({kind:result.complex?'conversation':'empty'});
}

/** Complete preferences with the saved picks and reset old listing refinements.
 * Completed exercises return to Buy home; sparse listings offer labelled similar cars. */
function preferenceHomeHistory(){const home=state.history.findLast(entry=>entry.route==='home'&&entry.homeTab==='buy');const {searchProfile,searchMeta,homePriceEntry,...context}=home?.context||{};state.history=[{route:'home',homeTab:'buy',context}];}
function openPreferenceListing({skipEmpty=false,editing=false}={}){const returnToBuy=editing&&state.editingPersonalizedBuy;state.editingPersonalizedBuy=false;state.retail.clp={...(state.retail.clp||{seller:'all',sort:'recommended',layout:'list'}),extra:{},seller:'all'};state.retail.filtersOpen=false;state.retail.emiActive=false;if(state.loanApproval)state.loanApproval.active=false;preferenceHomeHistory();state.homeTab='buy';discovery.reset();if(returnToBuy)return go('home',{tab:'buy',reviewEntry:true},true);if(skipEmpty)return go('home',{tab:'buy'},true);go('listings',{preferenceEntry:true},true);}
const LOAN_FLOW_KEY='cars24-loan-eligibility-flow-v1';
const LOAN_FLOWS=['current','experimental','experimental-v2'];
const DEFAULT_LOAN_FLOW='experimental-v2';
let loanFlow=DEFAULT_LOAN_FLOW;
try{const saved=localStorage.getItem(LOAN_FLOW_KEY);if(LOAN_FLOWS.includes(saved))loanFlow=saved;}catch{}
function syncOnboardingLoanOffer(){
 if(loanFlow==='current')return;
 const mode=state.buyerAuthenticated?'offer':'none';
 if(buyLoan.mode()!==mode)buyLoan.setMode(mode);
}
function syncOnboardingLoanControls(){
 for(const [name,value] of [['loan-eligibility-flow',loanFlow],['buy-loan-demo',buyLoan.mode()]]){
  for(const control of document.querySelectorAll('[name="'+name+'"]'))control.value=value;
 }
 studioConsole?.refresh();
}
function onboardingLoanEligibility(){
 if(loanFlow==='current')return undefined;
 return {leavesWithBudget:loanFlow==='experimental-v2',signedIn:state.buyerAuthenticated,name:state.profile.name||'',onChecked(name){
  if(name!==null){
   setBuyerAuthenticated(true);state.loginSkipped=false;
   state.profile={...state.profile,name};state.draft={...state.draft,name};
   refreshSignedInAccountButtons();
  }
  syncOnboardingLoanOffer();syncOnboardingLoanControls();saveSession();
  onboarding.refresh();buyPreferencesPage?.refresh();buyLoan.refresh();
  $('#announcement').textContent='Your loan amount is ready.';
 }};
}
document.addEventListener('change',event=>{
 if(event.target.name!=='loan-eligibility-flow')return;
 loanFlow=LOAN_FLOWS.includes(event.target.value)?event.target.value:DEFAULT_LOAN_FLOW;
 try{localStorage.setItem(LOAN_FLOW_KEY,loanFlow);}catch{}
 if(['intent','preferences'].includes(state.route))syncOnboardingLoanOffer();
 syncOnboardingLoanControls();
 if(state.route==='preferences')onboarding.refresh();
 buyPreferencesPage?.refresh();
});
function approvedBuyLoanAmount(){
 return Math.max(buyLoan.offer()?.amount||0,state.buyerAuthenticated&&state.loanApproval?.cap||0);
}
function openBuyLoanCars(amount,{showOffer=false,separateListing=false}={}){
 const scroll=app.querySelector('#page-scroll,#l1-scroll');
 if(showOffer&&state.route==='listings'){
  state.context.scrollTop=scroll?.scrollTop||0;
  render();
  return;
 }
 const {profile,extra,seller,sort}=retail.buyHome.read();
 const filters=structuredClone(extra);
 const next=structuredClone(profile);
 const context={buyLoanEntry:true,buyListingFilterState:{seller,sort,layout:state.retail.clp?.layout||'list'}};
 if(separateListing){
  delete filters.budget;
  const budget=buyLoanBudget(amount);
  next.budget=budget;
  next.buyLoanBudget=budget;
  context.buyLoanResults=true;
 }
 go('listings',{...context,searchProfile:{...next,intent:'buy',clpFilters:filters}});
}
document.addEventListener('change',event=>{
 if(event.target.name!=='buy-loan-demo')return;
 buyLoan.setMode(event.target.value);
 for(const profile of [state.profile,state.draft]){
  if(profile.buyLoanBudget&&profile.budget===profile.buyLoanBudget){profile.budget='any';profile.buyLoanBudget=null;}
 }
 state.context.scrollTop=app.querySelector('#page-scroll,#l1-scroll')?.scrollTop||0;
 render();
});
function showBuyPreferences(){if(state.loanApproval)state.loanApproval.active=false;onboarding.start();}
function startBuy(){return beginServiceLocation(showBuyPreferences);}
function startManualSell(){
 return state.route.startsWith('sell-')?sellDetails.start():beginServiceLocation(sellDetails.start);
}
function continueSell(){
 const book=()=>{
  if(!state.onboarding&&requireLogin({kind:'booking',bookingKind:'inspection'}))return;
  return booking.start('inspection');
 };
 return state.locationStepComplete||locationPreference.read().locationEstablished?book():beginServiceLocation(book);
}
function openServiceForm(route,context,beforeOpen){
 const family=route.split('-')[0];
 const open=()=>{beforeOpen?.();return go(route,context);};
 return state.route.startsWith(family+'-')||NO_LOCATION_TRIGGER_PAGES.includes(family)?open():beginServiceLocation(open);
}
function openSuggestedService(service,family,{registration}={}){
 const searchRequest=currentSearchRequest();
 if(['booking','retail-orders','saved','l1-all','garage'].includes(service)){
  logSearchAction(searchRequest,'service',service);
  if(service==='booking')return booking.start('test-drive');
  if(service==='l1-all')return openL1Page('all');
  return go(service);
 }
 if(service==='New cars'){logSearchAction(searchRequest,'service',service);state.serviceFamily=family;return openService(service);}
 const route=service==='sell'?'sell-entry':service==='challan'?'challan-entry':'service-entry';
 const submittedRegistration=registration?normalizeRegistration(registration):undefined;
 const context=route==='service-entry'&&registration?{serviceRegistration:submittedRegistration}:undefined;
 return openServiceForm(route,context,()=>{
  logSearchAction(searchRequest,'service',service);
  if(registration)state.vehicle=vehicleForEntry(state.vehicle,submittedRegistration);
  state.serviceFamily=family;
  if(route==='service-entry')state.service=service;
 });
}
document.addEventListener('prototype-start-buy',startBuy);
function completeOnboarding(){state.profile.intent=landingBucket(state.profile.intent);state.homeTab=state.profile.intent==='ownership'?ownershipLandingTab(state.onboardingTask):state.profile.intent;return onboarding.enter({destination:state.homeTab==='ownership'?'garage':'home',profile:state.profile});}
function commitBuy(){state.profile={...state.draft,intent:'buy'};state.homeTab='buy';if(state.onboarding)return completeOnboarding();go('home',{},false);}
function skipIntentOnboarding(){
 if(state.route!=='intent'||!state.onboarding)return;
 state.profile={...state.profile,intent:'all'};
 state.draft={...state.profile};
 state.homepageIntent=null;state.onboardingTask='';state.editing=false;state.history=[];
 return openAllHome(true);
}
function startIntent(intent){
 if(state.context.entryLocationPending){
  if(app.hasAttribute('data-onboarding-location'))return;
  finishIntentLocation();
 }
 return !state.onboarding?beginServiceLocation(()=>continueIntent(intent)):continueIntent(intent);
}
function continueIntent(intent){
 if(state.onboarding){
  state.homepageIntent={intent,task:''};
  state.profile.intent=intent;state.onboardingTask='';
  if(intent==='buy')return showBuyPreferences();
  if(intent==='sell')return go('sell-entry');
  return go('onboarding-task',{family:intent});
 }
 if(['checks','challan','insurance','care'].includes(intent))return showOwnershipFamily(intent);
 if(intent==='buy')return showBuyPreferences();
 state.homeTab=intent;state.profile.intent=intent;
 if(intent==='sell')return go('sell-entry');
 if(intent==='ownership')return go('category',{family:'ownership'});
 return go('directory');
}
function ownershipGroups(){return `<div class="options ownership-groups">${OWNERSHIP_GROUPS.map(([id,label,sub,g])=>choice(label,'ownership-family',id,sub,g)).join('')}</div>`;}
function openOwnershipFamily(family){
 return family==='garage'?beginServiceLocation(()=>showOwnershipFamily(family)):showOwnershipFamily(family);
}
function showOwnershipFamily(family){if(family==='garage'){state.profile.intent='ownership';state.onboardingTask='Manage my car in Garage';state.homeTab='ownership';return completeOnboarding();}state.serviceFamily=family;state.onboardingTask='';state.homeTab='ownership';if(family==='challan'){state.onboardingTask='Check challans';return go('challan-entry');}go('category',{family});}
/** The deck of ownership cards is no service page and keeps this header. The others have `serviceTop`. */
function header(){return `<header class="app-header service-header"><div class="brand-row"><button class="brand-location" data-action="city"><img src="./assets/home-imgLight.svg" alt="Cars24"><span>${e(state.profile.city||'Choose city')}${icon('chevron-down-small-outline')}</span></button>${renderAccountButton({profile:state.profile,authenticated:state.buyerAuthenticated,className:'icon-btn account',glyph:icon('ownership-line')})}</div>${renderSearchBarEntry({className:'header-search',placeholder:SERVICE_SEARCH_PLACEHOLDER,ariaLabel:'Search cars or services'})}${renderServiceTabs({selected:'all',action:'nav'})}</header>`;}
function bottomNav(){
 const selected=['activity','garage','showrooms'].includes(state.route)?state.route:'home';
 // The service pages have Showroom in their bar, as in the app. It stays there wherever the bar leads.
 return renderBottomNav({selected,variant:isIntentHomepage()?'intent':'new'});
}
function bottomDestination(){return `<garage-3d${isIntentHomepage()?' footer-layout="intent"':''} aria-label="My garage — 3D prototype"></garage-3d>`;}
function isBuyListingPage(){return (state.route==='home'||state.route==='l1')&&(state.context.page||state.homeTab)==='buy';}
function carCard(c,recommended=false,family=''){family=family&&!['india-mobile','list'].includes(family)?getCardFamily('contextual'):family||getCardFamily(cardReviewScope(state.route));return `<div class="inventory-card-block"><car-card ${['activity','saved','recently-viewed'].includes(state.route)?'data-full-width':''} data-card-surface="inventory" data-inventory-id="${e(c.id)}" data-family="${e(family)}" data-recommended="${recommended}"></car-card></div>`;}
document.addEventListener('change',event=>{
 const n=event.target;
 if(n.name!=='clp-card-family'||state.route==='listings'||isBuyListingPage())return;
 if(!setCardFamily(cardReviewScope(state.route),n.value))return;
 state.context.scrollTop=app.querySelector('#page-scroll,#l1-scroll')?.scrollTop||0;
 render();
 saveSession();
 n.focus({preventScroll:true});
});
function updateListingWishlistCount(){
 const count=visibleSaved().size;
 for(const button of app.querySelectorAll('[data-listing-wishlist]')){
  const badge=button.querySelector('[data-wishlist-counter]');
  button.toggleAttribute('data-has-saved',count>0);
  button.setAttribute('aria-label',count?`Saved cars, ${count} saved`:'Saved cars');
  badge.hidden=count===0;
  badge.textContent=count>99?'99+':String(count);
 }
}
function requestCarSave(id,wished){
 if(requireLogin({kind:'save-car',id,wished}))return false;
 wished?state.saved.add(id):state.saved.delete(id);
 const savedListing=contextualListing(id);
 if(!wished||savedListing)rememberBuyContext(state,'savedCar',wished?savedListing:{id,remove:true});
 updateListingWishlistCount();
 // Wishlisting the car being viewed is high intent: arm the similar-cars return section.
 if(wished&&state.route==='car-detail'&&state.context.similarTrip?.sourceId===id)state.context.similarTrip.seen=true;
 similar.refreshSaved();wishlistSimilarWidget?.redraw();retail.persist();saveSession();buyHome.carSaved(id,wished);
 for(const card of app.querySelectorAll('car-card[data-inventory-id],car-card[data-c3-car]')){
  if((card.dataset.inventoryId||card.dataset.c3Car)===id)card.wishlisted=wished;
 }
 return true;
}
function hydrateCarCards(){
 let recentDrops=0;
 const inv=currentInventory();
 for(const card of app.querySelectorAll('car-card[data-inventory-id]:not([data-buy-listing])')){
  const car=inv.find(c=>c.id===card.dataset.inventoryId)||ALL_DEMO_CARS.find(c=>c.id===card.dataset.inventoryId);
  if(!car)continue;
  const recent=!!card.closest('.bd-recent')||state.route==='recently-viewed';
  const eligible=car.originalPriceRupees>car.priceRupees||/^price[ -]?drop$/i.test(car.ribbon||'');
  const family=card.dataset.family||undefined;
  const allowPriceDrop=(recent&&eligible&&recentDrops<2)||family==='v3';
  if(recent&&allowPriceDrop)recentDrops++;
  const newlyAdded=card.dataset.newlyAdded==='true';
  card.data={
   ...cardData(car,visibleSaved().has(car.id),!newlyAdded&&card.dataset.recommended==='true',{allowPriceDrop}),
   ...listingCardContext(car,family,state.context.searchProfile?.city||state.profile.city||'Gurugram',{buy:Boolean(state.context.preferenceEntry||state.context.buyLoanEntry)||isBuyListingPage()}),
   ...(newlyAdded?{ribbon:'Newly added'}:{}),
   loanApproved:(state.route==='listings'||isBuyListingPage())&&car.price<=approvedBuyLoanAmount()&&car.emiMonthlyRupees>0,
   emiFirst:card.dataset.emiFirst==='true',family,resultNote:card.dataset.searchResultNote
  };
 }
}

let wishlistSimilarWidget=null,wishlistSimilarKeyHandler=null;
function closeWishlistSimilar(){
 if(wishlistSimilarKeyHandler){document.removeEventListener('keydown',wishlistSimilarKeyHandler);wishlistSimilarKeyHandler=null;}
 wishlistSimilarWidget?.unmount();wishlistSimilarWidget?.host.remove();wishlistSimilarWidget=null;
}
function showWishlistSimilar(sourceId,originCard){
 const previousSourceId=wishlistSimilarWidget?.sourceId;
 closeWishlistSimilar();
 if(previousSourceId===sourceId)return;
 const inv=currentInventory();const source=inv.find(c=>c.id===sourceId)||ALL_DEMO_CARS.find(c=>c.id===sourceId);if(!source)return;
 const cars=rankSimilarCars(source,inv.filter(c=>c.id!==sourceId),6);if(!cars.length)return;
 const anchor=originCard.closest('.inventory-card-block, .clp-card')||originCard.parentElement;
 if(!anchor)return;
 similar.hideActive();
 const host=document.createElement('div');host.className='wishlist-similar-slot similar-cars-slot';host.dataset.sourceId=sourceId;
 anchor.after(host);
 const widget=mountSimilarCarsWidget(host,{source,cars,getSaved:visibleSaved,copy:'Based on the '+(source.model||'car')+' you saved',
  onOpen:id=>{retail.visit(id);go('car-detail',{id});},
  onSave:(id,next)=>requestCarSave(id,next),
  onClose:()=>closeWishlistSimilar()});
 wishlistSimilarWidget={...widget,host,sourceId};
 host.querySelector('h2')?.focus({preventScroll:true});
 anchor.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 wishlistSimilarKeyHandler=ev=>{if(ev.key==='Escape')closeWishlistSimilar();};
 document.addEventListener('keydown',wishlistSimilarKeyHandler);
}
app.addEventListener('loan-details',event=>{
 const card=event.target.closest('car-card[data-inventory-id]');
 const car=card&&ALL_DEMO_CARS.find(one=>one.id===card.dataset.inventoryId);
 if(car)buyLoan.showEmi(car,event.composedPath()[0]);
});
app.addEventListener('wishlist-toggle',event=>{const card=event.target.closest('car-card[data-inventory-id]');if(!card)return;const id=card.dataset.inventoryId;if(!state.buyerAuthenticated){card.wishlisted=false;requestCarSave(id,true);return;}requestCarSave(id,card.wishlisted);const nowWishlisted=card.wishlisted;if(state.route==='activity'||state.route==='saved'&&!card.wishlisted){const index=[...app.querySelectorAll('car-card[data-inventory-id]')].indexOf(card);const scroll=$('#page-scroll')?.scrollTop||0;render();const page=$('#page-scroll');if(page)page.scrollTop=scroll;const remaining=app.querySelectorAll('car-card[data-inventory-id]');const next=[...remaining].find(node=>node.dataset.inventoryId===id)||remaining[Math.min(index,remaining.length-1)];const focus=next?.shadowRoot?.querySelector('[data-action=wishlist]')||app.querySelector('[data-action=listings]');focus?.focus({preventScroll:true});return;}app.querySelectorAll('car-card[data-inventory-id]').forEach(other=>{if(other.dataset.inventoryId===id&&other!==card)other.wishlisted=card.wishlisted;});if(nowWishlisted&&!card.hasAttribute('data-buy-listing'))showWishlistSimilar(id,card);});
// High intent on a CLP -> CDP trip: the shopper scrolled to Cars24 Promises (or wishlisted the car, see requestCarSave).
const CDP_STORY_SECTION_ID='2682-83606';
let cdpStoryObserver=null;
function watchCDPStorySection(){
 cdpStoryObserver?.disconnect();cdpStoryObserver=null;
 const trip=state.context.similarTrip;
 if(state.route!=='car-detail'||!trip||trip.seen)return;
 const section=app.querySelector(`[data-section="${CDP_STORY_SECTION_ID}"]`),scroller=$('#page-scroll');
 if(!section||!scroller)return;
 cdpStoryObserver=new IntersectionObserver(records=>{
  if(!records.some(r=>r.isIntersecting&&r.intersectionRatio>=.3))return;
  trip.seen=true;cdpStoryObserver.disconnect();cdpStoryObserver=null;
 },{root:scroller,threshold:.3});
 cdpStoryObserver.observe(section);
}
app.addEventListener('seller-details',event=>{const card=event.target.closest('car-card[data-inventory-id]');if(!card)return;event.stopPropagation();const id=card.dataset.inventoryId;const inv=currentInventory();if(!inv.some(c=>c.id===id))return;const ids=[...new Set([...app.querySelectorAll('car-card[data-inventory-id]')].map(c=>c.dataset.inventoryId))].filter(id=>inv.some(c=>c.id===id));const background=app.cloneNode(true),snapshots=[];let snapshotStyles='';
 const originals=[...app.querySelectorAll('car-card[data-inventory-id]')];background.querySelectorAll('car-card').forEach((node,index)=>{const original=originals[index],placeholder=document.createElement('div');placeholder.dataset.sellerSnapshot=String(index);if(original?.shadowRoot){const copy=document.createElement('div');copy.innerHTML=original.shadowRoot.innerHTML;copy.querySelectorAll('[data-action],a').forEach(control=>{control.removeAttribute('data-action');control.removeAttribute('href');});snapshots[index]=copy.innerHTML;snapshotStyles||=[...original.shadowRoot.adoptedStyleSheets].flatMap(sheet=>[...sheet.cssRules].map(rule=>rule.cssText)).join('');placeholder.style.height=original.clientHeight+'px';}node.replaceWith(placeholder);});
 background.querySelectorAll('*').forEach(node=>{if(node.id==='page-scroll')node.setAttribute('data-seller-background-scroll','');node.removeAttribute('id');for(const attr of [...node.attributes])if(attr.name==='data-action'||/^data-(?:cargpt|rive|playback)/.test(attr.name)||attr.name==='href'||attr.name==='tabindex')node.removeAttribute(attr.name);});const backgroundScroll=app.querySelector('#page-scroll')?.scrollTop||0;const backdropColor=getComputedStyle(app.closest('.screen')).backgroundColor;go('car-detail',{id,sellerSlider:{ids,openerId:id,expanded:false,background:background.innerHTML,backgroundScroll,backdropColor,snapshots,snapshotStyles}});});
app.addEventListener('view-details',event=>{const card=event.target.closest('car-card[data-inventory-id]');if(!card)return;logSearchAction(currentSearchRequest(),'car',card.dataset.inventoryId);
 // India Mobile Card V2 on listing surfaces opens the swipeable CDP instead of the full page.
 if(card.dataset.family==='india-mobile-v2'&&['clp','inventory'].includes(card.dataset.cardSurface)){card.dispatchEvent(new CustomEvent('seller-details',{bubbles:true,composed:true}));return;}
 retail.visit(card.dataset.inventoryId);go('car-detail',{id:card.dataset.inventoryId,sourceFlow:sourceFlowRendered});});
app.addEventListener('assurance-details',event=>{if(event.target.closest('car-card[data-inventory-id]'))go('clp-benefits');});
app.addEventListener('test-drive',event=>{const card=event.target.closest('car-card[data-inventory-id]');if(card){retail.visit(card.dataset.inventoryId);booking.start('test-drive',card.dataset.inventoryId);}});

function makeExploration(){return `<section class="make-exploration" aria-label="Explore by make"><div class="make-rail">${MAKE_NAMES.slice(0,6).map(make=>`<button class="make-rail-button" data-action="browse-make" data-value="${e(make)}" aria-pressed="${makeSelection(state.profile.make).includes(make)}">${makeLogoMarkup(make)}<span>${e(make)}</span></button>`).join('')}</div></section>`;}
const panelLabels={buy:'Buy a car',cars:'Cars for your search',makes:'Explore by make',sell:'Sell your car',challan:'Check challans',ownership:'Vehicle ownership',loans:'Get loans',checks:'Car checks',insurance:'Insurance',services:'More services'};
function homePanel(id,index,standalone=false){const p=state.profile,cars=matches(p),has=!!(state.vehicle.model||state.vehicle.registration);let content='';
 const tile=(label,value,act='edit-buy',v='')=>`<button class="deck-preference" data-action="${act}" data-value="${e(v)}"><span>${e(label)}</span><strong>${e(value)}</strong><span aria-hidden="true">↗</span></button>`;
 const heading=(title,copy,art)=>`<div class="deck-intro"><div><h2>${title}</h2><p class="subcopy">${copy}</p></div>${glass(art)}</div>`;
 if(id==='buy')content=`<div class="buy-preferences"><p class="subcopy">${e(profileLine(p))}</p>${action('Edit preferences','edit-buy','','text-btn')}</div>${cars.length?`<div class="buy-results-rail deck-rail" aria-label="Cars matching your preferences">${cars.map((car,index)=>carCard(car,index===0,'india-mobile')).join('')}</div>`:`<div class="buy-no-results"><p>No cars match these preferences.</p>${action('Edit filters','filters','','text-btn')}</div>`}<div class="deck-actions">${action(cars.length?'See '+cars.length+' matching '+(cars.length===1?'car':'cars'):'See my car search','listings')}</div>`;
 if(id==='cars')content=`${cars.length?deckRail(cars.slice(0,6).map((c,i)=>carCard(c,i===0)).join(''),'Matching sourced cars, scroll horizontally'):`<div class="empty"><h3>No sourced matches yet.</h3><p>Try a wider budget or another body type.</p>${action('Edit preferences','edit-buy','','secondary')}</div>`}<p class="car-list-note">${cars.length} dated ${cars.length===1?'match':'matches'} · Listing snapshot</p><div class="deck-actions">${action('Explore all cars','listings')}</div>`;
 if(id==='makes')content=`<h2>Explore by make</h2><p class="subcopy">Choose a make to explore matching sample cars.</p>${makeExploration()}<div class="deck-actions">${action('Explore all cars','listings')}</div>`;
 if(id==='sell')content=`${heading(has?'Your car.<br>Your next move.':'A new chapter<br>for your car.',has?'Your details are ready for the next step.':'Start with your car’s value.',1)}${has?`<div class="deck-vehicle"><span>Your vehicle</span><strong>${e(state.vehicle.model?[state.vehicle.make,state.vehicle.model].filter(Boolean).join(' '):state.vehicle.registration)}</strong><span>${e(state.vehicle.city)} · ${e(state.vehicle.year||'Details added')}</span></div>`:`<label class="field">Vehicle registration number<div class="reg-wrap"><span class="plate-prefix">IND</span><input class="registration" name="home-registration" aria-label="Vehicle registration number" placeholder="DL 01 AB 1234" maxlength="13"></div></label>`}<div class="deck-grid">${tile('Your car',has?'Edit details':'Add car details','sell-manual')}${tile('Your city',p.city||'Choose city','city')}</div><div class="deck-actions">${action(has?'View my quote':'Check my car’s value',has?'valuation':'home-sell')}<p class="inline-note">Service preview · No valuation generated</p></div>`;
 if(id==='challan')content=`${heading('A clear road<br>ahead.', 'Check challans for your vehicle.',3)}${registration()}${errors()}<div class="deck-grid">${tile('More for your car','Ownership','category','ownership')}${tile('Vehicle records','Car checks','category','checks')}</div><div class="deck-actions">${action('Check challans','home-challan')}<p class="inline-note">Sample result · No official lookup</p></div>`;
 if(['loans','checks','insurance','ownership'].includes(id)){const cat=catalogs[id];content=`${heading(({loans:'Move forward,<br>your way.',checks:'Know your car<br>a little better.',insurance:'Cover what<br>matters.',ownership:'Your car life,<br>taken care of.'})[id],(state.profile.intent===id||state.profile.intent==='ownership')&&state.onboardingTask?'Chosen: '+e(state.onboardingTask):e(cat.copy),cat.icon)}<div class="deck-grid deck-services">${cat.items.map(([label,sub])=>`<button class="deck-service" data-action="service" data-value="${e(label)}">${iconMarkup(iconForContext(label))}<strong>${e(label)}</strong><span>${e(sub)}</span><span class="deck-service-arrow" aria-hidden="true">${icon("external")}</span></button>`).join('')}</div><div class="deck-actions">${action('Explore '+panelLabels[id].toLowerCase(),'category',id,'secondary')}</div>`;}
 if(id==='ownership')content=`${heading('Your vehicle,<br>taken care of.',state.onboardingTask?'Chosen: '+e(state.onboardingTask):'Checks, challans, insurance and care, together.',2)}${state.onboardingTask?action('Continue with '+state.onboardingTask,'service',state.onboardingTask,'secondary'):''}<div class="deck-grid deck-services">${OWNERSHIP_GROUPS.map(([family,label,sub])=>`<button class="deck-service" data-action="ownership-family" data-value="${family}">${iconMarkup(family)}<strong>${e(label)}</strong><span>${e(sub)}</span><span class="deck-service-arrow" aria-hidden="true">${icon("external")}</span></button>`).join('')}</div>`;
 if(id==='services')content=`<h2>More for every<br>part of car life.</h2><p class="subcopy">Choose a service. Keep exploring.</p><div class="deck-grid deck-services">${SERVICES.filter(s=>s.id!=='buy'&&s.id!=='sell').map(s=>`<button class="deck-service" data-action="nav" data-value="${s.id}">${glass(s.icon)}<strong>${e(s.label)}</strong></button>`).join('')}</div>${deckRail(action('Gold loan','service','Gold loan','deck-shortcut')+action('Check challans','challan-entry','','deck-shortcut'),'Quick services')}<div class="deck-actions">${action('View all services','directory')}</div>`;
 if(standalone)return `<section class="l1-context" data-contextual-source="onboarding" data-contextual-page="${id}" aria-label="${panelLabels[id]} — your saved context"><article class="deck-card deck-${id}"><div class="deck-card-heading"><span>${panelLabels[id]}</span></div>${content}</article></section>`;
 return deckCard({id,index,total:homeOrder(state.homeTab).length,label:panelLabels[id],content});
}
function currentContextualCases(options={}){
 return contextualCases(state,{cars:ALL_DEMO_CARS,summary:profileLine,inventoryReady:inventoryStatus==='ready',countFilters:retail.contextualFilterCount,...options});
}
function journeyContext(page,{allServices=false}={}){
 if(!state.buyerAuthenticated)return '';
 const overview=state.persona==='returning'&&state.activityDemo==='overview';
 return renderContextualCards(currentContextualCases(),{page,demo:overview,fillEmpty:overview,allServices});
}
function currentHomeContext(page){
 if(!state.buyerAuthenticated)return '';
 const cards=journeyContext(page);if(cards)return cards;
 if(state.persona!=='returning')return '';
 const appointment=booking.contextual(page);
 if(appointment&&page!=='buy')return appointment;
 if(!state.onboardingComplete)return appointment;
 const p=state.profile,hasChoice=value=>Array.isArray(value)?value.length>0:!!value&&!['Any','any'].includes(value);
 if(page==='buy')return appointment;
 if(page==='sell')return state.vehicle.model||(p.intent==='sell'&&state.vehicle.registration)?homePanel(page,0,true):'';
 if(page==='loans'&&state.loanApproval)return `<section class="l1-context" data-contextual-source="onboarding" data-contextual-page="loans" aria-label="Your saved loan approval"><article class="deck-card deck-loans"><div class="deck-card-heading"><span>Get loans</span></div><div class="notice"><strong>Pre-approved up to ₹${e(state.loanApproval.cap)} lakh</strong>Sample approval for this prototype, subject to lender eligibility in a live service.</div>${action('View cars in my budget','loan-cars')}${action('View my approval','loan-resume','','text-btn')}</article></section>`;
 const task=catalogs[page]?.items.some(([label])=>label===state.onboardingTask);
 if(task&&['loans','ownership',page].includes(p.intent))return homePanel(page,0,true);
 if(page==='challan'&&p.intent==='ownership'&&state.onboardingTask==='Check challans'&&state.vehicle.registration)return homePanel(page,0,true);
 return '';
}
function serviceHomeView(page){const contextual=currentHomeContext(page);if(page==='buy'&&buyHomeVersion==='cars')return buyHomeMarkup({contextual,notice:inventoryStatusMarkup(),discovery:state.context.buyInlineDone&&buyPreferenceVariant==='inline'&&retail.buyHome.read().profile.preferenceAnswers?.length?'':buyPreferenceVariants.get(buyPreferenceVariant).view()});return `<div class="home-view card-home l1-home" id="home-view" data-service-page="${page}">${renderL1Page(page,{top:serviceTopMarkup,contextual,replaceEntry:!!contextual,belowBanner:['buy','sell'].includes(page)&&!!contextual,discovery:page==='buy'?discovery.view('buy'):'',listing:page==='buy'?inventoryStatusMarkup()||buyListing():'',recentRegistration:state.buyerAuthenticated&&page==='sell'&&state.retail.booking?.kind==='inspection'&&state.retail.booking?.status==='booked'?normalizeRegistration(state.retail.booking.vehicleSnapshot?.registration||''):''})}</div>`;}
function homeView(){if(isL1Page(state.homeTab)&&state.homeTab!=='all')return serviceHomeView(state.homeTab);const order=homeOrder(state.homeTab);return `<div class="home-view card-home" id="home-view">${header()}<div class="home-scroll" id="home-scroll" role="region" aria-label="Your personalised homepage cards" tabindex="0">${order.map((id,index)=>homePanel(id,index)).join('')}</div></div>`;}
function directory(){return focusView('All services',`<div class="search-wrap">${icon('magnifying-glass-outline')}<input class="search-input" id="directory-search" placeholder="Find a service" aria-label="Find a service"></div><div class="directory-controls"><p class="subcopy">One place for your car life.</p>${action(state.directoryLayout==='list'?'Tiles':'List','directory-layout','','tiny-link')}</div><div id="directory-results" class="service-list ${state.directoryLayout==='tiles'?'tiles':''}">${serviceRows(SERVICES)}</div>`,footer(action('Check challans','intent','challan','text-btn')));}
function serviceRows(items){return items.map(s=>choice(s.label,'category',s.id,s.sub,s.icon)).join('')||'<p class="inline-note">No services match. Try a different word.</p>';}
const catalogs=SERVICE_CATALOGS;
catalogs.care.items=catalogs.care.items.filter(([label])=>!['Check challans','Car insurance'].includes(label));
catalogs.ownership={title:'Vehicle ownership',copy:'Checks, challans, insurance and care, together.',icon:2,items:OWNERSHIP_GROUPS.map(([,label,sub])=>[label,sub])};
function categoryView(){if(state.context.family==='ownership')return focusView('Vehicle ownership',`<p class="subcopy">Checks, challans, insurance and care, together.</p>${ownershipGroups()}`,footer(action('All services','directory','','text-btn')));const cat=catalogs[state.context.family]||catalogs.care;return focusView(cat.title,`<p class="subcopy">${cat.copy}</p><div class="options">${cat.items.map(([l,s])=>choice(l,'service',l,s)).join('')}</div>`,footer(action('All services','directory','','text-btn')));}
function makeOptions(q){const options=['Any','Maruti Suzuki','Hyundai','Tata','Honda','Mahindra','Kia','Maruti Baleno','Tata Nexon','Honda City','Hyundai Creta'];return (q?options:options.slice(0,5)).filter(l=>!q||l.toLowerCase().includes(q.toLowerCase())).map(l=>choice(l==='Any'?'Open to every make':l,'pick-make',l,'',null,state.draft.make===l,l)).join('')||'<p class="inline-note">No matches in the demo. Keep the make open to explore.</p>';}
function sellRegistrationActions(){return action('Continue','lookup-sell','','primary',validRegistration(state.vehicle.registration)?'':'disabled')+action('Enter car details instead','sell-manual','','text-btn');}
function syncSellRegistrationAction(){if(state.route!=='sell-entry')return;const button=app.querySelector('[data-action="lookup-sell"]');if(button&&button.disabled===validRegistration(state.vehicle.registration))renderCoreMarkup(button.parentElement,sellRegistrationActions());}
function sellView(){const r=state.route,v=state.vehicle;
 if(r==='sell-entry')return focusView('Enter your registration number',`${registration(v.registration,{minimal:true})}${errors()}`,footer(sellRegistrationActions()),{art:1,cls:'sell-registration-entry'});
 if(r==='sell-manual')return sellDetails.view(r);
 if(r==='sell-year')return focusView('A little more about it.',`${select('Registration year','vehicle-year',['2025','2024','2023','2022','2021','2020','2019','2018'],v.year)}${select('Variant','vehicle-variant',['Base','Mid','Top','Not sure'],v.variant)}${errors()}`,footer(action('Continue','sell-next','sell-km')));
 if(r==='sell-km')return focusView('How has it been driven?',`${field('Kilometres driven','vehicle-km','e.g. 35000',v.km,'number','min="0" max="500000" inputmode="numeric"')}${select('City','vehicle-city',CITIES,v.city)}${errors()}`,footer(action('Continue to valuation','sell-next','sell-review')));
 if(r==='sell-review')return focusView('Your car details<br>are ready.',`<p class="subcopy">Review your details before the next step.</p>${vehicleSummary()}<p class="inline-note">The demo retains your car details. It does not generate a real valuation.</p>`,footer(action('Continue','sell-auth'),action('Edit car details','sell-manual','','text-btn')),{art:1});
 return focusView('We couldn’t find<br>that vehicle.',`<p class="subcopy">Check the number, or enter your car details manually.</p>${registration()}${errors()}`,footer(action('Try again','lookup-sell'),action('Enter details manually','sell-manual','','text-btn')),{art:5});
}
function vehicleModels(make){return ({'Maruti Suzuki':['Baleno','Swift','Wagon R'],Hyundai:['Creta','i20','Venue'],Tata:['Nexon','Tiago','Punch'],Honda:['City','Amaze'],Mahindra:['XUV300','Thar'],Kia:['Seltos','Sonet']})[make]||['City','Baleno','Creta','Nexon'];}
function vehicleSummary(){const v=state.vehicle;return `<dl class="result-summary">${[['Vehicle',v.model?`${v.year} ${v.make} ${v.model}`:v.registration],['Variant',v.variant],['Kilometres',v.kmLabel||(v.km?Number(v.km).toLocaleString('en-IN')+' km':'')],['City',v.city]].filter(x=>x[1]).map(([a,b])=>`<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl>`;}
function challanView(){if(state.route==='challan-entry')return focusView('Check your challans.',`<p class="subcopy">Start with your vehicle number.</p>${registration()}${errors()}`,footer(action('Check challans','lookup-challan'),action('Explore Cars24','home','','text-btn')),{art:3});const result=state.context.result||state.scenario;const variants={success:['Review your challans.','In this sample, there is a pending challan. Continue to the service to review the details.','View challan details',3],empty:['No pending challans.','This sample result is clear. Check another vehicle or explore what’s next.','Explore Cars24',2],error:['We couldn’t check<br>right now.','Your vehicle number is saved. Try again, or come back to this task.','Try again',5]};const [title,copy,cta,i]=variants[result];return focusView(title,`<p class="subcopy">${copy}</p><div class="notice"><strong>${e(state.vehicle.registration)}</strong>Illustrative result · No live lookup performed</div>`,footer(action(cta,result==='error'?'lookup-challan':result==='empty'?'home':'challan-handoff'),action('Check another vehicle','challan-entry','','text-btn')),{art:i});}
function currentCDPCar(){const inv=currentInventory();return (state.context.id?(inv.find(car=>car.id===state.context.id)||ALL_DEMO_CARS.find(car=>car.id===state.context.id)):defaultInventoryCar())||null;}
function cdpOptions(){const inv=currentInventory();const car=currentCDPCar();const city=state.context.searchCity||car?.city||state.profile.city;return {...state.context,car,saved:visibleSaved().has(state.context.id||defaultInventoryCar()?.id),city,similarCars:inv.filter(c=>c.id!==car?.id&&c.city===(car?.city||state.profile.city)).slice(0,6),cardFamily:getCardFamily('contextual')};}
function detailView(){if(state.context.invalidInventoryCar||!currentCDPCar())return focusView('Car unavailable','<p>This car is not in the current demo catalogue.</p><button class="primary" data-action="listings">Explore cars</button>');const selected=currentCDPCar();if(selected&&!selected.detail&&!selected.detailLoading&&!selected.detailError){selected.detailLoading=true;fetchCarDetail(selected).then(()=>{selected.detailLoading=false;if(state.route==='car-detail'&&currentCDPCar()?.id===selected.id)rerenderCDP();}).catch(()=>{selected.detailLoading=false;selected.detailError=true;if(state.route==='car-detail'&&currentCDPCar()?.id===selected.id)rerenderCDP();});}const notice=selected.detailError?'<section class="cdp-panel-note" role="status" data-cdp-detail-state="error"><p>Full car details couldn’t load. Your selected car is unchanged.</p><button type="button" class="primary" data-action="cdp-detail-retry">Retry car details</button></section>':'';const content=renderCDP(cdpOptions()).replace('<main id="page-scroll" class="cdp-page-scroll">','<main id="page-scroll" class="cdp-page-scroll">'+notice),slider=state.context.sellerSlider,car=currentCDPCar();if(!slider||!car)return content;const index=slider.ids.indexOf(car.id);return renderSellerDetailSlider({content,car,saved:visibleSaved().has(car.id),expanded:slider.expanded,background:slider.background,backgroundScroll:slider.backgroundScroll,backdropColor:slider.backdropColor,previous:currentInventory().find(c=>c.id===slider.ids[index-1])||ALL_DEMO_CARS.find(c=>c.id===slider.ids[index-1]),next:currentInventory().find(c=>c.id===slider.ids[index+1])||ALL_DEMO_CARS.find(c=>c.id===slider.ids[index+1])});}
function stepSellerSlider(delta){const slider=state.context.sellerSlider;if(!slider||![-1,1].includes(delta))return;const index=slider.ids.indexOf(state.context.id),id=slider.ids[index+delta];if(!id)return;go('car-detail',{...state.context,id,scrollTop:0,galleryIndex:0,galleryTab:'Exterior',sellerSlider:{...slider}},true);}
const prepareCarPreview=createCarPreviewPreloader({loadDetail:fetchCarDetail});
function mountSellerSlider(){disposeSellerSlider=mountSellerDetailSlider(app,{expanded:state.context.sellerSlider.expanded,snapshots:state.context.sellerSlider.snapshots,snapshotStyles:state.context.sellerSlider.snapshotStyles,prepareNeighbor:direction=>{const slider=state.context.sellerSlider,index=slider.ids.indexOf(state.context.id),inv=currentInventory(),car=inv.find(c=>c.id===slider.ids[index+direction])||ALL_DEMO_CARS.find(c=>c.id===slider.ids[index+direction]);return car?prepareCarPreview(car):null;},getNeighbor:direction=>{const slider=state.context.sellerSlider,index=slider.ids.indexOf(state.context.id),inv=currentInventory(),car=inv.find(c=>c.id===slider.ids[index+direction])||ALL_DEMO_CARS.find(c=>c.id===slider.ids[index+direction]);return car?{car,saved:visibleSaved().has(car.id),content:renderCDP({...cdpOptions(),car,saved:visibleSaved().has(car.id),galleryIndex:0,galleryTab:'Exterior'})}:null;},onExpanded:value=>{if(state.context.sellerSlider)state.context.sellerSlider.expanded=value;},onStep:stepSellerSlider,onClose:back});}
function rerenderCDP(){const scroll=$('#page-scroll')?.scrollTop||0,focused=document.activeElement,act=focused?.dataset.action,val=focused?.dataset.value;render();if($('#page-scroll'))$('#page-scroll').scrollTop=scroll;if(act)[...app.querySelectorAll('[data-action]')].find(n=>n.dataset.action===act&&n.dataset.value===val)?.focus({preventScroll:true});}
function captureTourHistory(replace=false){
 const key=replace&&history.state?.tourEntry||++tourHistorySerial;
 tourHistoryEntries.set(key,{route:state.route,homeTab:state.homeTab,context:state.context,history:[...state.history]});
 history[replace?'replaceState':'pushState']({...history.state,tourEntry:key},'',location.href);
}
function openVideoTour(carId){
 const videoTourTrigger=document.activeElement?.getAttribute('aria-label');
 state.context.scrollTop=$('#page-scroll')?.scrollTop||0;if(state.route==='listings')state.context.videoRailScrollLeft=app.querySelector('.clp-video-rail')?.scrollLeft||0;captureTourHistory(true);
 // Six unique detail destinations; the two authorised sample takes alternate as demo media.
 const inv=currentInventory();
 const selected=inv.find(c=>c.id===carId)||ALL_DEMO_CARS.find(c=>c.id===carId)||currentCDPCar()||defaultInventoryCar();
 const retained=state.context.sellerSlider?.ids?.map(id=>inv.find(c=>c.id===id)||ALL_DEMO_CARS.find(c=>c.id===id)).filter(Boolean)||[];
 const tourSession=createTourSession(createTourFeedCars(selected,[...retained,...inv]));
 tourSession.paused=false;tourSession.feed=true;tourSession.loopCars=false;
 go('video-tour',{...state.context,videoTourSession:tourSession,videoTourTrigger,videoTourTriggerCarId:carId||null});captureTourHistory();
}
function focusTourTrigger(label,id){if(label)app.querySelector(id?`[data-action="video-tour-open"][data-value="${CSS.escape(id)}"]`:`[aria-label="${CSS.escape(label)}"]`)?.focus({preventScroll:true});}
function closeVideoTour(){back();}
function showTourCarDetails(car){captureTourHistory(true);go('car-detail',{id:car.id==='figma-creta'?undefined:car.id,videoTourReturn:true});captureTourHistory();}
window.addEventListener('popstate',event=>{
 const params=new URLSearchParams(location.search);
 if(params.has('chooseHomepageVersion')||(!params.has('homeVersion')&&event.state?.homepageVersionGate)){showHomepageVersionPicker({initial:true});return;}
 if(homepagePickerOpen){hideHomepageVersionPicker();render();}
 if(locationPicker.handlePopState(event))return;
 if(loginOverlay){dismissLogin();return;}
 const entry=tourHistoryEntries.get(event.state?.tourEntry);if(!entry)return;
 const focus=state.route==='video-tour'?state.context.videoTourTrigger:null,focusCarId=state.context.videoTourTriggerCarId;
 disposeVideoTour?.();disposeVideoTour=null;
 state.route=entry.route;state.homeTab=entry.homeTab;state.context=entry.context;state.history=[...entry.history];state.error='';render();
 if(focus&&['car-detail','listings','cdp-gallery'].includes(state.route))focusTourTrigger(focus,focusCarId);
});
function openCDPPanel(panel){if(panel==='reservation'&&requireLogin({kind:'reservation',id:(currentCDPCar()||defaultInventoryCar()).id}))return;if(panel==='video')return openVideoTour();if(panel==='test-drive')return booking.start('test-drive',(currentCDPCar()||defaultInventoryCar()).id);state.context.scrollTop=$('#page-scroll')?.scrollTop||0;const slide=panel==='gallery'?document.activeElement?.closest('[data-gallery-slide]')?.dataset.gallerySlide:undefined;go('cdp-panel',{...state.context,panel,...(slide!==undefined?{galleryIndex:Number(slide)>1?Number(slide)-1:0}:{})});}
function updateCDPFinance(){const price=(currentCDPCar()?.price||0)*100000;const payment=Number(state.context.downPayment??100000),years=Number(state.context.tenure??5);const emi=calculateCDPEmi(price,payment,years,20);app.querySelectorAll('[data-cdp-emi]').forEach(n=>n.textContent=emi===null?'—':emi.toLocaleString('en-IN'));app.querySelectorAll('[data-cdp-downpayment]').forEach(n=>n.textContent='₹'+payment.toLocaleString('en-IN'));app.querySelectorAll('[data-cdp-tenure]').forEach(n=>n.textContent=years+' years');}


function filtersView(){const p=state.draft;return focusView('Refine your search.',`<p class="subcopy">Changes apply to the demo collection.</p>${select('Budget','filter-budget',BUDGETS.map(b=>b[1]),budgetLabel(p.budget))}<fieldset class="body-type-fieldset"><legend class="body-type-legend">Body types</legend>${bodyChoices(p.body,'pick-body','')}</fieldset>${select('Make','filter-make',['Any','Maruti Suzuki','Tata','Hyundai','Honda','Mahindra','Kia'],p.make)}${select('Transmission','filter-transmission',['Any','Automatic','Manual'],p.transmission)}${select('Fuel','filter-fuel',['Any','Petrol','Diesel','CNG','Electric'],p.fuel)}`,footer(action('Apply filters','apply-filters'),action('Clear all filters','clear-filters','','text-btn')));}
function authView(){return renderLoginSheet({background:renderProfile({authenticated:false,profile:state.profile}),legacy:true,phone:state.context.phone||''});}
function serviceView(){const s=state.service;const nonMotor=/Health|Life/.test(s);const motor=/Car insurance|Bike insurance/.test(s);const physical=/PDI|inspection/.test(s);const records=/history|RTO|Odometer/.test(s);const credit=s==='Check credit score';const borrow=/loan/i.test(s);if(credit)return focusView('Check your<br>credit score.',`<p class="subcopy">Review what happens before continuing.</p><div class="notice"><strong>You stay in control</strong>This prototype does not retrieve a credit score or contact a credit bureau. The real service will provide its terms and consent details.</div><label class="consent"><input id="credit-consent" type="checkbox" ${state.consent?'checked':''}><span>I understand that this is a demonstration, with no real credit check.</span></label>${errors()}`,footer(action('Continue to credit task','credit-continue')),{art:4});
 if(borrow||s==='Pay your EMI'||s==='Existing cover'||s==='New cars'||s==='New bikes'||s==='Scrap my car')return focusView(e(s),`<p class="subcopy">${s==='Pay your EMI'?'Continue to manage an existing loan.':'Explore product details and requirements before your next step.'}</p><div class="notice"><strong>A clear handoff</strong>The prototype stops before applications, payments or eligibility checks. No personal or financial data is sent.</div>`,footer(action('Continue to service preview','service-handoff'),action('All services','directory','','text-btn')),{art:borrow||s==='Pay your EMI'?4:0});
 if(nonMotor)return focusView('Cover for you<br>and your family.',`<p class="subcopy">${e(s)} starts with you. No vehicle number is needed.</p>${select('City','service-city',CITIES,state.profile.city)}${errors()}`,footer(action('Explore cover options','service-review')),{art:2});
 return focusView(e(physical?'Book a physical car check.':records?'Check the vehicle’s records.':motor?'Start with your vehicle.':s),`<p class="subcopy">${e(physical?'Choose where you need the inspection.':records?'Recorded checks are separate from a physical inspection.':'A few details to find the next step.')}</p>${physical?'':registration(state.context.serviceRegistration??state.vehicle.registration)}${select('City','service-city',CITIES,state.profile.city)}${errors()}`,footer(action('Continue','service-review')),{art:physical||records?5:motor?2:3});
}
function serviceReview(){const vehicle=state.context.serviceRegistration??state.vehicle.registration;return focusView('Here’s your<br>next step.',`<p class="subcopy">Review the details before continuing.</p><dl class="result-summary"><div><dt>Service</dt><dd>${e(state.service)}</dd></div>${!/Health|Life/.test(state.service)&&vehicle?`<div><dt>Vehicle</dt><dd>${e(vehicle)}</dd></div>`:''}<div><dt>City</dt><dd>${e(state.profile.city)}</dd></div></dl><p class="inline-note">This is a service preview. No booking, policy or transaction is created.</p>`,footer(action('Continue to service preview','service-handoff'),action('Edit details','service-edit','','text-btn')),{art:2});}
function handoff(){return focusView(e(state.context.title||state.service||'Your next step'),`<p class="subcopy">You’ve reached the next service in this journey.</p><div class="notice"><strong>Prototype boundary</strong>${e(state.context.copy||'In the live experience, the existing Cars24 service would continue from here. This local demo does not submit a booking, payment or application.')}</div>${state.context.vehicle?vehicleSummary():''}<span class="demo-tag" style="margin-top:var(--spacing-20)">NOT SUBMITTED · LOCAL DEMO</span>`,footer(action('Back to my home','home'),action('Explore all services','directory','','text-btn')),{art:state.context.icon??5});}
function newCarsView(){return focusView('Explore new cars.',`<p class="subcopy">Your new-car journey starts here.</p><div class="notice"><strong>New-car landing preview</strong>The dedicated design will be added when supplied.</div>`,footer(action('Back to Buy home','home')),{art:0});}
function loanProfile(){return focusView('Find your car-loan budget.',`<p class="subcopy">Check a sample profile to explore cars within your pre-approved budget.</p><div class="notice"><strong>Demo CIBIL and profile check</strong>No credit bureau is contacted and no application is submitted. This prototype uses a sample approval of ₹20 lakh.</div><label class="consent"><input id="loan-consent" type="checkbox" ${state.consent?'checked':''}><span>Continue with the sample credit profile</span></label>${errors()}`,footer(action('Check my eligibility','loan-check')),{art:4});}
function loanOffer(){return focusView('Your car budget is ready.',`<div class="notice"><strong>Pre-approved up to ₹20 lakh</strong>Sample approval for this prototype, subject to lender eligibility in a live service.</div><p class="subcopy">Explore cars priced up to ₹20 lakh. EMI is shown first, using the dated listing’s available EMI value; financing terms can vary.</p>`,footer(action('View cars in my budget','loan-cars'),action('Go to Loans home','home','','text-btn')),{art:4});}
function startExperience(){buyLoan.setMode(buyLoan.mode());authRevision++;clearSearchRankingHistory();similar.clear();const url=new URL(location.href);url.searchParams.delete('view');url.searchParams.delete('car');history.replaceState(null,'',url);clearTimeout(busyTimer);localStorage.removeItem(SESSION_KEY);retail.reset();booking.reset();resetSearch();clearCarGPTConversations();const previous=state.retail.previous;state.retail={...freshRetail(),previous};Object.assign(state,{activityHistory:[],activityDemo:'',activityViews:{global:{service:'all',status:'progress'},profile:{service:'all',status:'progress'}},loginSkipped:false,buyDiscovery:null,journeyActivity:{buy:null,sell:null},persona:'first-time',personaSource:'fresh',buyerAuthenticated:false,onboardingComplete:false,loanApproval:null,l1Drafts:{},accountVehicleDraft:null,guestVehicleDraft:null,onboarding:true,onboardingTask:'',profile:initialProfile(),draft:initialProfile(),history:[],homeTab:'all',lastServiceTab:null,saved:new Set(),vehicle:{registration:'',make:'',model:'',year:'',variant:'',km:'',city:initialCity()},query:'',consent:false,locationGranted:false,locationStepComplete:false,locationChoice:'',guestLocation:false});homeDeckIndex=0;homeDeckTab=null;onboarding.reset();
 return showStartupSplash();
}
function showStartupSplash(){
 state.buyerAuthenticated=false;
 locationPreference.resetPermission();
 return go('splash',{},true);
}
function finishStartupSplash(splash){
 if(studioLogin.resolve()){
  setBuyerAuthenticated(true);state.loginSkipped=false;
  return transitionFromSplash(splash,()=>state.context.onboardingPreview?go('intent',{},true):openEntryLocation());
 }
 if(state.context.onboardingPreview)return transitionFromSplash(splash,()=>go('intent',{},true));

 const bounds=splash.getBoundingClientRect();
 const wordmarkY=bounds.top+bounds.height*.473;
 go('onboarding-login',{fromSplash:true},true);
 const login=app.querySelector('.ob-login[data-splash-intro]');
 const loginBounds=login?.getBoundingClientRect();
 if(loginBounds?.height){
  // The login screen starts behind the status bar in the preview.
  const center=(wordmarkY-loginBounds.top)/loginBounds.height*100;
  login.style.setProperty('--ob-login-logo-center',center+'cqh');
 }
}
function choosePersona(persona){if(persona==='first-time')return startExperience();if(persona!=='returning')return;let saved;try{saved=JSON.parse(localStorage.getItem(SESSION_KEY));}catch{}if((saved?.onboardingComplete||saved?.journeyActivity?.buy||saved?.journeyActivity?.sell)&&restoreSession({returning:true}))return;retail.restore();onboarding.reset();state.persona='returning';state.activityDemo='overview';state.buyerAuthenticated=studioLogin.resolve(true);state.locationStepComplete=true;state.onboarding=false;state.history=[];if(state.buyerAuthenticated&&state.retail.previous){state.personaSource='saved';retail.restoreVisit();state.homeTab='all';return go('home',{},true);}state.personaSource='sample';state.profile={...initialProfile(),intent:'buy',budget:'8-12',body:['SUV'],make:['Tata','Hyundai'],fuel:['Petrol'],transmission:'Any'};state.draft={...state.profile};setReturningSampleCar();state.homeTab='all';go('home',{},true);}
function setReturningSampleCar(){
 if(!state.buyerAuthenticated)return;
 const car=defaultInventoryCar();
 if(!car)return;
 state.saved.add(car.id);
 state.retail.visited=[car.id];
}
function inventoryStatusMarkup(){
 if(inventoryStatus==='ready')return '';
 if(inventoryStatus==='error')return '<div class="empty" role="status" data-inventory-status="error"><h3>Car listings unavailable</h3><p>Try again to load cars with your selected filters.</p><button type="button" class="primary" data-action="inventory-retry">Retry</button></div>';
 return '<div class="empty" role="status" data-inventory-status="loading"><h3>Loading car listings</h3></div>';
}
function flushInventoryView(){
 const prior=app.querySelector('[data-inventory-status]')?.dataset.inventoryStatus;
 if(prior&&prior!==inventoryStatus)refreshInventoryPage();
}
const inventoryVisibility=new MutationObserver(()=>{
 if(inventoryViewBlocked())return;
 inventoryVisibility.disconnect();
 flushInventoryView();
});
function inventoryViewBlocked(){return app.inert||app.hasAttribute('data-service-tab-transition')||app.hasAttribute('data-onboarding-location');}
function refreshInventoryPage(){
 if(state.route==='preferences'){onboarding.refresh();return;}
 if(isLoginRoute(state.route)&&loginOverlay&&inventoryRoutes.has(state.context.loginBackdrop?.route)&&app.querySelector('[data-inventory-status]')){
  const phone=loginOverlay.querySelector('[name=profile-phone]'),focused=document.activeElement===phone;
  if(phone)state.context.loginPhone=phone.value;
  state.context.loginConsents={whatsapp:!!loginOverlay.querySelector('[name=profile-whatsapp]')?.checked,addresses:!!loginOverlay.querySelector('[name=profile-addresses]')?.checked};
  clearLoginOverlay();displayedRoute=null;renderLoginOverlay();
  if(focused)loginOverlay?.querySelector('[name=profile-phone]')?.focus({preventScroll:true});
  return;
 }
 if(!inventoryRoutes.has(state.route)&&!isBuyListingPage()&&!(inventoryStatus==='ready'&&state.persona==='returning'&&['home','l1'].includes(state.route)))return;
 if(inventoryViewBlocked()){
  inventoryVisibility.observe(app,{attributes:true,attributeFilter:['inert','data-service-tab-transition','data-onboarding-location']});
  return;
 }
 const scroll=app.querySelector('#page-scroll,#l1-scroll,.clp-scroll');
 if(scroll)state.context.scrollTop=scroll.scrollTop;
 render();
}
async function loadInventory(){
 if(inventoryStatus==='loading'||inventoryStatus==='ready')return;
 inventoryStatus='loading';
 refreshInventoryPage();
 try{
  const cars=await loadDemoInventory();
  const cities=new Set(CITIES);
  for(const {city} of cars)if(city&&!cities.has(city)){cities.add(city);CITIES.push(city);}
  if(!cars.some(car=>car.id===state.retail.bookingCar))state.retail.bookingCar=cars[0]?.id||'';
  if(state.buyerAuthenticated&&state.personaSource==='sample'&&!state.saved.size)setReturningSampleCar();
  inventoryStatus='ready';
  carGPTSession?.refreshInventory();
 }catch{
  inventoryStatus='error';
 }
 refreshInventoryPage();
}
function updatePersonaPanel(){syncConsolePersonas?.(state.persona,$('.studio').dataset.consoleVersion==='v1');const note=document.querySelector('#persona-status');if(note)note.textContent=state.persona==='returning'?(state.personaSource==='saved'?'Returning user · saved visit on this browser':'Returning-user sample · demo preferences and saved car'):'First-time user · fresh onboarding';}

let loginOverlay=null, displayedRoute=null, displayedURL=null, loginInertNodes=[];
function clearLoginOverlay(){
 disposeLogin();loginOverlay?.remove();loginOverlay=null;
 for(const {node,inert,hidden} of loginInertNodes){node.inert=inert;if(hidden===null)node.removeAttribute('aria-hidden');else node.setAttribute('aria-hidden',hidden);}loginInertNodes=[];
}
function dismissLogin(){
 if(!loginOverlay||!isLoginRoute(state.route))return;
 const context=state.context,origin=context.loginBackdrop||state.history.at(-1),focus=context.authIntent?.returnFocus||origin?.focusSelector||origin?.context?.surfaceReturnFocus;
 if(!origin)return;
 clearLoginOverlay();
 if(Number.isInteger(origin.historyLength))state.history.length=Math.min(state.history.length,origin.historyLength);
 else if(state.history.at(-1)?.route===origin.route)state.history.pop();
 Object.assign(state,{route:origin.route,homeTab:origin.homeTab||state.homeTab,context:origin.context||{},onboarding:origin.onboarding??state.onboarding,error:'',loginSkipped:true});
 if(origin.url){const url=new URL(origin.url);if(origin.onboarding&&origin.route==='sell-entry'&&url.searchParams.get('view')==='onboarding')url.searchParams.delete('view');history.replaceState(history.state,'',url);}else{const url=new URL(location.href);if(url.searchParams.get('view')==='profile-login'){for(const key of ['view','from','activity','source'])url.searchParams.delete(key);if(origin.route==='car-detail'){url.searchParams.set('view','cdp');if(origin.context?.id)url.searchParams.set('car',origin.context.id);}history.replaceState(history.state,'',url);}syncActivityURL();}
 displayedURL=location.href;displayedRoute=state.route;saveSession();updateInspector();
 if(focus)app.querySelector(focus)?.focus({preventScroll:true});
}
function renderLoginOverlay(){
 const context=state.context,profile=state.route==='profile-login',backdrop=context.loginBackdrop||state.history.at(-1)||{route:'account',homeTab:state.homeTab,onboarding:false,context:{}};
 if(!loginOverlay&&backdrop&&displayedRoute!==backdrop.route){
  const current={route:state.route,context:state.context,homeTab:state.homeTab,onboarding:state.onboarding,error:state.error};
  Object.assign(state,{...backdrop,onboarding:backdrop.onboarding??state.onboarding,context:backdrop.context||{}});render();Object.assign(state,current);
 }
 context.loginBackdrop||=backdrop;
 disposeLogin();loginOverlay?.remove();
 if(!loginInertNodes.length){loginInertNodes=[...app.children].map(node=>({node,inert:node.inert,hidden:node.getAttribute('aria-hidden')}));for(const {node} of loginInertNodes){node.inert=true;node.setAttribute('aria-hidden','true');}}
 loginOverlay=document.createElement('div');loginOverlay.className='login-overlay-host';loginOverlay.dataset.loginOverlay='';
 renderCoreMarkup(loginOverlay,renderLoginSheet({profile,legacy:!profile,phone:(profile?context.loginPhone:context.phone)||'',consents:context.loginConsents||{},error:state.error}));app.append(loginOverlay);
 disposeLogin=mountLoginSheet(loginOverlay);syncActivityURL();saveSession();
}
function render(){
 buyLoan.close({focus:false});
 if(!['onboarding-login','intent'].includes(state.route))app.parentElement.querySelector('.splash-handoff')?.remove();if(state.route==='l1'&&state.context.page==='all')return openAllHome(true);locationPicker.clear();if(isLoginRoute(state.route)){renderLoginOverlay();return;}clearLoginOverlay();disposeActivity();disposeMasthead();disposeContextualCards?.();disposeContextualCards=null;photoPreview?.destroy();photoPreview=null;galleryController?.destroy();galleryController=null;disposeBottomNav?.();disposeBottomNav=null;if(state.buyerAuthenticated)captureJourneyActivity(state);disposeVideoTour?.();disposeVideoTour=null;disposeTourCarousel?.();disposeTourCarousel=null;disposeSellerSlider?.();disposeSellerSlider=null;similar?.dispose();disposeServiceTabs();retail.disposeChrome();disposeCarGPTDiscovery?.();disposeCarGPTDiscovery=null;sourceFlow.dispose();disposeCarGPT?.();disposeCarGPT=null;homeDeck?.dispose();homeDeck=null;retail.disposeVoice();disposeSplash?.();disposeSplash=null;unmountSearch();updateInspector();let html='';const r=state.route;
 syncActivityURL();
 const visitedService=r==='home'?state.homeTab:r==='l1'?state.context.page:['listings','car-detail'].includes(r)?'buy':null;
 if(visitedService&&visitedService!=='all')state.lastServiceTab=visitedService;
 const sourceMarkup=r==='home'&&(state.homeTab==='all'||isIntentHomepage())?sourceFlow.view(r):'';sourceFlowRendered=!!sourceMarkup;const updated=accountPage()||contextualDestinationView(r)||(inventoryRoutes.has(r)&&inventoryStatus!=='ready'?focusView('Cars',inventoryStatusMarkup()):null)||sourceMarkup||(r==='video-tour'?'<div id="video-tour-root"></div>':r==='car-detail'?detailView():r==='cdp-panel'?renderCDPPanel(cdpOptions()):r==='cdp-gallery'?renderCDPGallery({selected:state.context.galleryCategory,car:currentCDPCar()}):onboarding.view(r)||sellDetails.view(r)||booking.view(r)||retail.view(r));if(updated)html=updated;else if(r==='splash')html=`<div class="splash-view" role="img" aria-label="Cars24"><img src="./assets/splash/wordmark.png" alt="" fetchpriority="high"><canvas aria-hidden="true"></canvas></div>`;else if(r==='new-cars')html=newCarsView();else if(r==='loan-profile')html=loanProfile();else if(r==='loan-offer')html=loanOffer();else if(r==='l1')html=serviceHomeView(state.context.page);else if(r==='home')html=homeView();else if(r==='activity'||r==='account-activity')html=renderActivity({records:currentActivities(),authenticated:state.buyerAuthenticated,nested:r==='account-activity',profile:state.profile,...activityViewState(),demo:state.activityDemo});else if(r==='showrooms')html=focusView('Showrooms',renderShowrooms({showrooms:CLP_FILTER_OPTIONS.filters.showrooms.options}),'',{cls:'showroom-view'});else if(r==='orders')html=booking.view('orders');else if(r==='garage')html=bottomDestination();else if(r==='directory')html=directory();else if(r==='category')html=categoryView();else if(r.startsWith('sell-'))html=sellView();else if(r.startsWith('challan-'))html=challanView();else if(r==='filters')html=filtersView();else if(r==='cargpt')html='<div id="cargpt-root" style="height:100%"></div>';else if(r==='search'||r==='ai-search')html='<div id="unified-search-root" style="height:100%"></div>';else if(r.startsWith('auth-'))html=authView();else if(r==='service-entry')html=serviceView();else if(r==='service-review')html=serviceReview();else if(r==='handoff')html=handoff();else if(r==='welcome')html=focusView('A home for<br>your car life.',`<p class="subcopy">Start with what you need today.</p><div class="hero-art" style="flex:1;max-height:var(--prototype-service-art-height)">${glass(0)}</div>`,footer(action('Get started','intent-page'),action('Explore without setup','guest','','text-btn')));else if(r==='account')html=renderProfile({authenticated:state.buyerAuthenticated,profile:state.profile});else if(r==='profile-login')html=renderLoginSheet({background:renderProfile({authenticated:false,profile:state.profile}),profile:true,phone:state.context.loginPhone||'',consents:state.context.loginConsents||{},error:state.error});else if(r==='activity-detail')html=activityDetail();else if(r==='recently-viewed')html=focusView('Recently viewed',renderRecentCars(),'',{cls:'saved-view'});else if(r==='saved')html=focusView('Your saved cars.',state.saved.size?`<div class="car-list" style="display:grid;gap:var(--spacing-12);margin-top:var(--spacing-20)">${currentInventory().filter(c=>visibleSaved().has(c.id)).map(c=>carCard(c)).join('')}</div>`:'<div class="empty"><h3>A little room for your favourites.</h3><p>Save a sample car from your search to find it here.</p></div>',footer(action('Explore cars','listings')),{cls:'saved-view',header:'back-only'});else if(r==='loading')html=focusView('',`<div class="empty"><div class="spinner" role="status" aria-label="Loading"></div><h3>${e(state.context.title)}</h3><p>Preparing an illustrative demo result.</p></div>`);else html=handoff();
 if(r==='profile-login'||r.startsWith('auth-'))queueMicrotask(()=>{disposeLogin=mountLoginSheet(app);});
 updatePersonaPanel();updateL1Links();const loanModeSelect=$('[name="buy-loan-demo"]');if(loanModeSelect)loanModeSelect.value=buyLoan.mode();updateHomepageVersionLabel(homepageVersion);studioConsole?.refresh();const buyVersionSelect=$('[name="buy-home-version"]');if(buyVersionSelect)buyVersionSelect.value=buyHomeVersion;const buyListingRoute=isBuyListingPage();
 const cardScope=buyListingRoute?'listing':cardReviewScope(r);
 const buyCardSurface=buyListingRoute||(r==='listings'&&Boolean(state.context.preferenceEntry||state.context.buyLoanEntry));
 const cardSettingsVisible=['listings','car-detail','cdp-panel','saved','recently-viewed','home','l1','cargpt','search','ai-search','comparison','retail-section'].includes(r);
 const cardSettings=$('#clp-display-settings'),cardSelect=$('[name="clp-card-family"]');
 cardSettings.hidden=!cardSettingsVisible;
 document.querySelector('.studio').classList.toggle('has-card-settings',cardSettingsVisible);
 cardSettings.querySelector('[data-card-scope]').textContent=cardScope==='listing'?'Listing results on CLP and Buy L1':cardScope==='contextual'?'Related and contextual car options':'Inventory and saved-car results';
 cardSettings.querySelector('.small-label').textContent=cardScope==='listing'?'LISTING DISPLAY':r==='car-detail'||r==='cdp-panel'?'DETAIL PAGE CARDS':'CAR CARD DISPLAY';
 cardSelect.setAttribute('aria-label',r==='listings'?'CLP card layout':r==='car-detail'||r==='cdp-panel'?'Detail page car card layout':'Car card layout');
 for(const option of cardSelect.querySelectorAll('[data-listing-only]'))option.hidden=option.disabled=cardScope!=='listing';
 for(const option of document.querySelectorAll('[data-buy-card-only]'))option.hidden=option.disabled=!buyCardSurface;
 cardSelect.value=buyCardSurface?getBuyCardFamily():getCardFamily(cardScope);
 studioConsole?.refresh();
 const hasBottomNav=['home','activity','showrooms','orders','garage','l1'].includes(r);
 if(!hasBottomNav){disposeBottomNavCarGPT?.();disposeBottomNavCarGPT=null;}
 app.classList.toggle('has-bottom-nav',hasBottomNav);
 // The onboarding stays mounted from one of its pages to the next, so they can move over each other.
 onboarding.leave(r);
 if(!onboarding.keeps(app,r))renderCoreMarkup(app,hasBottomNav?`<div class="bottom-nav-content">${html}</div>`:html,hasBottomNav?bottomNav()+(buyListingRoute?buyLoan.stickyMarkup():''):undefined);
 buyLoan.refresh();hydrateCarCards();serviceTop.mount(app);updateListingWishlistCount();const l1Input=app.querySelector('.l1-registration');if(l1Input)l1Input.value=state.l1Drafts?.[state.context.page||state.homeTab]||'';if(r==='l1'||(r==='home'&&state.homeTab!=='all')){buyHome.mount(app,getBuyCardFamily());setupBuyInlinePreferences();const homeFinance=app.querySelector('.bh-list > [data-buy-loan-slot]');if(homeFinance)buyLoan.mount(homeFinance);const scroll=$('#l1-scroll');if(scroll)scroll.scrollTop=state.context.scrollTop||0;if(r==='l1'){const url=new URL(location.href);url.searchParams.set('view',state.context.page==='all'?'l1-all':state.context.page);history.replaceState(null,'',url);}}onboarding.afterRender?.(app);sellDetails.afterRender(app);retail.afterRender?.(app);document.querySelector('.screen').classList.toggle('is-splash',r==='splash');for(const [cls,active] of [['is-onboarding',onboarding.owns(r)],['is-flow-home',r==='home'&&(state.homeTab==='all'||isIntentHomepage())],['is-flow-listing',r==='listings'&&sourceFlowRendered],['is-flow-search',false],['is-flow-detail',r==='car-detail'&&sourceFlowRendered],['is-flow-assistant',sourceFlow.snapshot().assistant]])document.querySelector('.screen').classList.toggle(cls,active);syncDeviceScale();if(r==='splash'&&document.documentElement.dataset.homepageVersionGate!=='open'){
  const splash=app.firstElementChild;
  const handoffWordmark=!state.context.onboardingPreview&&offersOnboardingLogin();
  disposeSplash=mountSplash(splash,()=>{
   if(state.route==='splash')finishStartupSplash(splash);
  },{handoffWordmark});
 }
 app.focus({preventScroll:true});disposeBottomNav=mountBottomNav(app,{presence:serviceTop.bar()});if(r==='car-detail'&&state.context.sellerSlider)mountSellerSlider();$('#announcement').textContent=r==='home'?'Your personalised homepage is ready':onboarding.title()||app.querySelector('h2')?.textContent||r;setupHome();if(sourceFlowRendered)sourceFlow.mount(r);if(state.context.scrollTop&&$('#page-scroll'))$('#page-scroll').scrollTop=state.context.scrollTop;disposeActivity=mountActivity(app);if(r==='cargpt'){if(!carGPTSession)carGPTSession=createCarGPTSession({city:state.profile.city||'Gurugram'});disposeCarGPT=mountCarGPT($('#cargpt-root'),{session:carGPTSession,bridge:{renderMarkup:renderCoreMarkup,continueJourney:continueCarGPTJourney,voiceToTextIcon:isIntentHomepage()?iconMarkup('keyboard'):'',entryMode:state.context.cargptEntryMode,textEntry:Boolean(state.context.searchFallback||state.context.queryEntry),initialQuery:state.context.initialQuery||'',saved:visibleSaved(),matches:showSearchResults,close:()=>{const {returnToBottomNav,cdpReturn,clpReturn,returnToSearch,returnFocus}=state.context;rememberCarGPTConversation();clearCarGPTSession();returnToBottomNav||cdpReturn||clpReturn||returnToSearch?back():go('listings');if(returnFocus)app.querySelector(returnFocus)?.focus({preventScroll:true});},save:requestCarSave,service:openSuggestedService,details:id=>go('car-detail',{id}),notice:toast,about:()=>toast('CarGPT C3 web adaptation. Dated Gurugram inventory; demo bookings only. Browser speech may process audio online.'),restart:restartCarGPT}});}if(r==='cargpt'){delete state.context.initialQuery;delete state.context.cargptEntryMode;}similar.mount(app);discovery.afterRender(app);watchCDPStorySection();
 if(r==='video-tour'&&state.context.videoTourSession)disposeVideoTour=mountVideoTourFeed($('#video-tour-root'),{session:state.context.videoTourSession,renderMarkup:renderCoreMarkup,onClose:closeVideoTour,onDetails:showTourCarDetails});
 if(r==='car-detail'&&currentCDPCar())disposeTourCarousel=mountTourCarousel(app,{index:state.context.galleryIndex||0,onIndex:index=>{state.context.galleryIndex=index;rerenderCDP();}});
 if(hasBottomNav&&!disposeBottomNavCarGPT)disposeBottomNavCarGPT=mountCarGPTDiscovery(app.querySelector('.bottom-nav-9177'));
 disposeCarGPTDiscovery=mountCarGPTDiscovery(app,{excludeBottomNav:true});
 if(r==='search'||r==='ai-search')mountSearch($('#unified-search-root'),{mountOrb:mountCarGPTDiscovery,...(aiSearchEnabled()?{loadEngine:loadSearchEngine,runEngine:runSearchEngine,refineEngine:applySearchRefinement,legacyFilters:legacySearchFilters,hydrateCards:hydrateCarCards}:{}),inventoryReady:async()=>{await loadDemoInventory();await loadInventory();},spoken:searchAcknowledgement,profile:visibleProfile(state.profile),saved:visibleSaved(),scenario:()=>state.scenario,voice:()=>go('voice'),close:back,service:openSuggestedService,car:(id,city)=>{retail.visit(id);go('car-detail',{id,searchCity:city});},save:id=>requestCarSave(id,!visibleSaved().has(id)),book:id=>booking.start('test-drive',id),initialQuery:state.context.searchQuery||state.context.voiceQuery,draftQuery:state.context.contextualSearchDraft,draftCity:state.context.contextualSearchCity,onDraft:value=>{rememberBuyContext(state,'draft',value.trim()?{query:value,city:state.context.contextualSearchCity||state.profile.city}:null);saveSession();},entryKey:state.context.searchEntry,results:showSearchResults,conversation:continueSearchConversation,discover:route=>go(route),offer:car=>offerFor(car,state.retail.offer),applyHome:filters=>{const budget=filters.min===0&&filters.max===50?'any':`search:${filters.min}:${filters.max}`;state.profile={...state.profile,intent:'buy',model:'Any',seats:'Any',budget,body:filters.body,make:filters.model!=='Any'?filters.model:filters.make,fuel:filters.fuel,transmission:filters.transmission,city:filters.city};state.homeTab='buy';updateInspector();}});
 disposeMasthead=mountMastheadL2Scroll(app);
 if(r==='cdp-gallery')galleryController=mountCDPGallery(app,{selected:state.context.galleryCategory||'gallery',scrollTop:state.context.scrollTop,onCategory:value=>{state.context.galleryCategory=value;}});
 disposeContextualCards=mountContextualCards(app,{index:state.context.contextualIndex||0,onChange:index=>{state.context.contextualIndex=index;saveSession();}});
 if(state.context.contextualFocus){
  const target=app.querySelector(`[data-contextual-case="${CSS.escape(state.context.contextualFocus)}"]`);
  if(target){target.focus({preventScroll:true});delete state.context.contextualFocus;}
 }
 const contextualControl=document.querySelector('[name="activity-demo"]');
 if(contextualControl)contextualControl.value=state.activityDemo||'';
 retail.mountChrome(app);if(r==='listings'&&state.context.videoRailScrollLeft)app.querySelector('.clp-video-rail')?.scrollTo({left:state.context.videoRailScrollLeft,behavior:'instant'});
 if(!app.querySelector('#service-top'))disposeServiceTabs=mountServiceTabs(app);
 buyHome.startOver();
 displayedRoute=r;displayedURL=location.href;saveSession();
 if(r==='intent'&&state.context.entryLocationPending){
  requestOnboardingLocation(locationPreference.read().city||INTENT_CURRENT_CITY,finishIntentLocation,finishIntentLocation,INTENT_CURRENT_CITY);
 }
}
function activityViewState(){const key=state.route==='account-activity'?'profile':'global';state.activityViews||={};return state.activityViews[key]||=( {service:'all',status:'progress'});}
function currentActivities(){if(!state.buyerAuthenticated)return [];const live=activityRecords({...state,activityCars:ALL_DEMO_CARS,activityDemo:''},contextualCases({...state,persona:'returning',buyerAuthenticated:true,activityDemo:''},{cars:ALL_DEMO_CARS,summary:profileLine,includeHistory:false}));const records=new Map((state.activityHistory||[]).map(r=>[r.id,r]));for(const record of live){if(record.caseId?.startsWith('sell-'))for(const [id,old] of records)if(old.caseId?.startsWith('sell-')&&old.subtitle===record.subtitle&&id!==record.id)records.delete(id);records.set(record.id,record);}state.activityHistory=[...records.values()];return [...state.activityHistory.map(r=>({...r,archived:!live.some(x=>x.id===r.id)})),...demoActivityRecords(state.activityDemo)].sort((a,b)=>b.updatedAt-a.updatedAt);}
function renderRecentCars(){const inv=currentInventory();const seen=[...new Set(state.retail.visited||[])].map(id=>inv.find(c=>c.id===id)||ALL_DEMO_CARS.find(c=>c.id===id)).filter(Boolean);return seen.length?`<div class="car-list">${seen.map(c=>carCard(c)).join('')}</div>`:'<div class="empty"><h3>No recently viewed cars</h3><p>Cars you view will appear here.</p><button type="button" class="primary" data-action="listings">Browse cars</button></div>';}
function activityDetail(){const record=currentActivities().find(r=>r.id===state.context.activityId)||ACTIVITY_CASES.flatMap((_,index)=>demoActivityRecords(String(index))).find(r=>r.id===state.context.activityId)||demoContextRecord(state.context.activityId);return focusView(record?.serviceLabel||'Activity',record?`<p class="subcopy">${e(record.detail)}</p><dl class="result-summary"><div><dt>Reference</dt><dd>${e(record.reference)}</dd></div><div><dt>Status</dt><dd>${e(record.statusLabel)}</dd></div>${record.amountDisplay?`<div><dt>${e(record.amountLabel)}</dt><dd>${e(record.amountDisplay)}</dd></div>`:''}</dl><p class="field-hint">${record.demo?'Synthetic example. ':''}This prototype does not connect to live orders, reports, payments or refunds. No document or transaction is generated.</p>`:'<p class="subcopy">This activity is no longer available in this session.</p>',footer(action('Back to activity','back')));}
function contextualListing(id){
 const car=ALL_DEMO_CARS.find(car=>car.id===id);
 if(car)return {id:car.id,name:[car.make,car.model,car.variant].filter(Boolean).join(' '),price:car.price,body:car.body,
  transmission:car.transmission,fuel:car.fuel,city:car.city};
}
function contextualFilterLabel(profile={},extra={}){
 return [...new Set([profileLine(profile),extra.models?.join(', '),profile.city].filter(Boolean))].join(' · ')||'Your last applied filters';
}
function saveBookingProgress(){
 const draft=booking.snapshotDraft(state.route);
 if(!draft)return;
 const confirmed=state.retail.booking;
 rememberBuyContext(state,'bookingDraft',confirmed?.car===draft.car&&['booked','callback'].includes(confirmed.status)?null:draft);
}
function saveContextualPosition(){
 saveBookingProgress();
 if(!state.buyerAuthenticated)return;
 const d=state.journeyActivity?.discovery, latest=d?.searches?.[0];
 const scrollTop=app.querySelector('#page-scroll')?.scrollTop||0;
 if(state.route==='listings'&&latest&&state.context.searchMeta?.query===latest.query)latest.scrollTop=scrollTop;
 if(state.route==='car-detail'){
  const item=contextualListing(state.context.id);
  if(item)rememberBuyContext(state,'viewedCar',{...item,scrollTop});
 }
}
function contextualSearchEditor(query,city){
 return go('search',{contextualSearchDraft:query,contextualSearchCity:city,searchEntry:crypto.randomUUID()});
}
function contextualResults(snapshot,{city,edit=false,draft}={}){
 const source=snapshot||draft?.baseline;
 if(!source?.profile)return;
 const profile=structuredClone(source.profile);
 if(city)profile.city=city;
 if(source.extra)profile.clpFilters=structuredClone(source.extra);
 const searchMeta=source.meta?structuredClone(source.meta):undefined;
 if(city&&searchMeta){
  delete searchMeta.engine;
  searchMeta.city=city;
  if(searchMeta.filters)searchMeta.filters.city=city;
 }
 state.retail.clp={...(source.clp||{}),...(source.seller?{seller:source.seller}:{}),...(source.sort?{sort:source.sort}:{}),layout:source.clp?.layout||'list'};
 state.retail.emiActive=!!source.emiActive;
 go('listings',{searchProfile:profile,searchMeta,legacyComposition:true,contextualResume:true,scrollTop:source.scrollTop||0});
 if(edit)retail.openClpModal(draft?.selected||'makeModel',draft);
}
function contextualDestinationView(route){
 if(!state.buyerAuthenticated)return '';
 if(route==='contextual-search-history'){
  const searches=state.context.searches||[];
  return focusView('Recent car searches',`<div class="options">${searches.map(({query,profile},i)=>choice(query,'contextual-search-choice',String(i),profile?.city)).join('')}</div>`);
 }
 if(route==='contextual-review-city'){
  const {snapshot,city}=state.context;
  const cities=[...new Set([snapshot?.profile?.city,city].filter(Boolean))];
  return focusView('Where would you like to look?',`<div class="options">${cities.map(name=>choice(name,'contextual-city-choice',name)).join('')}</div>`);
 }
 if(route==='contextual-similar'){
  if(inventoryStatus!=='ready')return focusView('Similar cars',inventoryStatusMarkup());
  const listing=state.context.listing;
  const candidates=ALL_DEMO_CARS.filter(car=>car.id!==listing?.id&&car.city===listing?.city);
  const ranked=candidates.map(car=>({car,score:Number(car.body===listing.body)*3+Number(car.fuel===listing.fuel)+Number(car.transmission===listing.transmission)}))
   .sort((a,b)=>b.score-a.score||Math.abs(a.car.price-listing.price)-Math.abs(b.car.price-listing.price)).slice(0,6);
  return focusView('Similar cars',`<p class="subcopy">${e(listing?.city)} · Alternatives to ${e(listing?.name)}</p>${ranked.length?`<div class="car-list">${ranked.map(({car})=>carCard(car)).join('')}</div>`:'<p class="subcopy">There are no similar cars in this city right now.</p>'}`);
 }
 return '';
}
function resumeDiscovery(resume){
 switch(resume.type){
  case 'results':return contextualResults(resume);
  case 'search-draft':case 'edit-search':return contextualSearchEditor(resume.query,resume.city||resume.profile?.city);
  case 'search-history':return go('contextual-search-history',{searches:resume.searches});
  case 'filter-draft':return contextualResults(resume.snapshot,{edit:true,draft:resume.draft});
  case 'edit-filters':return contextualResults(resume.snapshot,{edit:true});
  case 'review-city':return go('contextual-review-city',resume);
  case 'listing':
   if(!contextualListing(resume.id))return;
   retail.visit(resume.id);
   return go('car-detail',{id:resume.id,scrollTop:resume.scrollTop});
  case 'wishlist':return go('saved');
  case 'recent':return go('recently-viewed');
  case 'similar':return go('contextual-similar',{listing:resume.listing});
  case 'booking-draft':return booking.resumeDraft(resume.draft);
 }
}
function resumeJourney(id){
 if(!state.buyerAuthenticated)return;
 const selected=currentContextualCases().find(item=>item.id===id);
 const demo=!selected&&state.persona==='returning'&&state.activityDemo==='overview'&&demoContextRecord(id);
 if(!selected&&!demo)return;
 state.context.contextualFocus=id;
 if(demo||['example','activity'].includes(selected.action))return go('activity-detail',{activityId:selected?.record.id||demo.id});
 if(selected.action==='discovery')return resumeDiscovery(selected.resume);
 if(selected.action==='booking')return go('appointment-thank-you',selected.funnel==='sell'?{contextualReturn:'sell'}:{});
}
function setupHome(){if(sourceFlowRendered)return;const root=$('#home-view');if(!root||root.classList.contains('l1-home'))return;homeDeck=mountHomeDeck(root,{initial:homeDeckTab===state.homeTab?homeDeckIndex:0,onChange:index=>{homeDeckTab=state.homeTab;homeDeckIndex=index;}});}
const NO_LOCATION_TRIGGER_PAGES=['loans','checks','challan','insurance'];
function openService(service,context={}){
 if(service==='New cars'){state.profile.intent='buy';state.homeTab='buy';return go('new-cars');}
 if(NO_LOCATION_TRIGGER_PAGES.includes(state.context.page||state.homeTab))return showService(service,context);
 return beginServiceLocation(()=>showService(service,context));
}
function showService(s,context){if(s==='Used-car loan'){state.profile.intent='loans';state.homeTab='loans';state.onboardingTask=s;state.consent=false;return go('loan-profile');}state.serviceFamily=catalogs[state.homeTab]?.items.some(([label])=>label===s)?state.homeTab:state.serviceFamily;state.service=s;state.error='';if(['Sell my car','Car valuation','Exchange my car'].includes(s)){state.profile.intent='sell';return go('sell-entry');}if(s==='Used cars')return showBuyPreferences();if(s==='Check challans'){state.profile.intent='ownership';state.homeTab='ownership';return go('challan-entry');}go('service-entry',context);}
function setSelection(key,value){state.draft[key]=value;const active=document.activeElement;const act=active?.dataset.action;render();if(act){const selected=[...app.querySelectorAll('[data-action]')].find(n=>n.dataset.action===act&&n.dataset.value===value);selected?.focus({preventScroll:true});}}
function lookup(kind,fromHome=false){const input=app.querySelector('input[name="registration"]');if(input)state.vehicle.registration=normalizeRegistration(input.value);if(!validRegistration(state.vehicle.registration)&&!(kind==='sell'&&onboarding.acceptsRegistration(state.vehicle.registration)))return fail('Enter a valid sample vehicle number, for example DL 01 AB 1234.');if(kind==='sell'){if(!state.onboarding&&requireLogin({kind:'sell-lookup'}))return;if(state.scenario!=='success')return loading('Finding your car…','sell-failed');state.vehicle={...state.vehicle,manualDetails:false,kmLabel:'',make:'Honda',model:'City',year:'2020',variant:'Mid',km:'35000',city:state.profile.city};state.profile.intent='sell';return go('sell-valuation');}if(!state.onboarding&&requireLogin({kind:'challan-lookup',fromHome}))return;state.profile.intent='ownership';go('loading',{title:'Checking your vehicle…'});busyTimer=setTimeout(()=>go('challan-result',{result:state.scenario},true),650);}
document.addEventListener('click',ev=>{const n=ev.target.closest('[data-action]');if(!n||n.disabled)return;const a=n.dataset.action,v=n.dataset.value||'';
 if(a==='choose-homepage-version')return showHomepageVersionPicker();if(a==='homepage-version-back'){ev.preventDefault();return history.back();}if(a==='homepage-version-continue')return;
 if(buyLoan.handle(a,n))return;
 // Buy home's Edit preferences drafts on the preferences screen: Back discards, Explore commits.
 if(a==='bd-edit')return onboarding.start(true,state.context.searchProfile||state.profile);
 if(a==='buy-home-preferences-start')return openBuyHomePreferences(ev.target.closest('button')||n);
 if(a==='retail-inline-widget-choice'&&buyPreferenceVariant==='inline'&&n.closest('#buy-home-root')){
  const key=v.split(':')[0];
  state.context.buyInlineSteps=preferenceAnsweredInListing(state.context.buyInlineSteps||firstPreferenceStep(),key);
  state.context.buyInlinePending=null;
 }

 if(discovery.handle(a,v))return;
 if(sourceFlowRendered&&a==='listings')return go('listings');
 if(a==='sell-manual')return startManualSell();
 if(a==='home-fastag')return beginServiceLocation(()=>sourceFlow.handle(a,v,n,ev));
 if(((sourceFlowRendered||a.startsWith('flow-')||a.startsWith('home-'))&&sourceFlow.handle(a,v,n,ev))||sellDetails.handle(a,v)||onboarding.handle(a,v)||booking.handle(a,v)||retail.handle(a,v))return;
 switch(a){
 case 'inventory-retry':return loadInventory();
 case 'cdp-detail-retry':{const car=currentCDPCar();if(state.route!=='car-detail'||!car||car.detailLoading)return;car.detailError=false;return rerenderCDP();}
 case 'l1-page':if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;ev.preventDefault();if(v==='ownership'){state.homeTab=v;return go('home');}return n.closest('#service-top')?serviceTop.openTab(scrollTop=>openL1Page(v,false,{scrollTop})):openL1Page(v);
 case 'l1-task':return l1Task(v);
 case 'flow-entry':if(ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;ev.preventDefault();return openFlowEntry(v,n.dataset.locationOrder);case 'persona':return choosePersona(v);case 'contextual-resume':return resumeJourney(v);
 case 'contextual-search-choice':return contextualResults(state.context.searches?.[Number(v)]);
 case 'contextual-city-choice':if(![state.context.snapshot?.profile?.city,state.context.city].includes(v))return;return contextualResults(state.context.snapshot,{city:v});
 case 'back':return back();case 'home':if(state.onboarding)return completeOnboarding();return go('home');case 'start':return startExperience();case 'intent-page':state.onboarding=true;return go('intent');case 'guest':case 'request-location':if(state.route==='intent')state.profile={...initialProfile(),city:state.profile.city};return completeOnboarding();case 'complete-onboarding':return completeOnboarding();case 'intent-skip':return skipIntentOnboarding();case 'intent':return startIntent(v);
 case 'preset':state.onboarding=false;state.homeTab=landingBucket(v);state.profile.intent=landingBucket(v);if(v==='sell')state.vehicle={...state.vehicle,registration:'DL01AB1234',make:'Honda',model:'City',year:'2020',variant:'Mid',km:'35000',city:state.profile.city};return go('home');
 case 'ownership-family':return openOwnershipFamily(v);
 case 'directory':return go('directory');case 'directory-layout':state.directoryLayout=state.directoryLayout==='list'?'tiles':'list';return render();
 case 'category':if(v==='buy'||v==='sell'){return go('category',{family:v});}state.serviceFamily=v;return go('category',{family:v});case 'ownership':return go('category',{family:'ownership'});case 'service':return openService(v);
 case 'bottom-nav':if(v===state.route){garageTransition?.cancel();return;}if(v==='home'&&state.route==='garage')return go('home',{tab:'all',reviewEntry:true});return go(v,{reviewEntry:true});
 case 'showroom-cars':if(!CLP_FILTER_OPTIONS.filters.showrooms.options.some(option=>option.value===v))return;return go('listings',{searchProfile:{...state.profile,clpFilters:{...(state.retail.clp?.extra||{}),showrooms:[v]}}});
 case 'nav':{homeDeckIndex=0;homeDeckTab=v;const open=(more={})=>go('home',{tab:v,reviewEntry:true,...more});return n.closest('#service-top')?serviceTop.openTab(scrollTop=>open({scrollTop})):open();}
 case 'pick-budget':return setSelection('budget',v);case 'pick-body':return setSelection('body',toggleBody(state.draft.body,v));case 'pick-make':return setSelection('make',v);case 'pick-transmission':return setSelection('transmission',v);case 'pick-fuel':return setSelection('fuel',v);case 'buy-next':return go(v);case 'commit-buy':return commitBuy();case 'clear-preferences':state.draft.fuel='Any';state.draft.transmission='Any';return commitBuy();
 case 'edit-buy':discovery.reset();return onboarding.start(true);case 'city':case 'location':return openSharedLocation(n);
 case 'video-tour-open':return openVideoTour(v);
 case 'cdp-gallery-open':{go('cdp-gallery',{...state.context,galleryCategory:v,galleryOpener:v,scrollTop:0});if(v==='video'){app.querySelector('[data-action="cdp-gallery-category"][data-value="video"]')?.focus({preventScroll:true});return openVideoTour();}return;}
 case 'cdp-gallery-category':{galleryController?.select(v,{animate:v!=='video'});if(v==='video')return openVideoTour();return;}
 case 'cdp-gallery-photo':{const photos=getCDPGalleryPhotos(currentCDPCar());if(!photos.some(item=>item.id===v))return;photoPreview?.destroy();photoPreview=mountPhotoPreview(document.querySelector('.screen'),{items:photos,initialId:v,onClose:()=>{photoPreview=null;}});return;}
 case 'cdp-panel':return openCDPPanel(v);
 case 'cdp-gallery':state.context.galleryIndex=Number(v)||0;return rerenderCDP();
 case 'cdp-tab':state.context.galleryTab=v;if(state.route==='cdp-panel')state.context.panel='gallery';return rerenderCDP();
 case 'cdp-feature-tab':state.context.featureTab=v;return rerenderCDP();
 case 'cdp-ask':return openCarGPT(currentCDPCar()||defaultInventoryCar(),{cdpReturn:true},ev.detail?n:null);
 case 'cdp-cargpt-query':return openCarGPT(currentCDPCar()||defaultInventoryCar(),{cdpReturn:true,initialQuery:v},ev.detail?n:null);
 case 'cdp-share':{const url=new URL(location.href);url.search='?view=cdp'+(currentCDPCar()?'&car='+encodeURIComponent(currentCDPCar().id):'');if(navigator.clipboard?.writeText)navigator.clipboard.writeText(url.href).then(()=>toast('CDP link copied.')).catch(()=>toast('Open '+url.pathname+url.search+' to share this car.'));else toast('Open '+url.pathname+url.search+' to share this car.');return;}
 case 'cdp-test-drive-confirm':case 'cdp-reserve-confirm':state.context.panel=a==='cdp-test-drive-confirm'?'test-drive-result':'reserve-result';return render();
 case 'browse-make':state.profile={...state.profile,make:v,model:'Any'};state.retail.filtersOpen=true;retail.persist();return go('listings');
 case 'listings':return go('listings');case 'filters':state.retail.filtersOpen=true;return go('listings');case 'apply-filters':state.profile={...state.draft};return go('listings');case 'clear-filters':state.profile={...state.profile,budget:'any',body:'Any',make:'Any',model:'Any',seats:'Any',fuel:'Any',transmission:'Any',km:'Any'};return go('listings');case 'card-layout':state.cardLayout=state.cardLayout==='list'?'tile':'list';return render();case 'car':logSearchAction(currentSearchRequest(),'car',v);retail.visit(v);return go('car-detail',{id:v});case 'save-car':case 'save-detail':if(!requestCarSave(v,!visibleSaved().has(v)))return;{const pos=$('#page-scroll')?.scrollTop;render();if(pos)$('#page-scroll').scrollTop=pos;}return;
 case 'next-panel':case 'top':return;
 case 'reuse-sell-registration':{if(!state.buyerAuthenticated||(state.context.page||state.homeTab)!=='sell'||!validRegistration(v))return;state.l1Drafts??={};state.l1Drafts.sell=v;const input=app.querySelector('.l1-registration');if(input){input.value=v;input.removeAttribute('aria-invalid');input.focus();}saveSession();return;}case 'sell-entry':return openServiceForm('sell-entry');case 'home-sell':{const el=app.querySelector('[name="home-registration"]');state.vehicle.registration=normalizeRegistration(el?.value||'');if(validRegistration(state.vehicle.registration)&&!state.onboarding&&requireLogin({kind:'navigate',route:'sell-entry',context:{}}))return;return go('sell-entry');}case 'lookup-sell':return lookup('sell');
 case 'sell-next':{const r=state.route;if(r==='sell-manual'&&(!state.vehicle.make||!state.vehicle.model))return fail('Choose a make and model to continue.');if(r==='sell-year'&&(!state.vehicle.year||!state.vehicle.variant))return fail('Choose a year and variant to continue.');if(r==='sell-km'&&(!state.vehicle.km||Number(state.vehicle.km)<=0||Number(state.vehicle.km)>500000||!state.vehicle.city))return fail('Enter kilometres between 1 and 500,000 and choose a city.');return go(v);}
 case 'sell-details-done':if(!state.vehicle.make||!state.vehicle.model||!state.vehicle.year||!state.vehicle.variant)return fail('Complete your car details.');case 'sell-auth':return onboarding.enter({destination:'home',profile:{...state.profile,intent:'sell'}});case 'valuation':return go('sell-valuation');
 case 'home-challan':case 'lookup-challan':return lookup('challan',a==='home-challan');case 'challan-entry':return openServiceForm('challan-entry');case 'challan-handoff':state.service='Challan details';return go('handoff',{title:'Review the challan details.',copy:'The existing challan service would continue from here. No payment or official lookup is performed.',icon:3});
 case 'search':resetSearch();return go('search');
 case 'ai-search-service':{const service=state.context.searchMeta?.engine?.carServices.find(item=>item.route===v);if(service)return openSuggestedService(service.route,service.family);return;}
 case 'ai-search-discuss':{const meta=state.context.searchMeta;if(!meta?.engine)return;return continueSearchConversation({query:meta.query,filters:legacySearchFilters(meta.engine.filters,meta.city),engine:meta.engine,engineRequest:meta.engineRequest});}
 case 'clp-cargpt':return openCarGPT(null,{clpReturn:true,listingFilters:listingCarGPTFilters()},ev.detail?n:null);
 case 'clp-cargpt-query':{const filters=listingCarGPTFilters(true);return openCarGPT(null,{clpReturn:true,listingFilters:filters,...(n.dataset.unverified?{curatedSearch:{query:v,filters,unsupported:[v]}}:{initialQuery:v,queryEntry:true})},ev.detail?n:null);}
 case 'cargpt':return openCarGPT(v,{},ev.detail?n:null);
 case 'profile-activity':return go('account-activity');
 case 'activity-service':if(!HOME_SERVICE_TABS.some(([id])=>id===v))return;activityViewState().service=v;state.context.scrollTop=0;render();app.querySelector(`[data-action="activity-service"][data-value="${v}"]`)?.focus({preventScroll:true});return;
 case 'activity-status':if(!['progress','completed'].includes(v))return;activityViewState().status=v;state.context.scrollTop=0;render();app.querySelector(`[data-action="activity-status"][data-value="${v}"]`)?.focus({preventScroll:true});return;
 case 'activity-open':{const record=currentActivities().find(r=>r.id===v);if(!record)return;state.context.returnActivityFocus=v;if(record.demo||record.archived||record.bucket==='completed')return go('activity-detail',{activityId:v});return resumeJourney(record.caseId||record.id);}
 case 'profile-login':return go('profile-login',{loginOrigin:state.route,...(state.context.bookingPreview?{authIntent:{kind:'booking-preview',...state.context.bookingPreview}}:{}),...(state.route==='activity-detail'?{loginActivityId:state.context.activityId,loginActivityOrigin:state.context.activityOrigin}:{})});
 case 'profile-login-done':{const phone=app.querySelector('[name="profile-phone"]')?.value.trim()||'';state.context.loginPhone=phone;state.context.loginConsents={whatsapp:!!app.querySelector('[name=profile-whatsapp]')?.checked,addresses:!!app.querySelector('[name=profile-addresses]')?.checked};if(phone&&!/^\d{10}$/.test(phone)){fail('Enter a 10-digit sample number or leave it empty.');const input=app.querySelector('[name=profile-phone]');input?.setAttribute('aria-invalid','true');input?.focus();return;}return completeProfileLogin(phone);}
 case 'profile-login-close':case 'profile-login-skip':return dismissLogin();
 case 'profile-logout':return changeStudioLogin(false);
 case 'profile-support':return toast('Support is a prototype preview. No support request has been sent.');
 case 'profile-shortcut':if(v==='support')return toast('Support is a prototype preview. No support request has been sent.');return go(v);
 case 'profile-recent':return go('recently-viewed');
 case 'profile-explore':if(v==='new')return go('new-cars');return go('home',{tab:v});
 case 'profile-resource':return go('handoff',{title:v,copy:'This destination is outside the current prototype. No request has been sent.',icon:0});
 case 'account':return go('account');case 'saved':return go('saved');case 'auth-bypass':return dismissLogin();case 'send-code':case 'verify-code':return completeLegacyLogin();case 'resend-code':return toast('Demo login is optional. No SMS sent.');case 'change-phone':return go('auth-phone');
 case 'loan-resume':return go('loan-offer');case 'loan-check':if(!state.consent)return fail('Select the sample-profile notice to continue.');if(requireServiceLogin('loan-check'))return;state.loanApproval={cap:20,demo:true};state.homeTab='loans';return onboarding.enter({destination:'loan-offer',profile:{...state.profile,intent:'loans'}});case 'loan-cars':state.loanApproval={cap:20,demo:true,active:true};state.profile={...initialProfile(),city:state.profile.city,intent:'loans'};state.homeTab='buy';state.onboarding=false;state.onboardingComplete=true;return go('listings');case 'credit-continue':if(!state.consent)return fail('Confirm the demo notice to continue.');if(requireServiceLogin('credit-continue'))return;state.authReturn='credit';state.service='Credit score';return go('handoff',{title:'Continue to your credit service.',copy:'Your credit task has been retained. No credit score or lending decision is simulated.',icon:4});case 'service-review':{const reg=app.querySelector('[name="registration"]');if(reg&&!validRegistration(state.context.serviceRegistration??state.vehicle.registration))return fail('Enter a valid sample vehicle number.');if(!state.profile.city)return fail('Choose a city to continue.');if(requireServiceLogin('service-review'))return;if(/PDI|inspection/.test(state.service)&&state.scenario!=='error')return booking.start('inspection');if(state.scenario==='error'){return go('handoff',{title:'This service is unavailable.',copy:'This is the selected demo error state. Your details stay in the current task. Go back to edit them or retry.',icon:5});}return go('service-review',Object.hasOwn(state.context,'serviceRegistration')?{serviceRegistration:state.context.serviceRegistration}:{});}case 'service-edit':return go('service-entry',Object.hasOwn(state.context,'serviceRegistration')?{serviceRegistration:state.context.serviceRegistration}:{});case 'service-handoff':if(requireServiceLogin('service-handoff'))return;return go('handoff',{title:state.service,icon:state.serviceFamily==='loans'?4:5});case 'car-handoff':return go('handoff',{title:'Take a closer look.',copy:'The car-detail and purchase service would continue here with verified stock, availability and next steps. No reservation or test drive has been submitted.',icon:0});
 case 'reset':homeDeckIndex=0;homeDeckTab=null;retail.reset();booking.reset();state.locationGranted=false;state.locationStepComplete=false;state.locationChoice='';state.guestLocation=false;resetSearch();Object.assign(state,{activityHistory:[],activityDemo:'',journeyActivity:{buy:null,sell:null},activityViews:{global:{service:'all',status:'progress'},profile:{service:'all',status:'progress'}},loginSkipped:false,buyerAuthenticated:studioLogin.resolve(),route:'splash',onboarding:true,homeTab:'all',lastServiceTab:null,onboardingTask:'',profile:initialProfile(),draft:initialProfile(),history:[],context:{},vehicle:{registration:'',make:'',model:'',year:'',variant:'',km:'',city:initialCity()},error:'',query:'',saved:new Set(),scenario:'success',consent:false});$('#scenario').value='success';return startExperience();
 }
});
document.addEventListener('input',ev=>{const n=ev.target;if(sellDetails.input(n)||discovery.input(n))return;if(n.name==='cdp-media-index'){state.context.galleryIndex=Number(n.value);rerenderCDP();app.querySelector('[name="cdp-media-index"]')?.focus({preventScroll:true});return;}if(sourceFlow.input(n))return;if(n.name==='cdp-downpayment'||n.name==='cdp-tenure'){state.context.financeTouched=true;state.context[n.name==='cdp-downpayment'?'downPayment':'tenure']=Number(n.value);updateCDPFinance();}retail.input(n);onboarding.input(n);booking.input(n);if(n.id==='make-search')renderCoreMarkup($('#make-options'),makeOptions(n.value));if(n.id==='directory-search')renderCoreMarkup($('#directory-results'),serviceRows(SERVICES.filter(s=>(s.label+' '+s.sub).toLowerCase().includes(n.value.toLowerCase()))));if(n.matches('.l1-registration')){state.l1Drafts??={};state.l1Drafts[state.context.page||state.homeTab]=normalizeRegistration(n.value);n.value=state.l1Drafts[state.context.page||state.homeTab];return;}if(n.name==='registration'){const value=normalizeRegistration(n.value);if(Object.hasOwn(state.context,'serviceRegistration'))state.context.serviceRegistration=value;else state.vehicle.registration=value;n.value=value;syncSellRegistrationAction();}if(n.name?.startsWith('vehicle-'))state.vehicle[n.name.slice(8)]=n.value;});
document.addEventListener('change',ev=>{const n=ev.target;if(sourceFlow.change(n))return;if(booking.change(n)||retail.change(n))return;if(n.id==='scenario')state.scenario=n.value;if(n.id==='credit-consent'||n.id==='loan-consent')state.consent=n.checked;if(n.name?.startsWith('vehicle-')){state.vehicle[n.name.slice(8)]=n.value;if(n.name==='vehicle-make')state.vehicle.model='';}if(n.name==='service-city')state.profile.city=n.value;if(n.name?.startsWith('filter-')){const key=n.name.slice(7);state.draft[key]=key==='budget'?BUDGETS.find(b=>b[1]===n.value)?.[0]||'any':n.value;if(key==='make')renderCoreMarkup(n.closest('label').querySelector('.make-field-label'),`Make${makeLogoMarkup(n.value)}`);}});
document.addEventListener('submit',ev=>{ev.preventDefault();if(ev.target.matches('[data-flow-search-form]'))sourceFlow.submit();});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!ev.defaultPrevented&&!app.querySelector('dialog[open],[role="dialog"]')&&!sourceFlow.snapshot().assistant&&(state.route!=='home'||isSellLanding())){ev.preventDefault();back();}});
function syncDeviceScale(){
 const screen=document.querySelector('.screen'),bounds=screen.getBoundingClientRect(),scale=bounds.width/360;
 const flowScale=bounds.width/(screen.classList.contains('is-flow-home')?375:360);
 const android=screen.closest('.studio')?.dataset.consoleDevice==='android';
 const statusHeight=screen.querySelector('.status-bar').getBoundingClientRect().height;
 const safeHeight=screen.querySelector('.home-indicator').getBoundingClientRect().height;
 screen.style.setProperty('--flow-status-height',(statusHeight?(android?statusHeight:44*flowScale):0)+'px');
 screen.style.setProperty('--flow-handle-height',(safeHeight?(android?safeHeight:34*flowScale):0)+'px');
 screen.style.setProperty('--home-native-top-inset',(statusHeight/(scale*.96))+'px');
 screen.style.setProperty('--home-native-top-space',(statusHeight/scale)+'px');
 screen.style.setProperty('--desktop-preview-unit',(1/scale)+'px');
 screen.style.setProperty('--home-native-bottom-inset',(safeHeight/scale)+'px');
 // One iOS point in the logical pixels of the page: the previewed phone is 393 (iPhone) or 412 (Android) points wide.
 screen.style.setProperty('--onboarding-point',(statusHeight?360/(android?412:393):1/scale)+'px');
 const edgeToEdge=screen.matches('.is-flow-home,.is-flow-listing,.is-onboarding')&&!app.querySelector('#service-top');
 const available=edgeToEdge?bounds.height:bounds.height-statusHeight;
 app.style.marginTop=edgeToEdge?'0px':(statusHeight/scale)+'px';
 app.style.zoom=String(scale);
 app.style.width='var(--prototype-logical-width)';
 app.style.height=(available/scale)+'px';
 app.style.flex='none';
 const home=$('#home-view');
 if(home)home.style.setProperty('--app-height',home.clientHeight+'px');
}
resizeObserver=new ResizeObserver(syncDeviceScale);
resizeObserver.observe(document.querySelector('.screen'));
syncDeviceScale();
// Public read-only snapshot for local acceptance tests, not a product integration.
function searchRankingPreferences(){
 return {profile:visibleProfile(state.profile),recentSearches:recentSearchRankingQueries(),savedCarIds:[...visibleSaved()]};
}
function visibleProfile(profile){const {name,phone,...preferences}=profile;return state.buyerAuthenticated?{...profile}:preferences;}
function discoverySnapshot(){const snapshot=discovery.snapshot();if(snapshot?.profile)snapshot.profile=visibleProfile(snapshot.profile);return snapshot;}
window.prototypeSnapshot=()=>({buyLoanOffer:buyLoan.offer(),homepageVersion,homepageIntent:state.homepageIntent,activityViews:structuredClone(state.activityViews),activityDemo:state.buyerAuthenticated?state.activityDemo:'',activities:currentActivities(),loginSkipped:state.loginSkipped,buyDiscovery:discoverySnapshot(),route:state.route,service:state.service,persona:state.persona,personaSource:state.personaSource,journeyActivity:state.buyerAuthenticated?structuredClone(state.journeyActivity):{buy:null,sell:null},contextualCases:state.buyerAuthenticated?contextualCases(state,{cars:ALL_DEMO_CARS}):[],retail:{visited:state.buyerAuthenticated?[...state.retail.visited]:[],compare:[...state.retail.compare],sort:state.retail.sort,booking:state.buyerAuthenticated?state.retail.booking:null,slotMode:state.retail.slotMode,emiActive:state.retail.emiActive},locationGranted:state.locationGranted,locationStepComplete:state.locationStepComplete,locationChoice:state.locationChoice,buyerAuthenticated:state.buyerAuthenticated,onboardingComplete:state.onboardingComplete,loanApproval:state.buyerAuthenticated?state.loanApproval:null,draft:visibleProfile(state.draft),onboardingState:onboarding.snapshot(),profile:visibleProfile(state.profile),homeTab:state.homeTab,lastServiceTab:state.lastServiceTab,onboarding:state.onboarding,onboardingTask:state.onboardingTask,matches:matches(state.profile).map(c=>c.id),homeOrder:homeOrder(state.homeTab),saved:[...visibleSaved()],vehicle:{...state.vehicle}});
for(const target of document.querySelectorAll('.intro,.inspector,[data-console-sidebar-toggle-mount]'))renderCoreMarkup(target,target.innerHTML);

$('[name="buy-preference-matching"]').value=flexibleBuyPreferences?'flexible':'strict';
const buyPreferenceSelect=$('[name="buy-preferences-variant"]');
buyPreferenceSelect.replaceChildren(...Array.from(buyPreferenceVariants,([value,{name}])=>new Option(name,value,false,value===buyPreferenceVariant)));
buyPreferenceSelect.addEventListener('change',()=>{
 const next=buyPreferenceSelect.value;
 if(!buyPreferenceVariants.has(next)||next===buyPreferenceVariant)return;
 buyPreferenceVariant=next;
 localStorage.setItem(BUY_PREFERENCES_VARIANT_KEY,next);
 if(buyHomeVersion==='cars'&&app.querySelector('[data-service-page="buy"]')){
  state.context.scrollTop=app.querySelector('#l1-scroll')?.scrollTop||0;
  render();
 }
});
syncArrivalVariant();
syncOnboardingLoanControls();
syncConsolePersonas=mountConsolePersonas($('[data-console-personas]'));
updatePersonaPanel();
studioConsole=mountStudioConsole($('.studio'),{
 read:()=>({...locationPreference.read(),authenticated:awaitingEntryLogin()?studioLogin.resolve():state.buyerAuthenticated}),
 changeLogin:changeStudioLogin,changePermission:changeLocationPermission,
 enhancePanel:panel=>renderCoreMarkup(panel,panel.innerHTML),
 syncDevice:syncDeviceScale,
 mountControlSwitch:mountConsoleSwitch,
 syncPersona:updatePersonaPanel,
});
window.carGPTPrototypeSnapshot=()=>carGPTSession?.snapshot()||null;
const l1Entry=new URLSearchParams(location.search).get('view');
function restorePreviewAccount(){
 try{
  const saved=JSON.parse(localStorage.getItem(SESSION_KEY));
  if(saved?.version!==2)return;
  state.buyerAuthenticated=studioLogin.resolve(saved.buyerAuthenticated===true);
  for(const key of ['activityHistory','activityViews','activityDemo','journeyActivity','loanApproval','accountVehicleDraft','guestVehicleDraft']){
   if(saved[key]!==undefined)state[key]=saved[key];
  }
  for(const key of ['name','phone'])if(typeof saved.profile?.[key]==='string')state.profile[key]=saved.profile[key];
  state.saved=new Set(saved.saved||[]);
  state.retail.visited=saved.retail?.visited||[];
  state.retail.booking=saved.retail?.booking||null;
  const account=saved.buyerAuthenticated||!saved.guestVehicleDraft?saved:saved.accountVehicleDraft;
  if(account&&!state.buyerAuthenticated)state.accountVehicleDraft={vehicle:account.vehicle,l1Drafts:account.l1Drafts};
  const draft=state.buyerAuthenticated?account:saved.guestVehicleDraft;
  if(draft?.vehicle)state.vehicle=draft.vehicle;
  if(draft?.l1Drafts)state.l1Drafts=draft.l1Drafts;
 }catch{}
}
if(['home','clp','cdp','cargpt','search','roadmap','onboarding','sell-entry','sell-details','sell-quote','booking','thank-you'].includes(l1Entry))restorePreviewAccount();

if(l1Entry==='sell-entry'){state.profile.intent='sell';go('sell-entry',{},true);}else if(l1Entry==='sell-details'){state.profile.intent='sell';go('sell-manual',{sellStep:'make'},true);}else if(l1Entry==='l1-all'||isL1Page(l1Entry)){restoreSession();openL1Page(l1Entry==='l1-all'?'all':l1Entry,true);}else if(new URLSearchParams(location.search).get('view')==='onboarding'){openFlowEntry('onboarding',({first:'before',last:'after'})[new URLSearchParams(location.search).get('location')]);}else if(new URLSearchParams(location.search).get('view')==='clp'){state.onboarding=false;const reviewCity=new URLSearchParams(location.search).get('city');if(reviewCity==='Any'||CITIES.includes(reviewCity)||normalizeLocationCity(reviewCity))state.profile.city=reviewCity;go('listings',{legacyComposition:true},true);}else if(new URLSearchParams(location.search).get('view')==='cdp'){state.onboarding=false;const id=new URLSearchParams(location.search).get('car');go('car-detail',{id:id||undefined,legacyComposition:true},true);}else if(l1Entry==='garage'){restoreSession();state.onboarding=false;go('garage',{reviewEntry:true},true);}else if(new URLSearchParams(location.search).get('view')==='cargpt'){state.onboarding=false;openCarGPT();}else if(l1Entry==='thank-you'){const params=new URLSearchParams(location.search),bookingKind=params.get('kind')==='inspection'?'inspection':'test-drive',car=params.get('car')||state.retail.bookingCar;state.onboarding=false;if(state.retail.booking)go('appointment-thank-you',{},true);else if(state.buyerAuthenticated)booking.preview(bookingKind,car);else go('appointment-thank-you',{bookingPreview:{bookingKind,car}},true);}else if(l1Entry==='sell-quote'){state.onboarding=false;go('sell-valuation',{previewVehicle:{year:'2018',make:'Maruti Suzuki',model:'Swift',variant:'VXI',city:'Gurugram'}},true);}else if(new URLSearchParams(location.search).get('view')==='booking'){state.onboarding=false;booking.start(new URLSearchParams(location.search).get('kind')==='inspection'?'inspection':'test-drive');}else if(new URLSearchParams(location.search).get('view')==='home'){if(isIntentHomepage())restoreSession();try{const saved=JSON.parse(localStorage.getItem(SESSION_KEY));state.buyDiscovery=saved?.buyDiscovery||null;if(saved?.version===2){state.locationChoice=saved.locationChoice||'';if(saved.locationChoice==='demo-current'&&!locationPreference.read().currentLocationUsed){const {city}=locationPreference.remember({city:saved.profile?.city,currentLocationUsed:true});if(city)state.profile.city=state.vehicle.city=city;}state.buyerAuthenticated=studioLogin.resolve(saved.buyerAuthenticated===true);if(typeof saved.profile?.name==='string')state.profile.name=saved.profile.name;if(typeof saved.profile?.phone==='string')state.profile.phone=saved.profile.phone;}}catch{}state.onboarding=false;go('home',{reviewEntry:true},true);}else if(['activity','profile','account-activity','profile-login','activity-detail','recently-viewed','saved','orders','retail-orders'].includes(l1Entry)){restoreActivityEntry(l1Entry);}else if(new URLSearchParams(location.search).get('view')==='search'){state.onboarding=false;go('search',{},true);}else if(new URLSearchParams(location.search).get('view')==='roadmap'){state.onboarding=false;go('roadmap',{},true);}else showStartupSplash();

if(document.documentElement.dataset.homepageVersionGate==='open')showHomepageVersionPicker({initial:true});

void loadInventory();

window.similarCarsSnapshot=()=>similar.snapshot();
window.searchPrototypeSnapshot=searchSnapshot;window.sourceFlowSnapshot=()=>{const snapshot=sourceFlow.snapshot();return {...snapshot,listingProfile:visibleProfile(snapshot.listingProfile)};};
document.addEventListener('touchstart',retail.touch,{passive:true});document.addEventListener('touchend',retail.touch,{passive:true});

for(const event of ['input','change','click'])document.addEventListener(event,()=>queueMicrotask(saveSession));
window.addEventListener('pagehide',saveSession);

document.addEventListener('change',event=>{const key=event.target.name?.replace('vehicle-','');if(state.route!=='sell-manual'||!['make','model','year','variant'].includes(key))return;const order=['make','model','year','variant'];state.vehicle[key]=event.target.value;for(const next of order.slice(order.indexOf(key)+1))state.vehicle[next]='';render();requestAnimationFrame(()=>app.querySelector(`[name="vehicle-${order[order.indexOf(key)+1]}"]`)?.focus());});

// The review console opts in to synthetic cards. Account data stays independent.
const contextualReviewControl=document.querySelector('[name="activity-demo"]');
if(contextualReviewControl){
 const group=(label,options)=>{
  const node=document.createElement('optgroup');node.label=label;
  for(const [value,text] of options)node.append(new Option(text,value));
  contextualReviewControl.append(node);
 };
 group('Appointments, alerts and Buy discovery',contextualReviewCases.map(({id,label})=>[`context:${id}`,`${id} · ${label}`]));
 group('Operational service cases',ACTIVITY_CASES.map(({bu,label},index)=>[String(index),`O${String(index+1).padStart(2,'0')} · ${bu} · ${label}`]));
 contextualReviewControl.value=state.activityDemo||'';
 contextualReviewControl.addEventListener('change',()=>{
  const value=contextualReviewControl.value;
  const preview=contextualReviewCases.find(({id})=>value===`context:${id}`);
  const record=/^\d+$/.test(value)?demoActivityRecords(value)[0]:null;
  if(value!==''&&value!=='overview'&&!preview&&!record)return;
  if(!state.buyerAuthenticated||state.persona!=='returning'){contextualReviewControl.value=state.activityDemo||'';toast('Choose the Returning user persona to review these cases.');return;}
  state.activityDemo=value;
  const page=preview?.id==='P08'?'all':preview?.page||record?.service||'all';
  go('home',{tab:page,contextualIndex:0,reviewEntry:true});
 });
}

app.addEventListener('submit',event=>{if(event.target.id==='legacy-login-form'){event.preventDefault();app.querySelector('[data-action=send-code]')?.click();}if(event.target.id==='profile-login-form'){event.preventDefault();app.querySelector('[data-action=profile-login-done]')?.click();}});
app.addEventListener('keydown',event=>{if(state.route.startsWith('auth-')&&event.key==='Enter'&&event.target.name==='phone'){event.preventDefault();app.querySelector('[data-action=send-code]')?.click();}if(state.route.startsWith('auth-')&&event.key==='Escape'){event.preventDefault();app.querySelector('[data-action=auth-bypass]')?.click();}if(state.route==='profile-login'&&event.key==='Enter'&&event.target.name==='profile-phone'){event.preventDefault();app.querySelector('[data-action=profile-login-done]')?.click();}if(state.route==='profile-login'&&event.key==='Escape'){event.preventDefault();app.querySelector('[data-action=profile-login-close]')?.click();}});
