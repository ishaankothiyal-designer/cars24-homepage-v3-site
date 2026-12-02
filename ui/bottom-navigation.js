import {carGPTOrbMarkup} from './cargpt-discovery.js';
import {mountLiquidIndicator} from './liquid-indicator.js';
const asset=name=>`./assets/bottom-bar-9177/${name}.svg`;
const tabs=[['home','Home','Home'],['activity','Activity','Activity'],['garage','Garage','My Garage']];
export function renderBottomNav({selected='home',assistantAction='cargpt',className=''}={}){
 const active=tabs.some(([id])=>id===selected)?selected:'home';
 return `<nav class="bottom-nav bottom-nav-9177 ${className}" aria-label="Main navigation" data-theme="cars24"><div class="bottom-nav-pill" data-selected="${active}"><span class="bottom-nav-selection" aria-hidden="true"></span>${tabs.map(([id,label,accessible])=>`<button type="button" class="bottom-nav-tab" data-action="bottom-nav" data-value="${id}" aria-label="${accessible}"${id===active?' aria-current="page"':''}><img src="${asset(id+'-'+(id===active?'active':'rest'))}" alt=""><span>${label}</span></button>`).join('')}</div><button type="button" class="bottom-nav-search" data-action="${assistantAction}" aria-label="Open CarGPT">${carGPTOrbMarkup()}</button></nav>`;
}

export function mountBottomNav(root){
 const disposeIndicator=mountLiquidIndicator(root);
 const nav=root.querySelector('.bottom-nav-9177');
 const scroll=root.querySelector('.bottom-nav-content > .flow-home-view, .bottom-nav-content > :is(.l1-home,.l1-view) .l1-scroll');
 const footer=scroll?.querySelector('.home-brand-footer, .l1-footer:has([data-footer-slogan])');
 if(!nav||!footer)return disposeIndicator;

 const opacityProperty='--bottom-nav-footer-opacity';
 let frame=0,previousOpacity=1;
 const update=()=>{
  frame=0;
  const navHeight=nav.getBoundingClientRect().height;
  if(!navHeight)return;
  const depth=Math.max(0,scroll.getBoundingClientRect().bottom-footer.getBoundingClientRect().top);
  const opacity=Math.max(0,1-depth/navHeight);
  if(opacity!==previousOpacity){
   root.style.setProperty(opacityProperty,opacity);
   previousOpacity=opacity;
  }
  const hidden=opacity===0;
  // A login sheet can independently make all underlying controls inert.
  if(nav.inert!==hidden&&!nav.hasAttribute('aria-hidden')){
   if(hidden&&nav.contains(root.ownerDocument.activeElement))root.focus({preventScroll:true});
   nav.inert=hidden;
  }
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
 const resize=new ResizeObserver(schedule);
 for(const node of [scroll,...scroll.children,footer,nav])resize.observe(node);
 scroll.addEventListener('scroll',schedule,{passive:true});
 schedule();

 return()=>{
  disposeIndicator();
  cancelAnimationFrame(frame);
  resize.disconnect();
  scroll.removeEventListener('scroll',schedule);
  root.style.removeProperty(opacityProperty);
  if(!nav.hasAttribute('aria-hidden'))nav.inert=false;
 };
}
