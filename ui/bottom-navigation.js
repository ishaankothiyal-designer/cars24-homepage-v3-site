import {mountLiquidIndicator} from './liquid-indicator.js';
const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/** The place of the bar in a page. `renderCoreMarkup` puts the React component BottomBar there. */
export function renderBottomNav({selected='home',assistantAction='cargpt',className='',variant='current'}={}){
 return `<bottom-bar selected="${escape(selected)}" variant="${escape(variant)}" assistant-action="${escape(assistantAction)}" class="${escape(className)}"></bottom-bar>`;
}

/** A page can have its own rules for when the bar goes: `presence` is told how far it has scrolled, and tells the bar. */
export function mountBottomNav(root,{presence=null}={}){
 const disposeIndicator=root.querySelector('.bottom-nav-intent')?mountLiquidIndicator(root,{stateKey:'intent-bottom-navigation'}):mountLiquidIndicator(root);
 const nav=root.querySelector('.bottom-nav-9177');
 const scroll=root.querySelector('.bottom-nav-content > .flow-home-view, .bottom-nav-content :is(#l1-scroll,#page-scroll)')
  ||root.querySelector('garage-3d')?.shadowRoot?.querySelector('.g-scroll');
 if(!nav||!scroll)return disposeIndicator;

 const footer=scroll.querySelector('.brand-footer,.hn-brand-footer');
 const opacityProperty='--bottom-nav-footer-opacity';
 const position=()=>Math.max(0,Math.min(scroll.scrollTop,scroll.scrollHeight-scroll.clientHeight));
 const pastThreshold=top=>top>scroll.clientHeight*.5;
 let frame=0,previousOpacity=1,previousTop,directionStart,scrollDirection=0,hidden=false;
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
  if(previousTop===undefined)previousTop=directionStart=top;
  if(!presence&&!pastThreshold(top)&&hidden)showBar(true);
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
  if(presence){presence.follow(scroll.scrollTop,scroll.scrollHeight-scroll.clientHeight);schedule();return;}
  const top=position();
  if(previousTop===undefined){previousTop=directionStart=top;}
  const delta=top-previousTop;
  if(!pastThreshold(top)){
   directionStart=top;
   scrollDirection=0;
   if(hidden)showBar(true);
  }else if(delta!==0){
   const nextDirection=Math.sign(delta);
   if(nextDirection!==scrollDirection){
    directionStart=previousTop;
    scrollDirection=nextDirection;
   }
   const travel=Math.abs(top-directionStart);
   if(scrollDirection<0&&hidden&&travel>=8)showBar(true);
   else if(scrollDirection>0&&!hidden&&travel>=12)showBar(false);
  }
  previousTop=top;
  schedule();
 };
 const resize=new ResizeObserver(schedule);
 for(const node of [scroll,...scroll.children,nav])resize.observe(node);
 if(footer)resize.observe(footer);
 scroll.addEventListener('scroll',onScroll,{passive:true});
 const stopListening=presence?.listen(isAway=>showBar(!isAway));
 schedule();

 return()=>{
  disposeIndicator();
  stopListening?.();
  cancelAnimationFrame(frame);
  resize.disconnect();
  scroll.removeEventListener('scroll',onScroll);
  root.style.removeProperty(opacityProperty);
  root.style.removeProperty('--bottom-nav-scroll-opacity');
  showBar(true);
 };
}
