import {runSearchEngine,logSearchAction} from './ai-search-runtime.js';
import {BUY_PREFERENCE_CARD_FAMILY,CAR_CARD_FAMILIES,getBuyCardFamily,getCardFamily,setBuyCardFamily,setCardFamily} from './car-card-settings.js';
import {CLP_FILTER_OPTIONS} from './clp-filter-options.js';
import {clpFilterChips,filterClpCars,listingSorts} from './clp-filters.js';
import {discoverDemoCars} from './demo-discovery.js';
import {tagsFirst} from './listing-order.js';
import {buyPreferenceAnswers,buyPreferenceMatches} from './buy-preferences.js';
import {withPreferenceAlternatives} from './preference-listings.js';
import {clpMarkup,setupClpAssurance,setupClpChrome,openClpFilterModal,listingWidgetOrder,INLINE_CHOICES,LISTING_PAGE_SIZE,observeListingEnd} from './ui/clp.js';
import {clpMarkup as mainClpMarkup} from './ui/clp-main.js';
import {carImage} from './car-card-adapter.js';
import {vehicleModelKey,makeKey} from './vehicle-models.js';
import {preferenceKmRange,preferenceKmLabel,homePriceBand,sameCity,ownershipLandingTab,landingBucket,ALL_DEMO_CARS,fuelSelection,fuelChoices,toggleFuel,makePicker,makeChoices,toggleMake,makeSelection,makeLabel,bodyChoices,toggleBody,bodyLabel,matches as exactMatches,searchMatches,CARS,BUDGETS,budgetLabel,profileLine} from './model.js';
import {TIMING,PRESETS,OPEN_FILTERS,applyPreset,filteredCars,monthlyPayment,affordableCars,similarCars,rankCars,SLOT_OPTIONS,offerFor,ROADMAP} from './roadmap-model.js';
export function createRoadmap({renderCoreMarkup,state:rootState,go:navigate,render,action,choice,field,select,footer,focusView,e,carCard,completeOnboarding,fail,toast,conversation,similar,searchPreferences,financeWidget='',showLoanBanner=()=>false,keepCompletedPreferences=()=>false,useBuyPreferenceQuestions=()=>false,updateBuyListingStyle=()=>false,onFilters,onFilterDraft,onVisit}){
 const state=new Proxy(rootState,{get(target,key){return key==='profile'&&target.context.searchProfile?target.context.searchProfile:target[key];},set(target,key,value){if(key==='profile'&&target.context.searchProfile)target.context.searchProfile=value;else target[key]=value;return true;}});
 const go=(route,context={},replace=false)=>navigate(route,{...(['listings','clp-category'].includes(route)&&state.context.searchProfile?{searchProfile:state.context.searchProfile,searchMeta:state.context.searchMeta,homePriceEntry:state.context.homePriceEntry,homeBrowseEntry:state.context.homeBrowseEntry,contextualResume:state.context.contextualResume}:{}),...context},replace);
 let disposeListingChrome,disposeClpModal,disposeClpPagination;
 function disposeChrome(){disposeClpModal?.();disposeClpModal=null;disposeListingChrome?.();disposeListingChrome=null;disposeClpPagination?.();disposeClpPagination=null;}
 function mountChrome(root){
  if(state.route==='listings'&&root.querySelector('.clp-source')){
   disposeChrome();
   disposeListingChrome=setupClpChrome(root);
  }
  mountClpPagination(root);
 }
 const makeQueries={};
 const r=()=>state.retail;
 const buyLoanCap=()=>state.profile.buyLoanBudget===state.profile.budget&&String(state.profile.budget).startsWith('search:0:')?Number(state.profile.budget.split(':').at(-1)):null;
 const loanApproval=()=>state.buyerAuthenticated&&state.loanApproval?.active?state.loanApproval:null;
 const car=()=>ALL_DEMO_CARS.find(c=>c.id===state.context.id)||CARS[0];
 const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
 const rows=values=>`<dl class="result-summary">${values.map(([k,v])=>`<div><dt>${e(k)}</dt><dd>${e(v)}</dd></div>`).join('')}</dl>`;
 const button=(label,act,v='',cls='chip',extra='')=>action(label,'retail-'+act,v,cls,extra);
 const notice=(title,copy)=>`<div class="notice"><strong>${e(title)}</strong>${e(copy)}</div>`;
 const sample='<p class="inline-note">Synthetic vehicle and sample information. Model illustrations are not photographs of these individual cars.</p>';
 const details=(title,body,foot='')=>focusView(title,body,foot,{cls:'retail-view'});
 function persist(){try{localStorage.setItem('cars24-retail-review-v1',JSON.stringify({profile:rootState.profile,onboardingTask:state.onboardingTask,saved:[...state.saved],visited:r().visited.slice(0,6),booking:r().booking,offer:r().offer,updated:Date.now()}));}catch{}}
 function restore(){try{const saved=JSON.parse(localStorage.getItem('cars24-retail-review-v1'));if(saved?.profile){r().previous=saved;}}catch{}}
 function restoreVisit(){const prev=r().previous;if(!prev)return toast('No previous discovery saved on this browser.');state.profile={...state.profile,...prev.profile};state.saved=new Set((prev.saved||[]).filter(id=>ALL_DEMO_CARS.some(c=>c.id===id)));r().visited=(prev.visited||[]).filter(id=>ALL_DEMO_CARS.some(c=>c.id===id));r().booking=prev.booking||null;if(prev.offer)r().offer=prev.offer;state.onboarding=false;state.onboardingTask=prev.onboardingTask||'';state.homeTab=state.profile.intent==='ownership'?ownershipLandingTab(state.onboardingTask):landingBucket(state.profile.intent||'all');go(state.homeTab==='ownership'?'garage':'home');}
 function reset(){try{localStorage.removeItem('cars24-retail-review-v1');}catch{}state.retail=freshRetail();}
 function visit(id){if(!state.buyerAuthenticated||!ALL_DEMO_CARS.some(c=>c.id===id))return;r().visited=[id,...r().visited.filter(x=>x!==id)].slice(0,6);onVisit?.(id);persist();}
 function commit(early=false){state.profile={...state.draft,intent:'buy'};state.homeTab='buy';persist();if(early){state.onboarding=false;state.history=[];go('listings');}else completeOnboarding();}
 function filterControls(forceOpen=false){const p=state.profile;return `<details class="retail-filter-editor" ${r().filtersOpen||forceOpen?'open':''}><summary>Edit selected filters</summary>${select('Budget','live-budget',[...new Set([budgetLabel(p.budget),...BUDGETS.map(b=>b[1])])],budgetLabel(p.budget))}<fieldset class="body-type-fieldset"><legend class="body-type-legend">Body types</legend>${bodyChoices(p.body,'retail-body-filter','')}</fieldset>${select('Transmission','live-transmission',['Any','Automatic','Manual'],p.transmission)}<fieldset class="body-type-fieldset"><legend class="body-type-legend">Fuel types</legend>${fuelChoices(p.fuel)}</fieldset><fieldset class="make-filter-fieldset"><legend class="body-type-legend">Makes</legend>${makePicker(p.make,makeQueries['filter-make-search']||'','filter-make-search','retail-make-filter','')}</fieldset>${select('Model','live-model',['Any',...new Set(CARS.filter(c=>!makeSelection(p.make).length||makeSelection(p.make).includes(c.make)).map(c=>c.model))],p.model||'Any')}${select('Seats','live-seats',['Any','5','7'],String(p.seats||'Any'))}${select('When are you planning to buy?','live-timing',TIMING,p.timing||'Just exploring')}${button('Clear all filters','clear','','text-btn')}</details>`;}
 function chips(){return `<div class="chips" aria-label="Selected filters">${Object.keys(OPEN_FILTERS).filter(k=>state.profile[k]&&state.profile[k]!=='Any'&&state.profile[k]!=='any').map(k=>button(`${k==='km'?preferenceKmLabel(state.profile.km):k==='budget'?budgetLabel(state.profile[k]):k==='body'?bodyLabel(state.profile.body):k==='make'?makeLabel(state.profile.make):k==='fuel'?fuelSelection(state.profile.fuel).join(' or '):Array.isArray(state.profile[k])?state.profile[k].join(' or '):state.profile[k]} ×`,'remove',k,'chip active',`aria-label="Remove ${e(k)} filter"`)).join('')||'<span class="inline-note">All cars · no filters selected</span>'}</div>`;}
 function price(c){const offer=offerFor(c,r().offer);return `<span class="car-price">${money(c.price*100000-(offer?.discount||0))} <small>demo price</small></span>${offer?`<span class="retail-offer">Sample offer · ${money(offer.discount)} off until ${new Date(offer.expires).toLocaleString('en-IN',{hour:'2-digit',minute:'2-digit',day:'numeric',month:'short'})}</span>`:''}`;}
 function card(c,recommended=false){return `<div class="retail-car">${carCard(c,recommended)}${offerFor(c,r().offer)?`<div class="retail-offer-card">${price(c)}${button('Offer conditions','section','promises','text-btn')}</div>`:''}<div class="retail-card-actions">${button(r().compare.includes(c.id)?'Remove comparison':'Compare','compare',c.id,'text-btn',`aria-pressed="${r().compare.includes(c.id)}"`)}${button('Video preview','video',c.id,'text-btn')}</div></div>`;}
 const clp=()=>state.context.buyListingFilterState||(r().clp||={seller:'all',sort:'recommended',layout:'list'});
 function sameClpOption(key,a,b){const norm=v=>String(v).toLowerCase().replace(/[^a-z0-9]/g,'');const canonical=v=>{if(key==='makes'){const brand=CLP_FILTER_OPTIONS.filters.makeModel.brands.find(item=>[item.value,...item.prototypeAliases||[]].some(alias=>norm(alias)===norm(v)));return norm(brand?.value||v);}if(key==='seats')return String(v).match(/\d+/)?.[0]||norm(v);return norm(v);};return canonical(a)===canonical(b);}
 const isBuyListing=()=>['home','l1'].includes(state.route)&&(state.context.page||state.homeTab)==='buy';
 const listingPage=()=>document.querySelector('#page-scroll,#l1-scroll');
 const clpExtra=()=>state.context.searchProfile?(state.context.searchProfile.clpFilters||={}):(clp().extra||={});
 function effectiveClpBudget(){const band=homePriceBand(state.profile.budget);const values=band?[band.min,band.max]:String(state.profile.budget).startsWith('search:')?state.profile.budget.split(':').slice(1).map(Number):(BUDGETS.find(b=>b[0]===state.profile.budget)||[]).slice(2);return values.length?{...(Number.isFinite(values[0])?{min:values[0]*100000}:{}),...(Number.isFinite(values[1])?{max:values[1]*100000}:{}),...(band?.maxExclusive?{maxExclusive:true}:{})}:{};}
 function renderClpEditor({scrollTarget}={}){
  const scroll=scrollTarget??(listingPage()?.scrollTop||0);
  const focused=document.activeElement, name=focused?.name, value=focused?.dataset?.value;
  const query=document.querySelector('[name="clp-brand-query"]')?.value||'';
  const toolbarScroll=document.querySelector('.clp-available-filters')?.scrollLeft||0;
  const expanded=[...document.querySelectorAll('.clp-filter-brand[open]')].map(node=>node.querySelector('input')?.dataset.value);
  state.context.scrollTop=scroll;render();
  const search=document.querySelector('[name="clp-brand-query"]');if(search&&query){search.value=query;search.dispatchEvent(new Event('input',{bubbles:true}));}
  for(const node of document.querySelectorAll('.clp-filter-brand'))if(expanded.includes(node.querySelector('input')?.dataset.value))node.open=true;
  const target=name?document.querySelector(`[name="${CSS.escape(name)}"]`):value?document.querySelector(`[data-action="retail-clp-option"][data-value="${CSS.escape(value)}"]`):null;
  target?.focus({preventScroll:true});const page=listingPage();if(page)page.scrollTop=scroll;const toolbar=document.querySelector('.clp-available-filters');if(toolbar)toolbar.scrollLeft=toolbarScroll;
 }

 function clpDiscovery({limit=32,profile=state.profile,extra=clpExtra(),seller=clp().seller,sort=clp().sort,strict=Boolean(state.context.contextualResume),engine=state.context.searchMeta?.engine}={}){
  if(engine){
   const byId=new Map(ALL_DEMO_CARS.map(car=>[car.id,car]));
   const cohort=engine.results.filter(item=>!strict||!item.differences?.length).map(item=>byId.get(item.id)).filter(Boolean).filter(car=>
    (seller==='all'||car.seller===seller)&&(!r().emiActive||monthlyPayment(car.price*100000,r().emi.down,r().emi.rate,r().emi.months)<=r().emi.monthly));
   // The engine has already applied geographic and query constraints. The CLP's
   // controls may narrow that cohort without discarding widening or its ranking.
   const cars=filterClpCars(cohort,{profile:{...profile,city:'Any'},extra,catalog:CLP_FILTER_OPTIONS});
   if(listingSorts[sort])cars.sort(listingSorts[sort]);
   return {cars,mode:'original',notice:engine.notice};
  }
  if(state.context.buyPreferencesListing||state.context.buyLoanResults||profile.preferenceMatch==='any'){
   let cars=buyPreferenceMatches(ALL_DEMO_CARS,{profile,extra,seller}).filter(withinMeans);
   if(listingSorts[sort])cars=cars.sort(listingSorts[sort]);
   return {cars,mode:'original',notice:''};
  }
  const result=strict||state.context.searchMeta||state.context.homePriceEntry||state.context.homeBrowseEntry?{cars:(state.context.searchMeta?searchMatches(profile):exactMatches(profile,strict||state.context.homeBrowseEntry?ALL_DEMO_CARS:CARS)).filter(c=>seller==='all'||c.seller===seller).filter(c=>!r().emiActive||monthlyPayment(c.price*100000,r().emi.down,r().emi.rate,r().emi.months)<=r().emi.monthly),mode:'original',notice:''}:discoverDemoCars(profile,{seller:state.context.inlineSellerApplied?'all':seller,limit,accept:c=>(!r().emiActive||monthlyPayment(c.price*100000,r().emi.down,r().emi.rate,r().emi.months)<=r().emi.monthly)&&(!loanApproval()||c.price<=state.loanApproval.cap)&&filterClpCars([c],{extra,catalog:CLP_FILTER_OPTIONS}).length>0});if(state.context.inlineFiltersApplied&&seller!=='all')result.cars=result.cars.filter(c=>c.seller===seller);result.cars=filterClpCars(result.cars.filter(car=>!car.demoDifferences?.length),{extra:extra,catalog:CLP_FILTER_OPTIONS});const cap=buyLoanCap();if(cap!==null)result.cars=result.cars.filter(car=>car.price<=cap);if(loanApproval()){result.cars=result.cars.filter(c=>c.price<=state.loanApproval.cap);result.total=result.cars.length;}result.cars=listingSorts[sort]?result.cars.sort(listingSorts[sort]):rankCars(result.cars,r().sort,r().ranking,state.buyerAuthenticated?ALL_DEMO_CARS.find(c=>c.id===r().visited[0]):null);if(result.mode==='mixed')result.cars=[...result.cars.filter(c=>!c.demoDifferences?.length),...result.cars.filter(c=>c.demoDifferences?.length)];return result;}
 function similarSignature(layout=clp().layout){
  // Signing in can update account fields without changing the listing filters.
  const {name,phone,...preferences}=state.profile;
  return JSON.stringify({profile:preferences,extra:clpExtra(),seller:clp().seller,sort:clp().sort,layout,query:state.context.searchMeta?.query,loan:loanApproval()?.cap??null,emi:r().emiActive?r().emi:null});
 }
 function similarContext(){const cap=buyLoanCap(),stock=cap===null?ALL_DEMO_CARS:ALL_DEMO_CARS.filter(car=>car.price<=cap);return {allCars:stock,candidates:filterClpCars(stock,{profile:state.profile,extra:clpExtra(),catalog:CLP_FILTER_OPTIONS}).filter(c=>(clp().seller==='all'||c.seller===clp().seller)&&(!loanApproval()||c.price<=state.loanApproval.cap)&&(!r().emiActive||monthlyPayment(c.price*100000,r().emi.down,r().emi.rate,r().emi.months)<=r().emi.monthly))};}

 // Keep modal counts and search discovery exact; recommendations are a display fallback for saved buyer preferences.
 function preferenceDiscovery(options){
  const result=clpDiscovery({limit:Infinity});
  if(state.context.buyLoanResults&&!result.cars.length){
   const cap=buyLoanCap();
   const exact=buyPreferenceMatches(ALL_DEMO_CARS,{profile:{...state.profile,city:'Any'},extra:clpExtra(),seller:clp().seller}).filter(withinMeans);
   const alternatives=exact.length?exact:ALL_DEMO_CARS.filter(car=>car.price<=cap&&withinMeans(car));
   return {...result,cars:alternatives,mode:'alternatives',notice:exact.length?'Matching cars in other cities':'No exact matches · Showing other cars in this loan budget'};
  }
  if(buyLoanCap()!==null||state.context.buyPreferencesListing||result.cars.length||!ALL_DEMO_CARS.length||state.context.contextualResume||state.context.searchMeta||state.context.homePriceEntry||state.context.homeBrowseEntry||(options.firstTime&&state.context.inlineFiltersApplied))return result;
  return withPreferenceAlternatives(result,state.profile,{extra:clpExtra(),seller:clp().seller,additionalDifferences:car=>[
   ...(r().emiActive&&monthlyPayment(car.price*100000,r().emi.down,r().emi.rate,r().emi.months)>r().emi.monthly?['Above selected monthly EMI']:[]),
   ...(loanApproval()&&car.price>state.loanApproval.cap?['Above pre-approved budget']:[])
  ]});
 }
 function activeClpFilters(includeListingFilters=true){
  const active=Object.keys(OPEN_FILTERS).filter(k=>state.profile[k]&&state.profile[k]!=='Any'&&state.profile[k]!=='any').map(k=>[k,k==='km'?preferenceKmLabel(state.profile.km):k==='budget'?budgetLabel(state.profile[k]):k==='body'?bodyLabel(state.profile.body):k==='make'?makeLabel(state.profile.make):k==='fuel'?fuelSelection(state.profile.fuel).join(' or '):Array.isArray(state.profile[k])?state.profile[k].join(' or '):state.profile[k]]);
  for(const [key,value] of Object.entries(clpExtra())){const label=CLP_FILTER_OPTIONS.filters[{makes:'makeModel',models:'makeModel'}[key]||key]?.label||key;if(Array.isArray(value)&&value.length)active.push(['extra:'+key,`${label}: ${value.map(v=>String(v).split('::').at(-1)).join(', ')}`]);else if(key==='km'&&value?.max!=null&&value.min==null)active.push(['extra:km',`Up to ${Number(value.max).toLocaleString('en-IN')} km`]);else if(value&&!Array.isArray(value)&&(value.min!=null||value.max!=null))active.push(['extra:'+key,`${label}: ${key==='budget'?(value.min==null?'Any':money(value.min)):(value.min??'Any')}–${key==='budget'?(value.max==null?'Any':money(value.max)):(value.max??'Any')}`]);}
  if(clp().seller!=='all'&&includeListingFilters)active.push(['seller',clp().seller]);
  if(r().emiActive&&includeListingFilters)active.push(['emi','Monthly affordability']);
  return active;
 }
 const sortOptionsFor=cars=>CLP_FILTER_OPTIONS.sort.options.map(option=>({...option,disabled:option.value==='recently-added'&&(!cars.length||!cars.every(car=>car.addedAt))}));
 function clpToolbarControls(){
  const {layout,seller,sort}=clp();
  return {layout,sort,sortOptions:CLP_FILTER_OPTIONS.sort.options,filterChips:clpFilterChips({profile:state.profile,extra:clpExtra(),seller,catalog:CLP_FILTER_OPTIONS})};
 }

 const buyCardSurface=()=>isBuyListing()||Boolean(state.context.preferenceEntry||state.context.buyLoanEntry);
 const buyQuestionSurface=()=>(isBuyListing()&&useBuyPreferenceQuestions())||state.context.buyPreferencesListing;
 function buyWidgetChoices(){
  const answers={profile:state.profile,extra:clpExtra(),seller:clp().seller,sort:clp().sort};
  const stock=ALL_DEMO_CARS.filter(withinMeans);
  return Object.fromEntries(Object.entries(INLINE_CHOICES).map(([key,choices])=>[key,choices.filter(([value])=>{
   const next=key==='seller'?{...answers,seller:value}:buyPreferenceAnswers(answers,key,value,answers.profile.preferenceMatch==='any');
   return buyPreferenceMatches(stock,next).length>0;
  })]));
 }
 function currentWidgetOrder(ad,choices){
  const order=listingWidgetOrder({profile:state.profile,extra:clpExtra(),seller:clp().seller,engine:state.context.searchMeta?.engine,ad:ad&&!choices})
   .filter(key=>!choices?.[key]||choices[key].length>1);
  if(ad&&choices)order.splice(order[0]==='budget'?1:0,0,'ad');
  return order;
 }

 function otherCityCars(cars){
  const profile=state.profile,{seller,sort}=clp();
  const listed=new Set(cars.map(car=>car.id));
  const matches=filterClpCars(ALL_DEMO_CARS,{profile:{...profile,city:'Any'},extra:clpExtra(),catalog:CLP_FILTER_OPTIONS});
  const outside=matches.filter(car=>car.city&&!sameCity(car.city,profile.city)&&!listed.has(car.id)
   &&(seller==='all'||car.seller===seller)&&withinMeans(car));
  return listingSorts[sort]?outside.sort(listingSorts[sort]):rankCars(outside,r().sort,r().ranking,null);
 }

 function listings(options={}){const engine=state.context.searchMeta?.engine;const curated=state.context.curatedCollection,exact=!options.embedded&&(!!state.profile.preferenceListing||state.context.buyPreferencesListing||buyLoanCap()!==null),discovery=curated==='new'?(state.context.clpFiltersEdited?clpDiscovery({limit:Infinity}):{cars:[...ALL_DEMO_CARS],mode:'original'}):preferenceDiscovery(options);let cars=similar&&!engine?similar.prepare(discovery.cars,rootState.context,similarSignature()):discovery.cars;let moreSplit=null;
  // Padding short lists with other cars is confined to saved buyer-preference listings (USER-PREFERENCES-CLP-FALLBACK-BACK-2026-12-02); Search and home price entry stay exact.
  if(!state.context.contextualResume&&buyLoanCap()===null&&!curated&&(exact||options.embedded)&&!state.context.searchMeta&&!state.context.homePriceEntry&&!state.context.homeBrowseEntry&&!(options.firstTime&&state.context.inlineFiltersApplied)&&cars.length<6){const exactCars=cars.filter(car=>!car.demoDifferences?.length);const existing=new Set(exactCars.map(car=>car.id));moreSplit=exactCars.length;cars=[...exactCars,...ALL_DEMO_CARS.filter(car=>!existing.has(car.id)).slice(0,12)];}let curatedSplit=0,curatedGroups={};if(curated==='new'){const key=c=>`${makeKey(c.make)}|${vehicleModelKey(c.model)}`,featured=new Set((state.context.curatedOrder||[]).map(key));if(featured.size)cars=cars.filter(car=>featured.has(key(car)));}discovery.cars=cars;if(state.context.searchMeta&&!engine&&!state.context.contextualResume&&!state.context.clpFiltersEdited&&!cars.length)return '<div class="search-loading" role="status">Continuing with CarGPT…</div>';const active=activeClpFilters(!curated||state.context.clpFiltersEdited);// Recommended alternatives remain separate from exact-match counts.
  // Saved preferences list every exact match, or a labelled recommendation set when there are none.
  if(engine)active.unshift(...engine.chips.map(({key,label})=>['ai:'+key,label]));
  if(buyCardSurface()&&clp().sort==='recommended'&&!curated&&!engine){
   const isLocal=state.profile.preferenceMatch==='any'?undefined:car=>sameCity(car.city,state.profile.city);
   const split=moreSplit??cars.length;
   cars=[...tagsFirst(cars.slice(0,split),isLocal),...tagsFirst(cars.slice(split),isLocal)];
  }
  const resultCount=moreSplit??cars.length;
  const city=state.profile.city;
  const canBrowseOtherCities=state.route==='listings'&&city&&city!=='Any'&&!options.embedded&&!curated
   &&!state.context.searchMeta&&!state.context.contextualResume&&!state.context.homePriceEntry&&!state.context.homeBrowseEntry
   &&!state.context.buyLoanEntry&&buyLoanCap()===null&&moreSplit===null&&resultCount>0&&discovery.mode!=='alternatives';
  const otherCities=canBrowseOtherCities?otherCityCars(cars):[];
  const otherCitiesAt=otherCities.length?cars.length:null;
  if(otherCities.length)cars=[...cars,...otherCities];
  const pageKey=similarSignature('');
  if(state.context.clpPage?.key!==pageKey)state.context.clpPage={key:pageKey,limit:8};
  const visibleCount=engine?(state.context.aiVisibleCount||LISTING_PAGE_SIZE):state.context.clpPage.limit;
  const remainingCars=Math.max(0,cars.length-visibleCount);
  cars=cars.slice(0,visibleCount);
  const buyFinance=state.route==='listings'&&!curated&&!state.context.searchMeta&&!state.context.homePriceEntry&&!state.context.homeBrowseEntry&&!state.context.contextualResume;
  const ad=(options.embedded||buyFinance||state.context.preferenceEntry||state.context.buyLoanEntry)?financeWidget:'';
  const widgetChoices=buyQuestionSurface()?buyWidgetChoices():undefined;
  const financeWidgetFirst=!!state.context.buyLoanPreApproved||(!state.context.buyLoanResults&&showLoanBanner());
  const financeAtFirst=Boolean(ad&&(financeWidgetFirst||state.context.buyLoanEntry||loanApproval()));
  return (options.mainVersion?mainClpMarkup:clpMarkup)({...options,cars,discovery,resultCount,remainingCars,otherCitiesAt,moreSplit,curated,curatedSplit,curatedGroups,inlineOrder:curated||engine?[]:currentWidgetOrder(Boolean(ad)&&!financeAtFirst,widgetChoices),widgetChoices,extra:clpExtra(),loanApproval:loanApproval(),profile:state.profile,saved:state.buyerAuthenticated?state.saved:new Set(),seller:clp().seller,cardFamily:buyCardSurface()?getBuyCardFamily():getCardFamily('listing'),chips:active,searchMeta:state.context.searchMeta,...clpToolbarControls(),financeAtFirst,financeWidgetFirst,financeWidget:ad,filterEditor:''});}
 function loadMoreClp(button){
  const results=button?.closest('.clp-results');
  if(!results?.isConnected)return;
  const scroll=listingPage();
  const count=results.querySelectorAll('.clp-inventory > .clp-card').length;
  if(state.context.searchMeta?.engine)state.context.aiVisibleCount=count+LISTING_PAGE_SIZE;
  else state.context.clpPage.limit=count+LISTING_PAGE_SIZE;
  state.context.scrollTop=scroll?.scrollTop||0;
  state.context.videoRailScrollLeft=scroll?.querySelector('.clp-video-rail')?.scrollLeft||0;
  render();
 }
 function mountClpPagination(root){
  disposeClpPagination?.();
  const results=root.matches('.clp-results')?root:root.querySelector('.clp-results');
  const button=results?.querySelector('[data-listing-load-more]');
  disposeClpPagination=observeListingEnd(button,listingPage(),()=>loadMoreClp(button));
 }
 /** Takes over the answers of the filter sheet or of the Buy home page. */
 function applyClp({profile,extra,seller,sort}){state.profile=state.context.searchProfile?{...profile,clpFilters:extra}:profile;if(!state.context.searchProfile)clp().extra=extra;clp().seller=seller;clp().sort=sort;}
 function clearClp(){for(const key of Object.keys(clpExtra()))delete clpExtra()[key];clp().seller='all';state.profile={...state.profile,...OPEN_FILTERS,preferenceAnswers:keepCompletedPreferences()?state.profile.preferenceAnswers:[]};r().emiActive=false;if(isBuyListing()){state.context.buyInlineSteps=null;state.context.buyInlinePending=null;state.context.buyInlineDone=false;}onFilters?.(null);persist();}
 function removeClpFilter(key){
  if(key.startsWith('extra:'))delete clpExtra()[key.slice(6)];
  else if(key==='seller')clp().seller='all';
  else if(key==='emi')r().emiActive=false;
  else if(key in OPEN_FILTERS){
   if(!keepCompletedPreferences())state.profile.preferenceAnswers=(state.profile.preferenceAnswers||[]).filter(answer=>answer!==key);
   state.profile[key]=OPEN_FILTERS[key];
   if(key==='make')state.profile.model='Any';
  }
  saveContextualFilters({profile:state.profile,extra:clpExtra(),seller:clp().seller,sort:clp().sort});
  persist();
 }
 const withinMeans=car=>(!loanApproval()||car.price<=state.loanApproval.cap)&&(!r().emiActive||monthlyPayment(car.price*100000,r().emi.down,r().emi.rate,r().emi.months)<=r().emi.monthly);
 /** The Buy home page reads and writes the same answers as the listing and its filter sheet. */
 const buyHome={
  cars:()=>loanApproval()||r().emiActive?ALL_DEMO_CARS.filter(withinMeans):ALL_DEMO_CARS,
  read:()=>({profile:state.profile,extra:clpExtra(),seller:clp().seller,sort:clp().sort}),
  write:answers=>{applyClp(answers);saveContextualFilters(answers);persist();},
  clear:clearClp,
  removeFilter:removeClpFilter,
  toolbar:()=>({...clpToolbarControls(),chips:activeClpFilters()}),
  inlineOrder:choices=>currentWidgetOrder(Boolean(financeWidget),choices),
  widgetChoices:()=>buyQuestionSurface()?buyWidgetChoices():undefined,
  matching:(cars,{profile={},extra={},seller})=>seller?cars.filter(car=>car.seller===seller):filterClpCars(cars,{profile,extra,catalog:CLP_FILTER_OPTIONS})
 };
 function saveContextualFilters(answers){
  const {profile,extra,seller,sort}=answers;
  const exact=clpDiscovery({profile,extra,seller,sort,strict:true}).cars.filter(car=>!car.demoDifferences?.length).length;
  onFilters?.({profile,extra,seller,sort,exactCount:exact,meta:state.context.searchMeta,scrollTop:listingPage()?.scrollTop||0});
 }
 function openClpModal(selected='makeModel',initialDraft){
  disposeClpModal?.();
  const scroll=listingPage()?.scrollTop||0,root=document.querySelector('#app');
  const cars=clpDiscovery().cars;
  const baseline={profile:state.profile,extra:clpExtra(),seller:clp().seller,sort:clp().sort,meta:state.context.searchMeta,scrollTop:scroll};
  disposeClpModal=openClpFilterModal({root,renderMarkup:renderCoreMarkup,catalog:CLP_FILTER_OPTIONS,profile:state.profile,extra:clpExtra(),budget:state.profile.budget&&state.profile.budget!=='any'?effectiveClpBudget():{},seller:clp().seller,sort:clp().sort,selected,
   sortOptions:sortOptionsFor(cars),initialDraft,onDiscard:(value,group)=>onFilterDraft?.(value?{...value,selected:group,baseline}:null),
   countFor:draft=>clpDiscovery(draft).cars.length,
   onApply:({profile,extra,seller,sort})=>{const changed=JSON.stringify({profile,extra,seller})!==JSON.stringify({profile:state.profile,extra:clpExtra(),seller:clp().seller});if(changed&&state.context.searchMeta)state.context.searchMeta={...state.context.searchMeta,edited:true,answer:'Updated sample results for your selected filters.'};applyClp({profile,extra,seller,sort});saveContextualFilters({profile,extra,seller,sort});state.context.scrollTop=scroll;state.context.clpFiltersEdited=true;r().filtersOpen=false;persist();render();}
  });
 }

 let aiRefinement=0;
 async function updateEngineChips(keys){
  const context=state.context, meta=context.searchMeta;
  if(!meta?.engine)return;
  const request=++aiRefinement;
  // Track intent before awaiting so two quick removals are both retained.
  meta.pendingChips=[...new Set([...(meta.pendingChips||meta.removedChips),...keys])];
  const next=await runSearchEngine({query:meta.engineQuery,city:meta.city,removedChips:meta.pendingChips,telemetryId:meta.engineRequest,telemetryQuery:meta.query,previousResult:meta.engine,cityOverride:meta.cityOverride,...searchPreferences?.()});
  if(request!==aiRefinement||state.context!==context)return;
  if(!next){delete meta.pendingChips;toast('Could not refresh these results. Try again.');return;}
  const scroll=listingPage()?.scrollTop||0;
  logSearchAction(meta.engineRequest,'chips-removed',keys);
  state.context.searchMeta={...meta,removedChips:meta.pendingChips,pendingChips:undefined,engine:next};
  state.context.scrollTop=scroll;
  state.context.aiVisibleCount=24;
  state.context.clpFiltersEdited=true;
  render();
 }
 function clpCategory(){return details('Car category',`<div class="options">${[['all','All cars'],['Cars24 Owned Stock','Cars24 owned stock'],['Verified Direct Seller','Verified direct seller'],['Partner dealer','Partner dealers']].map(([id,label])=>choice(label,'retail-clp-category-pick',id,'',null,clp().seller===id)).join('')}</div>`);}
 function clpEmi(){const c=car();return details('EMI details',notice(c.emiMonthlyRupees?`EMI ₹${c.emiMonthlyRupees.toLocaleString('en-IN')}/mo`:'EMI unavailable','Displayed on the dated CARS24 listing. Loan amount, interest rate and tenure depend on the lender; check the source listing for current terms.')+`<p class="subcopy">${e(c.year)} ${e(c.model)}</p><a class="text-btn" href="${e(c.listingUrl)}" target="_blank" rel="noopener noreferrer">View listing on CARS24</a>`,footer(action('Back to cars','back','','text-btn')));}
 function clpBenefits(){return details('Return benefit information',notice('Check vehicle eligibility','The promotional artwork is from the supplied CLP design. Return and warranty eligibility depend on the specific vehicle and current CARS24 terms. Each card shows only the assurances recorded on its source listing.'),footer(action('Back to cars','back','','text-btn')));}
 function afterRender(root){if(root.matches('.clp-results'))mountClpPagination(root);document.querySelector('.screen')?.classList.toggle('is-clp',state.route==='listings');if(state.route!=='listings'&&!isBuyListing())return;if(state.context.searchMeta&&!state.context.searchMeta.engine&&!state.context.contextualResume&&!state.context.clpFiltersEdited&&!preferenceDiscovery({}).cars.length){const p={...state.profile},meta=state.context.searchMeta,[min,max]=String(p.budget).startsWith('search:')?p.budget.split(':').slice(1).map(Number):(BUDGETS.find(b=>b[0]===p.budget)||BUDGETS.at(-1)).slice(2);queueMicrotask(()=>{if(state.route==='listings'&&state.context.searchMeta===meta)conversation({query:meta.query,filters:{city:p.city,min,max,body:p.body,make:p.make,model:p.model,fuel:p.fuel,transmission:p.transmission},ai:meta.ai,need:meta.need});});return;}setupClpAssurance(root);document.fonts.ready.then(()=>{if(state.route==='listings'||isBuyListing())setupClpAssurance(root);});for(const card of root.querySelectorAll('.clp-card')){card.addEventListener('click',ev=>{if(ev.target.closest('button,a,input,select,.clp-assurance,car-card'))return;visit(card.dataset.carId);go('car-detail',{id:card.dataset.carId});});}}
 function detail(){const c=car(),ids=filteredCars(state.profile);const offer=offerFor(c,r().offer);return details('',`<div data-retail-swipe="true"><span class="demo-tag">CARS24 LISTING SNAPSHOT</span><div class="detail-hero"><img src="${e(carImage(c))}" alt="${e(c.model)} listing photo"></div><h2>${c.year} ${e(c.model)}</h2>${action('Ask CarGPT about this car','cargpt',c.id,'cargpt-entry')}<p class="inline-note"><a href="${e(c.listingUrl)}" target="_blank" rel="noopener noreferrer">View on CARS24</a> · Dated snapshot, checked ${e(c.fetchedAt)}. Check current price and availability on CARS24.</p><p class="subcopy">${e(c.seller)} · ${e(state.profile.city)}</p>${price(c)}${offer?button('Read sample offer conditions','section','promises','text-btn'):''}${rows([['Fuel',c.fuel],['Transmission',c.transmission],['Kilometres',c.km.toLocaleString('en-IN')],['Body type',c.body]])}${state.profile.timing==='Within a week'?notice('Looking to buy this week?','Explore sample test-drive times as your next step.'):''}${sample}<div class="retail-section"><h3>Take a closer look</h3><div class="options">${[['Gallery & condition','gallery'],['Walkaround video','video'],['Inspection summary','inspection'],['Features & specifications','specifications'],['Return, warranty & buyback','promises']].map(([l,id])=>choice(l,'retail-section',id)).join('')}</div></div><div class="retail-card-actions">${button('Previous car','adjacent','-1','secondary')}${button('Next car','adjacent','1','secondary')}</div><p class="inline-note">Swipe horizontally on the car to browse; buttons provide the same action. ${ids.length} cars in the filtered collection.</p></div>`,footer(button('Explore test-drive times','book',c.id,'primary'),action(state.saved.has(c.id)?'Remove from saved cars':'Save this sample car','save-detail',c.id,'text-btn')+button(r().compare.includes(c.id)?'Remove comparison':'Add to comparison','compare',c.id,'text-btn')+button('Back to matching cars','open','listings','text-btn')));}
 function section(){const c=car(),section=state.context.section||'specifications';const ret=button('Back to car','detail',c.id,'text-btn');
  if(section==='video')return details('Walk around this car.',notice('Video unavailable','A video of this specific sample vehicle has not been supplied. A listing photo cannot show its actual condition.')+`<div class="detail-hero"><img src="${e(carImage(c))}" alt="Model illustration only"></div><p class="inline-note">Retry stays on this vehicle until its actual footage is available.</p>`,footer(button('Retry video','retry-video',c.id,'secondary'),ret));
  if(section==='gallery')return details('Gallery & condition',`<div class="detail-hero"><img src="${e(carImage(c))}" alt="${e(c.model)} listing photo, not condition evidence"></div><p class="inline-note">Sample annotation interaction only. No actual vehicle-condition photos or report supplied.</p><div class="chips">${['Exterior · left door','Interior · driver seat','Wheels · front left'].map((l,i)=>button(l,'condition',String(i),'chip'+(r().condition===i?' active':''),`aria-pressed="${r().condition===i}"`)).join('')}</div>${notice(['Left door','Driver seat','Front-left wheel'][r().condition],['Sample scratch marker. A real listing needs a close-up linked to this location.','Sample wear marker. Severity and repair status require a verified report.','Sample scuff marker. No tyre or wheel assessment is established.'][r().condition])}`,footer(ret));
  if(section==='inspection')return details('Inspection summary',notice('Sample report structure','This is an illustrative summary, not an inspection of this vehicle.')+rows([['Checks covered','Mechanical, electrical, body and interior'],['Recorded issues','Sample: door scratch; condition photo pending'],['Repair status','Not supplied'],['Inspection date','Not supplied']])+`<details><summary>Read detailed sample report</summary><p>Mechanical: no verified results available.</p><p>Electrical: no verified results available.</p><p>Body/interior: example annotations shown in Gallery & condition.</p><p>Ask for the dated report and evidence before a purchase decision.</p></details>`,footer(button('View condition locations','section','gallery','secondary'),ret));
  if(section==='specifications')return details('Features & specifications',rows([['Model',c.model],['Model year',String(c.year)],['Body',c.body],['Transmission',c.transmission],['Fuel',c.fuel],['Odometer',c.km.toLocaleString('en-IN')+' km'],['Seats','5 · sample fixture'],['Equipment & trim','Not supplied; verify against the actual vehicle']])+sample,footer(ret));
  if(section==='ev')return details('EV details that matter',notice('EV category preview','This page demonstrates the EV-specific fields. The selected sample is not being represented as an electric car.')+rows([['Battery health','Verified report needed'],['Range','Test basis and verified range needed'],['Charging','Connector, AC/DC support and times needed'],['Battery warranty','Provider, term and exclusions needed']])+`<details><summary>What to check before choosing an EV</summary><p>Review the dated battery report, the basis of any range estimate, charging compatibility and applicable warranty documents.</p></details>`,footer(ret));
  return details('Know what applies',`<p class="subcopy">Review each promise separately. Warranty and servicing are different.</p>${[['Return','Return window, kilometres allowed and refund process'],['Warranty','Covered parts, term and claim process; servicing is separate'],['Assured buyback (ABB)','Eligibility, buyback calculation and required condition']].map(([t,desc])=>`<details class="retail-promise"><summary>${t}</summary><p>${desc}</p>${rows([['Coverage','Terms not supplied'],['Exclusions','Terms not supplied'],['Eligibility','Verify for this vehicle and seller'],['Charges','Not supplied'],['How to use','Request applicable terms before booking']])}</details>`).join('')}${offerFor(c,r().offer)?notice('Sample offer conditions',`${money(10000)} off this synthetic Nexon only, until ${new Date(r().offer.expires).toLocaleString('en-IN')}. Applied to the demo price before booking; no payment or real offer. Expired offers revert to the base demo price.`):notice('Offers','No active sample discount applies to this vehicle.')}`,footer(ret));
 }
 function emi(){const m=r().emi;return details('What fits each month?',`<p class="subcopy">Choose your monthly EMI and the down payment available.</p>${field('Monthly EMI (₹)','emi-monthly','15000',m.monthly,'number','min="1000" max="200000"')}${field('Down payment (₹)','emi-down','200000',m.down,'number','min="0" max="5000000"')}${field('Sample annual interest (%)','emi-rate','12',m.rate,'number','min="1" max="36" step="0.5"')}${select('Loan term (months)','emi-months',['24','36','48','60','72'],String(m.months))}${notice('Illustrative calculator','Uses a reducing-balance payment formula. Rates, fees and eligibility are not lender quotes; no credit score is retrieved. Cars costing less than the down payment are excluded.')}${r().message?`<p role="alert" class="error">${e(r().message)}</p>`:''}`,footer(button('Find cars within this EMI','emi-apply','','primary'),button('Browse without EMI','emi-off','','text-btn')));}
 function comparison(){const cars=ALL_DEMO_CARS.filter(c=>r().compare.includes(c.id));return details('Compare your choices',`<p class="subcopy">Choose up to three cars. Saved cars and comparison selections are separate.</p><div class="chips">${CARS.map(c=>button(c.model+' · '+c.id,'compare',c.id,'chip'+(r().compare.includes(c.id)?' active':''),`aria-pressed="${r().compare.includes(c.id)}"`)).join('')}</div>${cars.length?`<div class="retail-comparison">${cars.map(c=>`<section><h3>${e(c.model)}</h3>${rows([['Price',money(c.price*100000-(offerFor(c,r().offer)?.discount||0))],['Fuel',c.fuel],['Transmission',c.transmission],['Year',String(c.year)],['Kilometres',c.km.toLocaleString('en-IN')],['Condition','Report not supplied']])}${button('View car','detail',c.id,'secondary')}</section>`).join('')}</div>${notice('Trade-offs',compareCopy(cars))}`:notice('Start with two cars','Add cars from the listing or detail page to compare them here.')}<p class="inline-note">Only supplied fixture attributes are compared. No reliability, safety or condition advantage is inferred.</p>`,footer(button('Back to cars','open','listings','text-btn')));}
 function compareCopy(cars){if(cars.length<2)return 'Add another car to see meaningful differences.';const cheapest=[...cars].sort((a,b)=>a.price-b.price)[0],least=[...cars].sort((a,b)=>a.km-b.km)[0];return `${cheapest.model} has the lowest base demo price (${money(cheapest.price*100000)}). ${least.model} has the lowest sample odometer (${least.km.toLocaleString('en-IN')} km). ${new Set(cars.map(c=>c.transmission)).size>1?'Transmission differs; choose the driving experience you prefer.':'The selected cars share the same transmission.'}`;}
 function booking(){const c=ALL_DEMO_CARS.find(c=>c.id===r().bookingCar)||car(),m=r().slotMode;return details('Plan a test drive',`<h3>${e(c.model)}</h3>${price(c)}<p class="inline-note">Sample scheduling only. No real availability or booking service connected.</p><div class="options">${SLOT_OPTIONS[m].map(slot=>choice(slot,'retail-slot',slot,'',null,r().slot===slot)).join('')}</div>${r().message?`<p role="alert" class="error">${e(r().message)}</p>`:''}${notice('Visit location',state.profile.city+' · sample location; confirm with the real service')}`,footer(button(m==='No slots'?'Request a sample callback':'Review sample booking','booking-review','','primary'),button('Back to car','detail',c.id,'text-btn')));}
 function bookingReview(){const c=ALL_DEMO_CARS.find(c=>c.id===r().bookingCar)||CARS[0];return details('Review your test drive',rows([['Car',c.model],['City',state.profile.city],['Day',r().day],['Time',r().slot],['Demo price',money(c.price*100000-(offerFor(c,r().offer)?.discount||0))]])+notice('No payment or reservation','This confirms a local sample only. Price and offer eligibility are checked again when you confirm.'),footer(button('Confirm sample request','booking-confirm','','primary'),button('Change time','open','booking','text-btn')));}
 function orders(){const b=r().booking;return details('My Orders',b?rows([['Car',ALL_DEMO_CARS.find(c=>c.id===b.car)?.model||'Sample car'],['Status','Sample request saved locally'],['Day',b.day],['Time',b.slot],['Price at confirmation',money(b.price)]])+notice('Demo request only','No slot has been reserved. No contact details or payment have been sent.')+button('Change sample request','edit-booking','','secondary'):notice('No sample requests yet','Explore a car to review the test-drive journey.'),footer(button('Explore cars','open','listings','primary')));}
 function ranking(){return details('Recommended order',notice('Sorting scenario preview','These controls demonstrate potential context signals from the roadmap. They do not implement the production DS model. No actual device profile, credit score or acquisition channel is collected.')+select('Device scenario','rank-device',['Unspecified','Mobile','Desktop'],r().ranking.device)+select('Region scenario','rank-region',['Unspecified','City','Mixed'],r().ranking.region)+select('Channel scenario','rank-channel',['Unspecified','Organic','Finance'],r().ranking.channel)+select('Credit context scenario','rank-credit',['Not provided','Finance exploring'],r().ranking.credit)+`<p class="inline-note">The sample rule gives modest preference to automatics for Mobile, hatchbacks for City and lower-priced cars for Finance scenarios. Credit context never removes cars. Price sorts override these weights.</p>`,footer(button('See recommended cars','rank-apply','','primary')));}
 function resume(){const prev=r().previous;return details('Pick up where you left off',prev?notice('Discovery saved on this browser',profileLine(prev.profile))+rows([['Saved cars',String(prev.saved?.length||0)],['Recent car',ALL_DEMO_CARS.find(c=>c.id===prev.visited?.[0])?.model||'None yet']]):notice('A fresh start','Browse or save a car, then revisit this page or refresh to try the returning-user journey.'),footer(prev?button('Resume discovery','resume','','primary'):button('Explore cars','open','listings','primary'),action('Update my preferences','edit-buy','','text-btn')));}
 function voice(){return details('Tell us what you’re looking for',`<p class="subcopy">Try “Diesel automatic under 12 lakh”. You can edit the words before searching.</p>${field('Your requirements','voice-transcript','Describe your car',r().transcript)}<p role="status">${e(r().voiceStatus)}</p><p class="inline-note">Microphone access is requested only when you start. Your browser’s speech service may process the audio. If it is unavailable, type your requirements here.</p>`,footer(button(r().listening?'Stop listening':'Start microphone','microphone','','secondary'),button('Search these requirements','voice-search','','primary')));}
 function roadmap(){return details('Retail roadmap review',`<p class="subcopy">Updated Nov’26 · 21 items. Select a case to try it.</p><p class="inline-note">Connected interactions use synthetic data. Real evidence and production models remain dependencies. V → GT and GT → D are discovery items.</p><div class="options">${ROADMAP.map(([l,category,metric,destination,copy])=>choice(l,'retail-launch',destination,category+' · '+metric+' · '+copy)).join('')}</div>${select('Slot experiment (review control)','review-slots',['Current','Wider','No slots'],r().slotMode)}<label class="consent"><input type="checkbox" name="review-offer" ${r().offer.enabled?'checked':''}><span>Enable 24-hour sample Nexon offer</span></label><p class="inline-note">These are stakeholder controls, not customer settings.</p>`);}
 function research(){return details('Discovery before design',notice('V → GT and GT → D','The updated roadmap asks us to understand drop-offs and customer friction before defining product requirements.')+`<h3>Questions for discovery</h3><ul><li>Where do customers stop after a visit, and why?</li><li>What blocks the next purchase milestone?</li><li>Which documents, financing steps or delivery dependencies cause delays?</li><li>What evidence and events define GT and delivery completion?</li></ul><p class="inline-note">No funnel data, new operational flow or resolution is invented in this prototype.</p>`,footer(button('Back to roadmap','open','roadmap','secondary')));}
 function view(route){return ({listings,'clp-category':clpCategory,'clp-emi':clpEmi,'clp-benefits':clpBenefits, 'car-detail':detail,'retail-section':section,emi,comparison,booking,'booking-review':bookingReview,'retail-orders':orders,ranking,resume,voice,roadmap,research})[route]?.();}
 function adjacent(delta){const list=filteredCars(state.profile),index=list.findIndex(c=>c.id===state.context.id);if(!list.length)return toast('No matching cars. Change your filters.');const next=list[(Math.max(0,index)+delta+list.length)%list.length];visit(next.id);go('car-detail',{id:next.id},true);}
 function handle(a,v){if(!a.startsWith('retail-'))return false;const op=a.slice(7);r().message='';
  if(op==='clp-filters')openClpModal('makeModel');
  else if(op==='clp-filter-done')disposeClpModal?.();
  else if(op==='clp-filter')openClpModal(v);
  else if(op==='clp-sort')openClpModal('sort');
  else if(op==='inline-widget-choice'){
   const separator=v.indexOf(':'),key=v.slice(0,separator),value=v.slice(separator+1);
   if(!Object.hasOwn(INLINE_CHOICES,key)||!INLINE_CHOICES[key].some(([id])=>id===value))return true;
   if(buyQuestionSurface()&&!buyWidgetChoices()[key].some(([id])=>id===value))return true;
   const {profile,extra,seller,sort}=buyHome.read();
   const next={...profile},filters={...extra};
   let category=seller;
   if(key==='seller')category=value;
   else{
    delete filters[key==='make'?'makes':key];
    next[key]=value;
    if(key==='make'){next.model='Any';delete filters.models;}
    if(key==='budget')next.buyLoanBudget=null;
   }
   state.context.clpFiltersEdited=true;
   state.context.scrollTop=listingPage()?.scrollTop||0;
   if(!isBuyListing()&&!state.context.searchProfile)state.context.searchProfile=structuredClone(state.profile);
   applyClp({profile:next,extra:filters,seller:category,sort});
   if(state.context.searchMeta)state.context.searchMeta={...state.context.searchMeta,edited:true};
   if(isBuyListing())persist();
   render();
  }
  else if(op==='clp-inline'||op==='clp-inline-apply'){
   let picked;try{picked=JSON.parse(v);}catch{return true;}if(!picked||typeof picked!=='object'||Array.isArray(picked))return true;
   const extra=structuredClone(clpExtra()),nextProfile=structuredClone(state.profile),allowed=['makes','transmission','fuel','budget','body','seller','km'];
   const requested=op==='clp-inline'?{[picked.key]:['budget','km','seller'].includes(picked.key)?picked.value:[picked.value]}:picked;
   for(const [key,value]of Object.entries(requested)){
    if(!allowed.includes(key))continue;
    if(key==='seller'){if(!['Cars24 Owned Stock','Verified Direct Seller','Partner dealer'].includes(value))return true;continue;}
    if(key==='budget'){if(!Number.isFinite(value?.max)||![2,3,4,5,7,8,10,12,15,20].includes(value.max/100000))continue;extra.budget={max:value.max};nextProfile.budget='any';}
    else if(key==='km'){if(!Number.isFinite(value?.max)||![10000,20000,30000,50000].includes(value.max))continue;extra.km={max:value.max};nextProfile.km='Any';if(Array.isArray(nextProfile.preferenceAnswers))nextProfile.preferenceAnswers=nextProfile.preferenceAnswers.filter(k=>k!=='km');}
    else{const options=key==='makes'?CLP_FILTER_OPTIONS.filters.makeModel.brands:CLP_FILTER_OPTIONS.filters[key].options;const valid=Array.isArray(value)?value.filter(v=>options.some(o=>o.value===v)):[];if(!Array.isArray(value))continue;extra[key]=valid;const field=key==='makes'?'make':key;nextProfile[field]='Any';if(Array.isArray(nextProfile.preferenceAnswers))nextProfile.preferenceAnswers=nextProfile.preferenceAnswers.filter(k=>k!==field);if(key==='makes'){nextProfile.model='Any';extra.models=[];}}
   }
   const scroll=listingPage()?.scrollTop||0;
   if(requested.seller){clp().seller=requested.seller;state.context.inlineSellerApplied=true;}
   rootState.context.searchProfile={...nextProfile,clpFilters:extra};
   if(state.context.searchMeta)state.context.searchMeta={...state.context.searchMeta,edited:true};
   state.context.clpFiltersEdited=true;state.context.inlineFiltersApplied=true;state.context.scrollTop=scroll;render();
  }
  else if(op==='clp-option'){const [key,encoded]=v.split('|'),value=decodeURIComponent(encoded||'');const extra=clpExtra();const profileKey={makes:'make',models:'model'}[key]||key;const inherited=state.profile[profileKey];const current=extra[key]||(Array.isArray(inherited)?inherited:inherited&&inherited!=='Any'&&inherited!=='any'?[inherited]:[]);extra[key]=current.some(x=>sameClpOption(key,x,value))?current.filter(x=>!sameClpOption(key,x,value)):[...current,value];if(profileKey in OPEN_FILTERS)state.profile[profileKey]=OPEN_FILTERS[profileKey];if(key==='makes'){extra.models=[];state.profile.model='Any';}persist();renderClpEditor();}
  else if(op==='clp-seller'){clp().seller=v;render();}
  else if(op==='clp-category')openClpModal('category');
  else if(op==='clp-category-pick'){clp().seller=v;go('listings');}
  else if(op==='clp-layout'){clp().layout=clp().layout==='list'?'tile':'list';render();}
  else if(op==='clp-more')loadMoreClp(listingPage()?.querySelector('[data-listing-load-more]'));
  else if(op==='clp-clear'){const keys=state.context.searchMeta?.engine?.chips.map(chip=>chip.key);clearClp();if(keys?.length)void updateEngineChips(keys);else render();}
  else if(op==='clp-remove'){if(v.startsWith('ai:')){void updateEngineChips([v.slice(3)]);return true;}removeClpFilter(v);render();}
  else if(op==='clp-emi')go('clp-emi',{id:v});
  else if(op==='clp-benefits')go('clp-benefits');
  else if(op==='pick'){const [key,...parts]=v.split(':');state.draft[key]=key==='body'?toggleBody(state.draft.body,parts.join(':')):key==='make'?toggleMake(state.draft.make,parts.join(':')):parts.join(':');if(key==='make')state.draft.model='Any';if(key==='model'){commit(true);return true;}const scroll=listingPage()?.scrollTop;render();if(key==='make'){const node=[...document.querySelectorAll('.make-options [role=checkbox]')].find(n=>n.dataset.value===v);node?.focus({preventScroll:true});listingPage().scrollTop=scroll||0;}if(key==='body')document.querySelector(`.body-type-options [data-value="body:${parts.join(':')}"]`)?.focus({preventScroll:true});}
  else if(op==='make-filter'){r().filtersOpen=true;state.profile.make=toggleMake(state.profile.make,v);state.profile.model='Any';persist();const scroll=listingPage()?.scrollTop;render();[...document.querySelectorAll('.make-options [role=checkbox]')].find(n=>n.dataset.value===v)?.focus({preventScroll:true});listingPage().scrollTop=scroll||0;}
  else if(op==='fuel-filter'){state.profile.fuel=v==='Any'?'Any':toggleFuel(state.profile.fuel,v);persist();render();}
  else if(op==='body-filter'){r().filtersOpen=true;state.profile.body=toggleBody(state.profile.body,v);persist();render();document.querySelector(`.body-type-options [data-value="${v}"]`)?.focus({preventScroll:true});}
  else if(op==='step'){if(v==='model'&&!filteredCars({...state.draft,model:'Any'}).length){state.draft.model='Any';commit(true);}else go(v);}
  else if(op==='complete')commit();
  else if(op==='explore')commit(true);
  else if(op==='open'){if(v==='roadmap')state.onboarding=false;if(v==='booking')r().slot='';go(v);}
  else if(op==='preset'){state.profile=applyPreset(state.profile,v);r().filtersOpen=true;persist();render();}
  else if(op==='clear'){state.profile={...state.profile,...OPEN_FILTERS};r().emiActive=false;persist();render();}
  else if(op==='remove'){state.profile[v]=OPEN_FILTERS[v];persist();render();}
  else if(op==='emi-off'){r().emiActive=false;state.onboarding=false;go('listings');}
  else if(op==='emi-apply'){const val=name=>Number(document.querySelector(`[name="emi-${name}"]`)?.value),m={monthly:val('monthly'),down:val('down'),rate:val('rate'),months:val('months')};if(![m.monthly,m.down,m.rate,m.months].every(Number.isFinite)||m.monthly<1000||m.monthly>200000||m.down<0||m.down>5000000||m.rate<1||m.rate>36||![24,36,48,60,72].includes(m.months)){r().message='Enter a monthly EMI from ₹1,000–₹2,00,000, non-negative down payment up to ₹50 lakh and rate from 1–36%.';r().emi=m;render();}else{r().emi=m;r().emiActive=true;if(state.onboarding){state.profile={...state.draft,intent:'buy'};state.homeTab='buy';state.onboarding=false;}persist();go('listings');}}
  else if(op==='compare'){const selected=r().compare;if(selected.includes(v))r().compare=selected.filter(x=>x!==v);else if(selected.length>=3)toast('Compare up to three cars. Remove one first.');else selected.push(v);const scroll=listingPage()?.scrollTop||0;render();if(listingPage())listingPage().scrollTop=scroll;}
  else if(op==='detail'){visit(v);go('car-detail',{id:v});}
  else if(op==='section')go('retail-section',{id:state.context.id||CARS[0].id,section:v});
  else if(op==='video')go('retail-section',{id:v,section:'video'});
  else if(op==='retry-video')toast('No video supplied for this sample vehicle.');
  else if(op==='condition'){r().condition=Number(v);render();}
  else if(op==='adjacent')adjacent(Number(v));
  else if(op==='book'){r().bookingCar=v;r().slot='';go('booking');}
  else if(op==='slot'){r().slot=v;r().day=v.startsWith('Day after')?'Day after':v.startsWith('Tomorrow')?'Tomorrow':'To be arranged';render();}
  else if(op==='booking-review'){if(!r().slot){r().message='Choose a time or callback option to continue.';render();}else go('booking-review');}
  else if(op==='booking-confirm'){const c=ALL_DEMO_CARS.find(c=>c.id===r().bookingCar)||CARS[0];if(!SLOT_OPTIONS[r().slotMode].includes(r().slot)){r().message='Choose a time again.';go('booking');}else{r().booking={car:c.id,slot:r().slot,day:r().day,price:c.price*100000-(offerFor(c,r().offer)?.discount||0)};persist();go('orders');}}
  else if(op==='edit-booking'){r().bookingCar=r().booking.car;r().day=r().booking.day;r().slot='';go('booking');}
  else if(op==='rank-apply'){r().sort='Recommended';go('listings');}
  else if(op==='resume'&&state.buyerAuthenticated)restoreVisit();
  else if(op==='microphone')microphone();
  else if(op==='voice-search'){const transcript=document.querySelector('[name="voice-transcript"]')?.value.trim();if(!transcript)toast('Speak or type a requirement first.');else {r().transcript=transcript;go('ai-search',{voiceQuery:transcript,searchEntry:'voice:'+Date.now()});}}
  else if(op==='launch')launch(v);
  return true;
 }
 function launch(v){state.onboarding=false;if(v==='budget'){state.onboarding=true;state.draft={...state.profile};document.dispatchEvent(new CustomEvent('prototype-start-buy'));}else if(v==='similar'){const car=CARS[0];if(car){visit(car.id);go('car-detail',{id:car.id});}else go('listings');}else if(v==='recommendations')go('listings');else if(v==='swipe'){state.profile={...state.profile,...OPEN_FILTERS};go('car-detail',{id:CARS[0].id});}else if(v==='offers'){r().offer={enabled:true,expires:Date.now()+86400000};persist();go('listings');}else if(['video','inspection','gallery','specifications','ev','promises'].includes(v))go('retail-section',{id:CARS[0].id,section:v});else if(v==='booking'){r().bookingCar=CARS[0].id;r().slot='';go('booking');}else go(v);}
 let recognition;
 function microphone(){if(r().listening){recognition?.stop();return;}const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Speech){r().voiceStatus='Speech recognition is unavailable in this browser. Type your requirements instead.';return render();}recognition=new Speech();recognition.lang='en-IN';recognition.interimResults=false;r().listening=true;r().voiceStatus='Listening…';recognition.onresult=ev=>{r().transcript=ev.results[0][0].transcript;r().voiceStatus='Review or edit your words, then search.';};recognition.onerror=()=>{r().voiceStatus='Microphone unavailable or permission denied. You can type instead.';};recognition.onend=()=>{r().listening=false;if(state.route==='voice')render();};render();try{recognition.start();}catch{r().listening=false;r().voiceStatus='Could not start speech input. Type instead.';render();}}
 function disposeVoice(force=false){if((force||state.route!=='voice')&&recognition){recognition.onend=recognition.onresult=recognition.onerror=null;recognition.stop();recognition=null;r().listening=false;}}
 function change(n){const name=n.name;if(name==='clp-card-family'){
  if((state.route!=='listings'&&!isBuyListing())||(!CAR_CARD_FAMILIES.includes(n.value)&&!(buyCardSurface()&&n.value===BUY_PREFERENCE_CARD_FAMILY)))return false;
  const page=listingPage(),box=page?.getBoundingClientRect();
  const scale=box?(box.width/page.offsetWidth||1):1;
  const top=Math.max(box?.top||0,document.querySelector('.clp-toolbar,.bh-bar')?.getBoundingClientRect().bottom||0);
  const cards='.clp-card,.bh-listing-card';
  const anchor=page&&[...page.querySelectorAll(cards)].find(card=>card.getBoundingClientRect().bottom>top);
  const offset=anchor?(anchor.getBoundingClientRect().top-box.top)/scale:null;
  if(buyCardSurface())setBuyCardFamily(n.value);else setCardFamily('listing',n.value);
  state.context.scrollTop=page?.scrollTop||0;
  if(!isBuyListing()||!updateBuyListingStyle(n.value))render();
  const next=listingPage();
  const target=anchor&&[...next?.querySelectorAll(cards)||[]].find(card=>card.dataset.carId===anchor.dataset.carId);
  const restore=()=>{
   if(!next?.isConnected)return;
   if(target?.isConnected){
    const rect=next.getBoundingClientRect();
    next.scrollTop+=(target.getBoundingClientRect().top-rect.top)/(rect.width/next.offsetWidth||1)-offset;
   }
   state.context.scrollTop=next.scrollTop;
   persist();
  };
  // Buy's custom elements get their data just after React commits the new layout.
  requestAnimationFrame(restore);
  n.focus({preventScroll:true});
  return true;
 }if(name?.startsWith('clp-range-')){const [, ,key,bound]=name.split('-'),value=Number(n.value),domain=CLP_FILTER_OPTIONS.filters[key];if(n.value!==''&&(!Number.isFinite(value)||value<domain.min||value>domain.max)){n.setCustomValidity(`Enter a value from ${domain.min} to ${domain.max}.`);n.reportValidity();return true;}const range={...(key==='budget'?effectiveClpBudget():key==='km'?preferenceKmRange(state.profile.km):{}),...clpExtra()[key]};if(n.value==='')delete range[bound];else range[bound]=value;if(bound==='max')delete range.maxExclusive;if(range.min!=null&&range.max!=null&&range.min>range.max){n.setCustomValidity('Minimum must be less than or equal to maximum.');n.reportValidity();return true;}clpExtra()[key]=range;if(key==='km')state.profile.km='Any';if(key==='budget')state.profile.budget='any';persist();renderClpEditor();return true;}if(name==='clp-sort'){clp().sort=n.value;renderClpEditor();return true;}if(name?.startsWith('live-')){const key=name.slice(5);r().filtersOpen=true;state.profile[key]=key==='budget'?(BUDGETS.find(b=>b[1]===n.value)?.[0]||homePriceBand(n.value)?.id||'any'):n.value;if(key==='make')state.profile.model='Any';if(key==='budget')delete clpExtra().budget;persist();render();return true;}if(name==='retail-sort'){r().sort=n.value;render();return true;}if(name?.startsWith('rank-')){r().ranking[name.slice(5)]=n.value;return true;}if(name==='review-slots'){r().slotMode=n.value;r().slot='';return true;}if(name==='retail-day'){r().day=n.value;r().slot='';render();return true;}if(name==='review-offer'){r().offer={enabled:n.checked,expires:Date.now()+86400000};persist();return true;}return false;}
 function input(n){if(n.dataset.makeSearch){const id=n.dataset.makeSearch;makeQueries[id]=n.value;const live=id==='filter-make-search';renderCoreMarkup(document.getElementById(id+'-options'),makeChoices(live?state.profile.make:state.draft.make,n.value,live?'retail-make-filter':'retail-pick',live?'':'make:'));}if(n.name==='voice-transcript')r().transcript=n.value;}
 let touchStart;
 function touch(ev){if(ev.type==='touchstart'&&state.route==='car-detail'&&ev.target.closest('[data-retail-swipe]'))touchStart={x:ev.changedTouches[0].clientX,y:ev.changedTouches[0].clientY};if(ev.type==='touchend'&&touchStart){const dx=ev.changedTouches[0].clientX-touchStart.x,dy=ev.changedTouches[0].clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5)adjacent(dx<0?1:-1);}}
 return {buyHome,openClpModal,contextualFilterCount:({profile,extra,seller,sort,meta})=>clpDiscovery({limit:Infinity,profile,extra,seller,sort,strict:true,engine:meta?.engine||null}).cars.length,buyListing:(inlineInserts,options={})=>listings({embedded:true,inlineInserts,...options}),carGPTListings:clpDiscovery,similarContext,view,handle,change,input,afterRender,persist,restore,visit,reset,disposeVoice,disposeChrome,mountChrome,touch,restoreVisit,launch};
}
export function freshRetail(){return {previous:null,visited:[],compare:[],sort:'Recommended',ranking:{device:'Unspecified',region:'Unspecified',channel:'Unspecified',credit:'Not provided'},filtersOpen:false,emiActive:false,emi:{monthly:15000,down:200000,rate:12,months:60},condition:0,booking:null,bookingCar:CARS[0]?.id||'',slotMode:'Current',day:'Tomorrow',slot:'',offer:{enabled:false,expires:0},message:'',transcript:'',voiceStatus:'',listening:false};}
