const STORAGE_KEY='cars24-buy-loan-demo-v1';
const SAMPLE_OFFER={amount:8,refined:false};
const PRE_APPROVED_OFFER={amount:3.847,amountRupees:384700,refined:true,preApproved:true};
export const buyLoanBudget=amount=>`search:0:${amount}`;
const lakhAmount=amount=>Number(amount).toLocaleString('en-IN',{maximumFractionDigits:1});
export const buyLoanAmount=amount=>`₹${lakhAmount(amount)} lakh`;
const offerAmount=offer=>offer?.amountRupees?`₹${Number(offer.amountRupees).toLocaleString('en-IN')}`:buyLoanAmount(offer?.amount||0);
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slot='<div data-buy-loan-slot></div>';
const loanBenefits=`<div class="buy-loan-benefits" aria-label="Loan benefits">
   <span><i class="buy-loan-benefit-media"><img src="./assets/buy-loan/banner-rate.png" alt=""></i><span>Starts at 10.99%</span></span>
   <div class="buy-loan-benefits-divider" aria-hidden="true"><turbo-divider orientation="vertical"></turbo-divider></div>
   <span><i class="buy-loan-benefit-media"><img src="./assets/buy-loan/banner-down-payment.png" alt=""></i><span>0 down payment</span></span>
  </div>`;

const offerArtwork=`<div class="buy-loan-offer-art" aria-hidden="true">
  <img src="./assets/buy-loan/banner-coins.webp" alt="">
 </div>`;

function card(offer,budgetApplied){
 if(!offer)return `<section class="buy-loan-card buy-loan-eligibility buy-loan-no-offer" aria-label="Cars24 Finance">
  <div class="buy-loan-offer-header">
   <div>
    <h2>Get a used car loan of <span>up to ₹20 lakh for your car</span></h2>
    <p class="buy-loan-offer-description">Get approval in 10 minutes</p>
   </div>
   ${offerArtwork}
  </div>
  ${loanBenefits}
  <div class="buy-loan-eligibility-actions">
   <turbo-action variant="black" size="small" data-action="buy-loan-open">Check eligibility</turbo-action>
  </div>
 </section>`;
 if(offer.preApproved)return `<section class="buy-loan-card buy-loan-preapproved-summary" aria-label="Pre-approved up to ₹${lakhAmount(offer.amount)} lakh"><span>Pre-approved up to</span><strong>₹${lakhAmount(offer.amount)} lakh</strong></section>`;
 if(budgetApplied)return `<section class="buy-loan-card buy-loan-increase" aria-label="Your car loan offer">
  <span class="bh-band-fill buy-loan-increase-art" aria-hidden="true">
   <img class="buy-loan-increase-coins" src="./assets/buy-loan/refine-coins.webp" alt="" loading="lazy">
   <img class="buy-loan-increase-car" src="./assets/buy-loan/refine-car.webp" alt="" loading="lazy">
   <img class="buy-loan-increase-glow" src="./assets/buy-loan/refine-glow.svg" alt="" loading="lazy">
  </span>
  <span class="bh-thread" aria-hidden="true"></span>
  <span class="bh-thread bh-thread--bottom" aria-hidden="true"></span>
  <div class="buy-loan-increase-copy">
   <p class="buy-loan-increase-label">Used car loan</p>
   <h2>Add a few details for a <span>more accurate loan offer</span></h2>
   <turbo-action variant="black" size="xsmall" trailing-icon="arrow-right-outline" data-action="buy-loan-details">Add details</turbo-action>
  </div>
 </section>`;
 return `<section class="buy-loan-card buy-loan-eligibility buy-loan-approved" aria-label="Your car loan offer">
  <div class="buy-loan-offer-header">
   <div>
    <h2>${offer.refined?'Your updated offer is':'You are approved for a used'} <span>${offer.refined?'up to':'car loan of up to'} ${buyLoanAmount(offer.amount)}</span></h2>
   </div>
   ${offerArtwork}
  </div>
  ${loanBenefits}
  <div class="buy-loan-eligibility-actions buy-loan-approved-actions">
   <turbo-action variant="black" size="small" data-action="buy-loan-cars">See cars under ${buyLoanAmount(offer.amount)}</turbo-action>
   <p class="buy-loan-offer-prompt">Need a better offer? <turbo-action variant="ghost" size="xsmall" data-action="buy-loan-details">Add details</turbo-action></p>
  </div>
 </section>`;
}

function sheetContent(step,offer){
 if(step==='details')return `<h2 id="buy-loan-title" tabindex="-1">Get a more accurate offer</h2>
  <p>Tell us about your work and monthly income.</p>
  <form data-buy-loan-form="details">
   <label>Employment type<select name="employment" required><option value="">Select an option</option><option>Salaried</option><option>Self-employed</option><option>Other</option></select></label>
   <label>Monthly take-home income (₹)<input name="income" type="number" inputmode="numeric" min="1" max="10000000" step="1" placeholder="Enter monthly income" required></label>
   <turbo-action variant="primary" type="submit">Update my offer</turbo-action>
  </form>`;
 const rupees = '₹' + Math.round(offer.amount * 100000).toLocaleString('en-IN');
 return `<div class="buy-loan-success-content">
  <div class="buy-loan-success-hero">
   <h2 id="buy-loan-title" tabindex="-1">${offer.refined?'Updated loan offer up to':'Loan pre-approved'}</h2>
   <strong>${rupees}</strong>
  </div>
  <div class="buy-loan-success-benefits">
   <h3>Cars24 loan benefits</h3>
   <ul>
    <li><i class="buy-loan-success-media"><img src="./assets/buy-loan/eligibility-down-payment.png" alt=""></i><span>Zero down<br>payment</span></li>
    <li><i class="buy-loan-success-media"><img src="./assets/buy-loan/eligibility-rate.png" alt=""></i><span>Low interest<br>rates</span></li>
    <li><i class="buy-loan-success-media"><img src="./assets/buy-loan/offer-instant-approval.png" alt=""></i><span>Instant<br>approval</span></li>
   </ul>
  </div>
 </div>
 <div class="buy-loan-success-actions">
  <turbo-action variant="black" size="large" data-action="buy-loan-cars">See cars in this budget</turbo-action>
  <p class="buy-loan-offer-prompt">Need a better offer? <turbo-action variant="ghost" size="medium" data-action="buy-loan-details">Add details</turbo-action></p>
 </div>`;
}

const ADDRESS_OPTIONS=[
 ['SAS building','Floor 6, Sector 43, Gurgaon, Haryana, 230340'],
 ['SAS building','Floor 6, Sector 43, Gurgaon, Haryana, 230340'],
 ['SAS building','Floor 6, Sector 43, Gurgaon, Haryana, 230340'],
 ['SAS building','Floor 6, Sector 43, Gurgaon, Haryana, 230340'],
];
const newApplication=(name='')=>({name:String(name||''),pin:'',gender:'Male',employment:'Salaried',salaryReceipt:'In cash',income:'100000',address:'',manualAddress:false,addressLine:'',locality:'',city:'',state:'',helpOpen:false,errors:{}});
const FLOW_STEPS=['basic','pan','employment','address'];

function flowField(label,name,{value='',placeholder='',type='text',inputmode='',maxlength='',disabled=false,autocomplete='',prefix=''}={}){
 return `<label class="buy-loan-flow-field"><span>${label}</span><span class="buy-loan-flow-input-wrap">${prefix?`<span class="buy-loan-flow-prefix" aria-hidden="true">${prefix}</span>`:''}<input data-buy-loan-field="${name}" name="${name}" type="${type}" ${inputmode?`inputmode="${inputmode}"`:''} ${maxlength?`maxlength="${maxlength}"`:''} ${autocomplete?`autocomplete="${autocomplete}"`:''} ${disabled?'disabled':''} value="${escapeHTML(value)}" placeholder="${escapeHTML(placeholder)}" ${disabled?'aria-disabled="true"':''}></span></label>`;
}

function choiceRow(label,field,options,selected){
 return `<fieldset class="buy-loan-flow-choice-group"><legend>${label}<span aria-hidden="true"> *</span></legend><div class="buy-loan-flow-choices">${options.map(value=>`<turbo-choice-chip data-action="buy-loan-flow-choice" data-value="${field}:${escapeHTML(value)}" aria-pressed="${selected===value}">${escapeHTML(value)}</turbo-choice-chip>`).join('')}</div></fieldset>`;
}

function applicationContent(stage,data,icon){
 const step=FLOW_STEPS.indexOf(stage)+1;
 const header=`<header class="buy-loan-flow-header"><div class="buy-loan-flow-nav"><button type="button" class="buy-loan-flow-back" data-action="buy-loan-flow-back" aria-label="Go back">${icon('arrow-left-filled')}</button><button type="button" class="buy-loan-flow-help" data-action="buy-loan-flow-help">Need help?</button></div>${step>0&&step<=4?`<div class="buy-loan-flow-stepper" role="progressbar" aria-label="Step ${step} of 4" aria-valuemin="1" aria-valuemax="4" aria-valuenow="${step}">${FLOW_STEPS.map((_,index)=>`<span class="${index<step?'is-complete':''}"></span>`).join('')}</div>`:''}</header>`;
 const errors=data.errors||{};
 const error=(field,message)=>errors[field]?`<small class="buy-loan-flow-error" role="alert">${message}</small>`:'';
 const body=stage==='basic'?`<h1 id="buy-loan-title" tabindex="-1">Enter your basic details</h1>
  <div class="buy-loan-flow-fields">${flowField('Full name as per PAN <b>*</b>','name',{value:data.name,placeholder:'Enter name',autocomplete:'name'})}${error('name','Enter your full name.')}${flowField('PIN code of current address <b>*</b>','pin',{value:data.pin,placeholder:'Enter 6 digit PIN code',inputmode:'numeric',maxlength:6,autocomplete:'postal-code'})}${error('pin','Enter a valid 6 digit PIN code.')}</div>`
 :stage==='pan'?`<h1 id="buy-loan-title" tabindex="-1">Confirm your PAN details</h1>
  <div class="buy-loan-flow-fields">${flowField('PAN number <b>*</b>','pan',{value:'IAYPS4998R',disabled:true})}${flowField('Date of birth <b>*</b>','dob',{value:'24/12/1995',disabled:true})}${choiceRow('Gender','gender',['Male','Female','Others'],data.gender)}</div>`
 :stage==='employment'?`<h1 id="buy-loan-title" tabindex="-1">Enter your employment details</h1>
  <div class="buy-loan-flow-fields">${choiceRow('Employment type','employment',['Salaried','Self employed'],data.employment)}${choiceRow('Salary received','salaryReceipt',['In cash','In bank'],data.salaryReceipt)}<label class="buy-loan-flow-field"><span>Monthly income <b>*</b></span><span class="buy-loan-flow-input-wrap"><span class="buy-loan-flow-prefix" aria-hidden="true">₹</span><input data-buy-loan-field="income" name="income" inputmode="numeric" type="text" value="${escapeHTML(data.income?Number(data.income).toLocaleString('en-IN'):'')}" placeholder="Enter monthly income"></span></label>${error('income','Enter your monthly income.')}</div>`
 :stage==='address'?`<h1 id="buy-loan-title" tabindex="-1">Select your current address</h1>
  ${data.manualAddress?`<div class="buy-loan-flow-fields">${flowField('Address line <b>*</b>','addressLine',{value:data.addressLine,placeholder:'Flat, house no., building'})}${error('addressLine','Enter your current address.')}${flowField('Area / locality <b>*</b>','locality',{value:data.locality,placeholder:'Enter locality'})}${flowField('City','city',{value:data.city||'Gurgaon',placeholder:'Enter city'})}${flowField('State','state',{value:data.state||'Haryana',placeholder:'Enter state'})}<button type="button" class="buy-loan-flow-text-action" data-action="buy-loan-flow-suggested">Choose a suggested address</button></div>`:`<div class="buy-loan-flow-addresses" role="radiogroup" aria-label="Current address">${ADDRESS_OPTIONS.map(([title,detail],index)=>`<button type="button" class="buy-loan-flow-address ${data.address===String(index)?'is-selected':''}" data-action="buy-loan-flow-choice" data-value="address:${index}" role="radio" aria-checked="${data.address===String(index)}"><span class="buy-loan-flow-gps" aria-hidden="true">${icon('location')}</span><span><strong>${title}</strong><small>${detail}</small></span><i aria-hidden="true"></i></button>`).join('')}</div>${error('address','Select your current address.')}
   <div class="buy-loan-flow-address-manual"><span>Current address not in the list?</span><button type="button" class="buy-loan-flow-text-action" data-action="buy-loan-flow-manual">Fill it manually</button></div>`}`
 :stage==='loading'?`<div class="buy-loan-flow-loading" role="status" aria-live="polite"><span class="buy-loan-flow-spinner" aria-hidden="true"></span><h1 id="buy-loan-title" tabindex="-1">We’re checking your details</h1><p>Preparing your sample loan offer</p></div>`
 :`<div class="buy-loan-flow-offer"><section class="buy-loan-flow-offer-hero" aria-labelledby="buy-loan-title"><div class="buy-loan-flow-offer-pattern" aria-hidden="true"></div><div class="buy-loan-flow-offer-title"><span>Your pre-approved loan offer</span><button type="button" class="buy-loan-flow-edit" data-action="buy-loan-flow-edit">Edit offer</button></div><strong id="buy-loan-title" tabindex="-1">${offerAmount(PRE_APPROVED_OFFER)}</strong><div class="buy-loan-flow-terms"><span><small>Downpayment</small><b>Zero</b></span><span><small>Tenure up to</small><b>72 months</b></span><span><small>Interest from</small><b>11.42% p.a.</b></span></div><p class="buy-loan-flow-disclaimer">ⓘ &nbsp;Offer may change as per your credit profile. T&amp;C apply*</p></section><section class="buy-loan-flow-next" aria-labelledby="buy-loan-next-title"><h2 id="buy-loan-next-title">What’s next</h2><div class="buy-loan-flow-next-card"><span class="buy-loan-flow-badge" aria-hidden="true">✓</span><div><strong>Finalise your car to avail your final loan amount</strong><small>Choose from a collection of 2000+ cars</small></div></div></section></div>`;
 const actionLabel=stage==='pan'?'Confirm and continue':stage==='offer'?'Explore used cars':stage==='loading'?'Checking your offer…':stage==='address'?'Continue':stage==='employment'?'Continue':'Continue';
 const actionName=stage==='offer'?'buy-loan-flow-explore':'buy-loan-flow-next';
 const help=data.helpOpen?`<div class="buy-loan-flow-help-note" role="status">This is a sample eligibility flow. Your details stay in this prototype.</div>`:'';
 return `${header}<main class="buy-loan-flow-main ${stage==='offer'?'is-offer':''}">${help}${body}</main>${stage==='loading'?'':`<footer class="buy-loan-flow-footer"><turbo-action variant="primary" size="large" data-action="${actionName}">${actionLabel}</turbo-action></footer>`}`;
}

export function createBuyLoanFlow({app,renderMarkup,viewCars,isBudgetApplied,mountLogin,onVerified,onOnboardingOffer,icon,getProfileName=()=>''}){
 let mode='none',offer=null,overlay=null,step='',returnFocus=null,inertNodes=[],appScrollTop=0;
 let disposeLogin=()=>{};
 let applicationStage='basic',applicationData=newApplication(),eligibilityTimer=null;
 try{
  const saved=JSON.parse(sessionStorage.getItem(STORAGE_KEY));
  if(saved?.mode==='offer')mode='offer';
  if(saved?.offer?.amount>0)offer=saved.offer;
 }catch{}
 function save(){try{sessionStorage.setItem(STORAGE_KEY,JSON.stringify({mode,offer}));}catch{}}
 function mount(node){if(node)renderMarkup(node,card(offer,isBudgetApplied(offer)));}
 function refresh(){app.querySelectorAll('[data-buy-loan-slot]').forEach(mount);}
 function renderApplication(focus=false){
  if(!overlay)return;
  overlay.className='buy-loan-overlay buy-loan-flow-overlay';
  renderMarkup(overlay,applicationContent(applicationStage,applicationData,icon));
  if(focus)overlay.querySelector('#buy-loan-title')?.focus({preventScroll:true});
 }
 function startApplication(trigger){applicationStage='basic';applicationData=newApplication(getProfileName());show('application',trigger);}
 function applicationErrors(){
  const errors={};
  if(applicationStage==='basic'){
   if(applicationData.name.trim().length<2)errors.name=true;
   if(!/^\d{6}$/.test(applicationData.pin))errors.pin=true;
  }
  if(applicationStage==='employment'&&(!/^\d+$/.test(applicationData.income)||Number(applicationData.income)<1))errors.income=true;
  if(applicationStage==='address'){
   if(applicationData.manualAddress){if(applicationData.addressLine.trim().length<4)errors.addressLine=true;}
   else if(applicationData.address==='')errors.address=true;
  }
  return errors;
 }
 function advanceApplication(){
  if(applicationStage==='loading'||applicationStage==='offer')return;
  const errors=applicationErrors();
  if(Object.keys(errors).length){
   applicationData.errors=errors;renderApplication(false);
   const first=Object.keys(errors)[0];overlay.querySelector(`[data-buy-loan-field="${first}"]`)?.focus({preventScroll:true});return;
  }
  applicationData.errors={};
  if(applicationStage==='basic')applicationStage='pan';
  else if(applicationStage==='pan')applicationStage='employment';
  else if(applicationStage==='employment')applicationStage='address';
  else{
   applicationStage='loading';renderApplication(true);
   eligibilityTimer=window.setTimeout(()=>{
    eligibilityTimer=null;applicationStage='offer';
    offer={...PRE_APPROVED_OFFER};mode='offer';save();refresh();renderApplication(true);
   },3000);return;
  }
  renderApplication(true);
 }
 function close({focus=true}={}){
  if(!overlay)return false;
  if(eligibilityTimer){clearTimeout(eligibilityTimer);eligibilityTimer=null;}
  disposeLogin();disposeLogin=()=>{};
  renderMarkup(overlay,'');overlay.remove();overlay=null;step='';
  app.scrollTop=appScrollTop;
  for(const [node,wasInert] of inertNodes)node.inert=wasInert;
  inertNodes=[];
  applicationStage='basic';applicationData=newApplication();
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
   appScrollTop=app.scrollTop;
   inertNodes=[...app.children].map(node=>[node,node.inert]);
   for(const [node] of inertNodes)node.inert=true;
   overlay=document.createElement('div');overlay.className='buy-loan-overlay';app.append(overlay);app.scrollTop=0;
  }
  step=next;
  disposeLogin();disposeLogin=()=>{};
  if(step==='application'){renderApplication(true);return;}
  overlay.className='buy-loan-overlay';
  if(step==='eligibility'){
   renderMarkup(overlay,`<section class="buy-loan-login onboarding-host" role="dialog" aria-modal="true" aria-label="Check your loan eligibility"><div data-buy-loan-login></div><button type="button" class="buy-loan-close" data-action="buy-loan-close" aria-label="Close loan sheet"><i class="ui-icon ui-icon-close" aria-hidden="true"></i></button></section>`);
   disposeLogin=mountLogin(overlay.querySelector('[data-buy-loan-login]'),(authenticated,name)=>{
    if(!authenticated)return;
    queueMicrotask(()=>{
     if(!overlay||step!=='eligibility')return;
     onVerified(name);offer={...SAMPLE_OFFER};save();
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
 app.addEventListener('input',event=>{
  if(step!=='application'||!overlay?.contains(event.target))return;
  const target=event.target,field=target.dataset?.buyLoanField;
  if(!field)return;
  const hadError=Boolean(applicationData.errors[field]);
  if(field==='income'){
   applicationData.income=target.value.replace(/\D/g,'');
   const formatted=applicationData.income?Number(applicationData.income).toLocaleString('en-IN'):'';
   if(target.value!==formatted)target.value=formatted;
  }else applicationData[field]=target.value;
  if(hadError){delete applicationData.errors[field];renderApplication(false);overlay.querySelector(`[data-buy-loan-field="${field}"]`)?.focus();}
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
  if(action==='buy-loan-open')startApplication(trigger);
  if(action==='buy-loan-onboarding-open'&&!offer)show('eligibility',trigger,{fromOnboarding:true});
  if(action==='buy-loan-details')startApplication(trigger);
  if(action==='buy-loan-flow-choice'&&step==='application'){
   const [field,value]=String(trigger?.dataset.value||'').split(':');
   if(field==='address')applicationData.address=value;
   else if(['gender','employment','salaryReceipt'].includes(field))applicationData[field]=value;
   delete applicationData.errors[field];renderApplication(false);
  }
  if(action==='buy-loan-flow-manual'&&step==='application'){applicationData.manualAddress=true;applicationData.address='';applicationData.errors={};renderApplication(true);}
  if(action==='buy-loan-flow-suggested'&&step==='application'){applicationData.manualAddress=false;applicationData.errors={};renderApplication(true);}
  if(action==='buy-loan-flow-next'&&step==='application')advanceApplication();
  if(action==='buy-loan-flow-back'&&step==='application'){
   if(applicationStage==='basic'){close();return true;}
   if(eligibilityTimer){clearTimeout(eligibilityTimer);eligibilityTimer=null;}
   if(applicationStage==='loading'||applicationStage==='offer')applicationStage='address';
   else applicationStage=FLOW_STEPS[Math.max(0,FLOW_STEPS.indexOf(applicationStage)-1)];
   applicationData.errors={};renderApplication(true);
  }
  if(action==='buy-loan-flow-help'&&step==='application'){applicationData.helpOpen=!applicationData.helpOpen;renderApplication(false);overlay.querySelector('.buy-loan-flow-help')?.focus();}
  if(action==='buy-loan-flow-edit'&&step==='application'){applicationStage='employment';renderApplication(true);}
  if(action==='buy-loan-flow-explore'&&step==='application'&&applicationStage==='offer'){
   close({focus:false});viewCars(offer.amount,{preApproved:true});
  }
  if(action==='buy-loan-cars'&&offer){close({focus:false});viewCars(offer.amount,{preApproved:Boolean(offer.preApproved)});}
  return true;
 }
 return {slot,mount,refresh,close,handle,setMode,offer:()=>offer,mode:()=>mode};
}
