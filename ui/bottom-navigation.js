import {carGPTOrbMarkup} from './cargpt-discovery.js';
import {mountLiquidIndicator} from './liquid-indicator.js';
const asset=name=>`./assets/bottom-bar-9177/${name}.svg`;
const tabs=[['home','Home','Home'],['activity','Activity','Activity'],['garage','Garage','My Garage']];
// "Home - New" (Figma 375:21915) adds a Showroom tab, ordered Home/Activity/Showroom/Garage
// per later user direction; the `showrooms` destination and its bottom nav already exist for
// every shell, so the "new" shell is the only one that gains a way to reach it from the tab bar.
const newShellTabs=[tabs[0],tabs[1],['showrooms','Showroom','Showroom'],tabs[2]];
export function renderBottomNav({selected='home',assistantAction='cargpt',className='',variant='current'}={}){
 const activeTabs=variant==='new'?newShellTabs:tabs;
 const active=activeTabs.some(([id])=>id===selected)?selected:'home';
 if(variant==='intent'&&active==='garage')return `<nav class="bottom-nav bottom-nav-9177 bottom-nav-intent bottom-nav-intent-garage ${className}" aria-label="Main navigation" data-theme="cars24"><div class="bottom-nav-pill bottom-nav-home-return"><button type="button" class="bottom-nav-tab" data-action="bottom-nav" data-value="home" aria-label="Home"><img src="${asset('home-rest')}" alt=""><span>Home</span></button></div></nav>`;
 if(variant==='intent'){
  const tab=([id,label,accessible])=>`<button type="button" class="bottom-nav-tab" data-action="bottom-nav" data-value="${id}" aria-label="${accessible}"${id===active?' aria-current="page"':''}><img src="${asset(id+'-'+(id===active?'active':'rest'))}" alt=""><span>${label}</span></button>`;
  return `<nav class="bottom-nav bottom-nav-9177 bottom-nav-intent ${className}" aria-label="Main navigation" data-theme="cars24"><button type="button" class="bottom-nav-search" data-action="${assistantAction}" aria-label="Open CarGPT">${carGPTOrbMarkup()}</button><div class="bottom-nav-pill bottom-nav-main" data-selected="${active}"><span class="bottom-nav-selection" aria-hidden="true"></span>${tabs.slice(0,2).map(tab).join('')}</div><div class="bottom-nav-pill bottom-nav-garage">${tab(tabs[2])}</div></nav>`;
 }
 // The "showrooms" route id doesn't match its icon asset filenames (showroom-rest.svg,
 // not showrooms-rest.svg), so the icon stem is looked up separately from the tab id.
 const iconStem={showrooms:'showroom'};
 return `<nav class="bottom-nav bottom-nav-9177${variant==='new'?' bottom-nav-new':''} ${className}" aria-label="Main navigation" data-theme="cars24"><div class="bottom-nav-pill" data-selected="${active}"><span class="bottom-nav-selection" aria-hidden="true"></span>${activeTabs.map(([id,label,accessible])=>{const stem=iconStem[id]||id;return `<button type="button" class="bottom-nav-tab" data-action="bottom-nav" data-value="${id}" aria-label="${accessible}"${id===active?' aria-current="page"':''}><span class="bottom-nav-icon" aria-hidden="true"><img data-icon-state="rest" src="${asset(stem+'-rest')}" alt=""><img data-icon-state="active" src="${asset(stem+'-active')}" alt=""></span><span class="bottom-nav-label">${label}</span></button>`;}).join('')}</div><button type="button" class="bottom-nav-search" data-action="${assistantAction}" aria-label="Open CarGPT">${carGPTOrbMarkup()}</button></nav>`;
}

export function mountBottomNav(root){
 const disposeIndicator=root.querySelector('.bottom-nav-intent')?mountLiquidIndicator(root,{stateKey:'intent-bottom-navigation'}):mountLiquidIndicator(root);
 const nav=root.querySelector('.bottom-nav-9177');
 const scroll=root.querySelector('.bottom-nav-content > .flow-home-view, .bottom-nav-content :is(#l1-scroll,#page-scroll)')
  ||root.querySelector('garage-3d')?.shadowRoot?.querySelector('.g-scroll');
 if(!nav||!scroll)return disposeIndicator;

 const footer=scroll?.querySelector('.home-brand-footer, .l1-footer:has([data-footer-slogan])');
 const opacityProperty='--bottom-nav-footer-opacity';
 const position=()=>Math.max(0,Math.min(scroll.scrollTop,scroll.scrollHeight-scroll.clientHeight));
 const pastThreshold=top=>top>scroll.clientHeight*.5;
 let frame=0,previousOpacity=1,previousTop,downStart,hidden=false;
 const showBar=visible=>{
  hidden=!visible;
  nav.toggleAttribute('data-bottom-nav-scroll-hidden',hidden);
  root.style.setProperty('--bottom-nav-scroll-opacity',hidden?'0':'1');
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
  root.style.removeProperty('--bottom-nav-scroll-opacity');
  showBar(true);
 };
}
