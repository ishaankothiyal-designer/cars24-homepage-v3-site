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
 const scroll=root.querySelector('.bottom-nav-content > .flow-home-view, .bottom-nav-content :is(#l1-scroll,#page-scroll)')
  ||root.querySelector('garage-3d')?.shadowRoot?.querySelector('.g-scroll');
 if(!nav||!scroll)return disposeIndicator;

 const footer=scroll?.querySelector('.home-brand-footer, .l1-footer:has([data-footer-slogan])');
 const opacityProperty='--bottom-nav-footer-opacity';
 const position=()=>Math.max(0,Math.min(scroll.scrollTop,scroll.scrollHeight-scroll.clientHeight));
 const pastThreshold=top=>top>2*scroll.clientHeight;
 let frame=0,previousOpacity=1,previousTop,downStart,hidden=false;
 const showBar=visible=>{
  hidden=!visible;
  nav.toggleAttribute('data-bottom-nav-scroll-hidden',hidden);
  // A login sheet independently makes its underlying controls inert.
  if(nav.inert!==hidden&&!nav.hasAttribute('aria-hidden')){
   if(hidden&&nav.contains(root.ownerDocument.activeElement))root.focus({preventScroll:true});
   nav.inert=hidden;
  }
 };
 const update=()=>{
  frame=0;
  const top=position();
  if(previousTop===undefined)previousTop=downStart=top;
  if(!pastThreshold(top)&&hidden)showBar(true);
  if(!footer)return;
  const navHeight=nav.getBoundingClientRect().height;
  if(!navHeight)return;
  const depth=Math.max(0,scroll.getBoundingClientRect().bottom-footer.getBoundingClientRect().top);
  const opacity=Math.max(0,1-depth/navHeight);
  if(opacity!==previousOpacity){
   root.style.setProperty(opacityProperty,opacity);
   previousOpacity=opacity;
  }
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};
 const onScroll=()=>{
  const top=position();
  if(previousTop===undefined||top<previousTop||!pastThreshold(top)){
   downStart=top;
   if(hidden)showBar(true);
  }else if(!hidden&&top>previousTop&&top-downStart>=2){
   showBar(false);
  }
  previousTop=top;
  schedule();
 };
 const resize=new ResizeObserver(schedule);
 for(const node of [scroll,...scroll.children,nav])resize.observe(node);
 if(footer)resize.observe(footer);
 scroll.addEventListener('scroll',onScroll,{passive:true});
 schedule();

 return()=>{
  disposeIndicator();
  cancelAnimationFrame(frame);
  resize.disconnect();
  scroll.removeEventListener('scroll',onScroll);
  root.style.removeProperty(opacityProperty);
  showBar(true);
 };
}
