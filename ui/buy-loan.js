const STORAGE_KEY='cars24-buy-loan-demo-v1';
const SAMPLE_OFFER={amount:8,refined:false};
export const buyLoanBudget=amount=>`search:0:${amount}`;
export const buyLoanAmount=amount=>`₹${Number(amount).toLocaleString('en-IN')} lakh`;
const slot='<div data-buy-loan-slot></div>';
const bandLines='<span class="buy-loan-band-line" aria-hidden="true"></span><span class="buy-loan-band-line buy-loan-band-line-bottom" aria-hidden="true"></span>';

const loanBenefits=`<div class="buy-loan-benefits" aria-label="Illustrative sample loan terms">
   <span><i class="buy-loan-benefit-media"><img src="./assets/buy-loan/eligibility-rate.png" alt=""></i>Sample interest rate from 10.99%*</span>
   <span><i class="buy-loan-benefit-media"><img src="./assets/buy-loan/eligibility-down-payment.png" alt=""></i>₹0 down payment in this sample*</span>
  </div><p class="buy-loan-note">*Illustrative sample only. Actual eligibility, interest rate, down payment and approval depend on lender review.</p>`;

function imageBanner({label,action,button,description,image}){
 return `<section class="buy-loan-card buy-loan-band buy-loan-banner" aria-label="${label}">
  <button class="buy-loan-banner-button" type="button" data-action="buy-loan-${action}" aria-label="${button}" aria-description="${description}">
   <img src="./assets/buy-loan/${image}" alt="" width="360" height="140" loading="lazy">
  </button>
  ${bandLines}
 </section>`;
}

function card(offer,budgetApplied){
 if(!offer)return `<section class="buy-loan-card buy-loan-eligibility" aria-label="Cars24 Finance">
  <div class="buy-loan-offer-header">
   <div><p class="buy-loan-offer-label">Used car loan</p>
    <h2>Get an instant loan offer <span>for your dream car</span></h2>
   </div>
   <div class="buy-loan-offer-art" aria-hidden="true">
    <img class="buy-loan-offer-documents" src="./assets/buy-loan/approved-loan-documents.png" alt="">
    <img class="buy-loan-offer-shadow" src="./assets/buy-loan/approved-loan-shadow.svg" alt="">
    <img class="buy-loan-offer-car" src="./assets/buy-loan/approved-loan-car.png" alt="">
   </div>
  </div>
  ${loanBenefits}
  <div class="buy-loan-eligibility-actions">
   <turbo-action variant="black" size="small" data-action="buy-loan-open">Check eligibility</turbo-action>
   <p>Sample estimate only; no lender decision is made</p>
  </div>
 </section>`;
 if(budgetApplied)return imageBanner({
  label:'Your car loan offer',action:'details',button:'Add details',
  description:'Add a few details for a more accurate loan offer',image:'better-offer-banner-2x.png',
 });
 return `<section class="buy-loan-card buy-loan-eligibility buy-loan-approved" aria-label="Your car loan offer">
  <div class="buy-loan-offer-content">
   <div class="buy-loan-offer-header">
    <div>
     <p class="buy-loan-offer-label">Used car loan</p>
     <h2>${offer.refined?'Your updated sample offer is':'Your sample offer is'} <span>up to ${buyLoanAmount(offer.amount)}</span></h2>
    </div>
    <div class="buy-loan-offer-art" aria-hidden="true">
     <img class="buy-loan-offer-documents" src="./assets/buy-loan/approved-loan-documents.png" alt="">
     <img class="buy-loan-offer-shadow" src="./assets/buy-loan/approved-loan-shadow.svg" alt="">
     <img class="buy-loan-offer-car" src="./assets/buy-loan/approved-loan-car.png" alt="">
    </div>
   </div>
   ${loanBenefits}
   <div class="buy-loan-eligibility-actions buy-loan-approved-actions">
    <turbo-action variant="black" size="small" data-action="buy-loan-cars">See cars under ${buyLoanAmount(offer.amount)}</turbo-action>
    <p class="buy-loan-offer-prompt">Need a better offer? <turbo-action variant="ghost" size="xsmall" data-action="buy-loan-details">Add details</turbo-action></p>
   </div>
  </div>
 </section>`;
}

function sheetContent(step,offer){
 if(step==='details')return `<h2 id="buy-loan-title" tabindex="-1">Get a more accurate offer</h2>
  <p>Tell us about your work and monthly income.</p>
  <form data-buy-loan-form="details">
   <label>Employment type<select name="employment" required><option value="">Select an option</option><option>Salaried</option><option>Self-employed</option><option>Other</option></select></label>
   <label>Monthly take-home income (₹)<input name="income" type="number" inputmode="numeric" min="1" max="10000000" step="1" placeholder="Enter monthly income" required></label>
   <p class="buy-loan-note">Use sample details to see an updated demo offer.</p>
   <turbo-action variant="primary" type="submit">Update my offer</turbo-action>
  </form>`;
 const rupees = '₹' + Math.round(offer.amount * 100000).toLocaleString('en-IN');
 return `<div class="buy-loan-success-content">
  <div class="buy-loan-success-hero">
   <h2 id="buy-loan-title" tabindex="-1">${offer.refined?'Updated sample offer up to':'Sample loan offer up to'}</h2>
   <strong>${rupees}</strong>
  </div>
  <div class="buy-loan-success-benefits">
   <h3>Sample loan details</h3><p class="buy-loan-note">Illustrative only; no lender decision is made. Terms depend on lender review.</p>
   <ul>
    <li><i class="buy-loan-success-media"><img src="./assets/buy-loan/eligibility-down-payment.png" alt=""></i><span>₹0 down payment<br>in this sample</span></li>
    <li><i class="buy-loan-success-media"><img src="./assets/buy-loan/eligibility-rate.png" alt=""></i><span>Sample interest<br>rate</span></li>
    <li><i class="buy-loan-success-media"><img src="./assets/buy-loan/offer-instant-approval.png" alt=""></i><span>No lender<br>approval made</span></li>
   </ul>
  </div>
 </div>
 <div class="buy-loan-success-actions">
  <turbo-action variant="black" size="large" data-action="buy-loan-cars">See cars in this budget</turbo-action>
  <p class="buy-loan-offer-prompt">Need a better offer? <turbo-action variant="ghost" size="medium" data-action="buy-loan-details">Add details</turbo-action></p>
 </div>`;
}

export function createBuyLoanFlow({app,renderMarkup,viewCars,isBudgetApplied,mountLogin,onVerified,onOnboardingOffer}){
 let mode='none',offer=null,overlay=null,step='',returnFocus=null,inertNodes=[];
 let disposeLogin=()=>{};
 try{
  const saved=JSON.parse(sessionStorage.getItem(STORAGE_KEY));
  if(saved?.mode==='offer')mode='offer';
  if(saved?.offer?.amount>0)offer=saved.offer;
 }catch{}
 function save(){try{sessionStorage.setItem(STORAGE_KEY,JSON.stringify({mode,offer}));}catch{}}
 function mount(node){if(node)renderMarkup(node,card(offer,isBudgetApplied()));}
 function refresh(){app.querySelectorAll('[data-buy-loan-slot]').forEach(mount);}
 function close({focus=true}={}){
  if(!overlay)return false;
  disposeLogin();disposeLogin=()=>{};
  renderMarkup(overlay,'');overlay.remove();overlay=null;step='';
  for(const [node,wasInert] of inertNodes)node.inert=wasInert;
  inertNodes=[];
  if(focus){
   const fallback=app.querySelector('[data-buy-loan-slot] button');
   (returnFocus?.isConnected?returnFocus:fallback)?.focus({preventScroll:true});
  }
  returnFocus=null;
  return true;
 }
 function show(next,trigger,{fromOnboarding=false}={}){
  if(!overlay){
   returnFocus=trigger?.closest('button')||trigger?.querySelector('button')||document.activeElement;
   inertNodes=[...app.children].map(node=>[node,node.inert]);
   for(const [node] of inertNodes)node.inert=true;
   overlay=document.createElement('div');overlay.className='buy-loan-overlay';app.append(overlay);
  }
  step=next;
  disposeLogin();disposeLogin=()=>{};
  if(step==='eligibility'){
   renderMarkup(overlay,`<section class="buy-loan-login onboarding-host" role="dialog" aria-modal="true" aria-label="Check your loan eligibility"><div data-buy-loan-login></div><button type="button" class="buy-loan-close" data-action="buy-loan-close" aria-label="Close loan sheet"><i class="ui-icon ui-icon-close" aria-hidden="true"></i></button></section>`);
   disposeLogin=mountLogin(overlay.querySelector('[data-buy-loan-login]'),authenticated=>{
    if(!authenticated)return;
    queueMicrotask(()=>{
     if(!overlay||step!=='eligibility')return;
     onVerified();offer={...SAMPLE_OFFER};save();
     if(fromOnboarding){
      close({focus:false});
      onOnboardingOffer();
      app.querySelector('[data-onboarding-loan-offer]')?.focus({preventScroll:true});
     }else{
      refresh();
      show('success');
     }
    });
   },true);
   return;
  }
  const success = step === 'success';
  const dismiss = success
   ? '<turbo-buy-loan-close></turbo-buy-loan-close>'
   : '<div class="buy-loan-handle" aria-hidden="true"></div><button type="button" class="buy-loan-close" data-action="buy-loan-close" aria-label="Close loan sheet"><i class="ui-icon ui-icon-close" aria-hidden="true"></i></button>';
  renderMarkup(overlay,`<div class="buy-loan-scrim" data-action="buy-loan-close" aria-hidden="true"></div><section class="buy-loan-sheet${success?' buy-loan-success':''}" role="dialog" aria-modal="true" aria-labelledby="buy-loan-title">
   ${dismiss}${sheetContent(step,offer)}</section>`);
  overlay.querySelector('#buy-loan-title')?.focus({preventScroll:true});
 }
 app.addEventListener('click',event=>{
  if(step==='eligibility'&&overlay?.contains(event.target)&&event.target.matches('.ob-login[data-backdrop]'))close();
 });
 app.addEventListener('keydown',event=>{
  if(!overlay)return;
  if(event.key==='Escape'){event.preventDefault();event.stopPropagation();close();return;}
  if(event.key!=='Tab')return;
  const controls=[...overlay.querySelectorAll('button,input,select')].filter(node=>!node.disabled);
  if(event.shiftKey&&(document.activeElement===controls[0]||!controls.includes(document.activeElement))){event.preventDefault();controls.at(-1)?.focus();}
  if(!event.shiftKey&&document.activeElement===controls.at(-1)){event.preventDefault();controls[0]?.focus();}
 });
 app.addEventListener('submit',event=>{
  const form=event.target;
  if(!overlay?.contains(form)||step!=='details'||form.dataset.buyLoanForm!==step)return;
  event.preventDefault();
  if(!form.reportValidity())return;
  const income=form.elements.income.valueAsNumber;
  // Illustrative only. The prototype does not make a lender decision.
  offer={amount:Math.min(20,Math.max(1,Math.round(income/5000)/2)),refined:true};
  save();refresh();show('success');
 });
 function setMode(value){
  close({focus:false});mode=value==='offer'?'offer':'none';offer=mode==='offer'?{...SAMPLE_OFFER}:null;save();
 }
 function handle(action,trigger){
  if(!action.startsWith('buy-loan-'))return false;
  if(action==='buy-loan-close')close();
  if(action==='buy-loan-open')show(offer?'success':'eligibility',trigger);
  if(action==='buy-loan-onboarding-open'&&!offer)show('eligibility',trigger,{fromOnboarding:true});
  if(action==='buy-loan-details'&&offer)show('details',trigger);
  if(action==='buy-loan-cars'&&offer){close({focus:false});viewCars(offer.amount);}
  return true;
 }
 return {slot,mount,refresh,close,handle,setMode,offer:()=>offer,mode:()=>mode};
}
