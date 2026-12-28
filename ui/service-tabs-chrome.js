const railPositions=new WeakMap();
const tabEasing='cubic-bezier(.22,1,.36,1)';
const indicatorMotion={duration:240,easing:tabEasing};

export function animateTabIndicator(indicator,from,to){
 return indicator.animate([{transform:`translateX(${from}px)`},{transform:`translateX(${to}px)`}],indicatorMotion);
}

export function readTabIndicator(indicator){
 const transform=getComputedStyle(indicator).transform;
 return transform==='none'?0:new DOMMatrixReadOnly(transform).m41;
}

/** With a mouse a row of tabs is dragged, as with a finger. */
export function mountRailDrag(rail){
 let drag=null,suppressClick=false;
 const start=event=>{
  if(event.pointerType!=='mouse'||event.button!==0)return;
  suppressClick=false;
  drag={id:event.pointerId,x:event.clientX,y:event.clientY,left:rail.scrollLeft};
 };
 const move=event=>{
  if(drag?.id!==event.pointerId)return;
  const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
  if(!drag.active){
   if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>6){drag=null;return;}
   if(Math.abs(dx)<6)return;
   drag.active=true;suppressClick=true;
   rail.setPointerCapture(event.pointerId);
  }
  event.preventDefault();
  rail.scrollTo({left:drag.left-dx*rail.offsetWidth/rail.getBoundingClientRect().width,behavior:'instant'});
 };
 const end=()=>{drag=null;};
 const click=event=>{if(suppressClick&&event.detail){event.preventDefault();event.stopPropagation();suppressClick=false;}};
 const dragstart=event=>event.preventDefault();
 const listeners={pointerdown:start,pointermove:move,pointerleave:event=>{if(event.target===rail&&!drag?.active)end(event);},pointerup:end,pointercancel:end,lostpointercapture:end,click,dragstart};
 for(const [name,handler] of Object.entries(listeners))rail.addEventListener(name,handler,true);
 return()=>{for(const [name,handler] of Object.entries(listeners))rail.removeEventListener(name,handler,true);};
}

/** The tabs of the pages that are no service page: the ownership cards and the activity. */
export function mountServiceTabs(app){
 const rail=app.querySelector('.service-tabs'),active=rail?.querySelector('.nav-tab.active');
 if(!rail||!active)return()=>{};
 const previous=railPositions.get(app),media=matchMedia('(prefers-reduced-motion: reduce)');
 if(previous)rail.scrollTo({left:previous.left,behavior:'instant'});
 const tabs=[...rail.querySelectorAll('.nav-tab')],activeIndex=tabs.indexOf(active);
 const direction=previous&&previous.activeIndex!==activeIndex?Math.sign(activeIndex-previous.activeIndex):previous?.direction??1;
 const artwork=tabs.flatMap(tab=>[...tab.querySelectorAll('[data-tab-art]')].map(layer=>({
  layer,key:`${tab.dataset.value}:${layer.dataset.tabArt}`,
 })));
 const artAnimations=[];
 // The route remounts the strip, so a rapid switch starts from its last painted opacity.
 if(previous?.action===active.dataset.action&&!media.matches){
  for(const {layer,key} of artwork){
   const from=previous.artwork.get(key),to=Number(getComputedStyle(layer).opacity);
   if(from!==undefined&&Math.abs(from-to)>.001){
    const fade=layer.animate([{opacity:from},{opacity:to}],{duration:160,easing:'ease-in-out'});
    artAnimations.push(fade);
   }
  }
 }
 rail.classList.add('has-moving-indicator');
 let target=active.offsetLeft,width=active.offsetWidth;
 const indicator=rail.ownerDocument.createElement('span');
 indicator.className='service-tab-indicator';indicator.setAttribute('aria-hidden','true');indicator.style.width=width+'px';indicator.style.transform=`translateX(${target}px)`;
 rail.append(indicator);
 let animation;
 const settle=()=>{animation?.cancel();animation=null;};
 if(previous&&previous.indicator!==target&&!media.matches)animation=indicator.animate([{transform:`translateX(${previous.indicator}px)`},{transform:`translateX(${target}px)`}],{duration:240,easing:tabEasing});
 const inset=parseFloat(getComputedStyle(rail).paddingLeft)||0,left=rail.scrollLeft;
 const neighbor=tabs[activeIndex+direction],activeEnd=target+active.offsetWidth;
 const pairStart=Math.min(target,neighbor?.offsetLeft??target);
 const pairEnd=Math.max(activeEnd,neighbor?neighbor.offsetLeft+neighbor.offsetWidth:activeEnd);
 const pairFits=pairEnd-pairStart<=rail.clientWidth-2*inset;
 const start=pairFits?pairStart:target,end=pairFits?pairEnd:activeEnd;
 const next=Math.max(0,Math.min(rail.scrollWidth-rail.clientWidth,start-inset,Math.max(left,end-rail.clientWidth+inset)));
 if(Math.abs(next-left)>1)rail.scrollTo({left:next,behavior:previous&&!media.matches?'smooth':'instant'});
 const cancelArtwork=()=>artAnimations.forEach(animation=>animation.cancel());
 const reduced=()=>{if(media.matches){settle();cancelArtwork();rail.scrollTo({left:next,behavior:'instant'});}};
 media.addEventListener('change',reduced);
 const disposeDrag=mountRailDrag(rail);
 const resize=new ResizeObserver(()=>{
  const offset=active.offsetLeft,size=active.offsetWidth;
  if(offset===target&&size===width)return;
  settle();target=offset;width=size;
  indicator.style.width=width+'px';indicator.style.transform=`translateX(${target}px)`;
 });
 resize.observe(rail);resize.observe(active);
 return()=>{
  resize.disconnect();
  const transform=getComputedStyle(indicator).transform;
  const paintedArtwork=new Map(artwork.map(({layer,key})=>[key,Number(getComputedStyle(layer).opacity)]));
  railPositions.set(app,{left:rail.scrollLeft,activeIndex,direction,indicator:transform==='none'?target:new DOMMatrixReadOnly(transform).m41,action:active.dataset.action,artwork:paintedArtwork});
  settle();cancelArtwork();disposeDrag();media.removeEventListener('change',reduced);
 };
}

// Exit where the expanded 208px flow meets the compact 90px stack; keep 16px hysteresis.
const exit=208-90;
export const HEADER_SCROLL_BOUNDS=Object.freeze({exit,enter:exit+16,initial:exit+8});
