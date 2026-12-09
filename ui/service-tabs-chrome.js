const railPositions=new WeakMap();
const tabEasing='cubic-bezier(.22,1,.36,1)';

function mountRailDrag(rail){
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
 const listeners={pointerdown:start,pointermove:move,pointerleave:event=>{if(!drag?.active)end(event);},pointerup:end,pointercancel:end,lostpointercapture:end,click,dragstart};
 for(const [name,handler] of Object.entries(listeners))rail.addEventListener(name,handler,true);
 return()=>{for(const [name,handler] of Object.entries(listeners))rail.removeEventListener(name,handler,true);};
}

function mountTabRail(app){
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

/** The page body moves inside the live service header and bottom navigation. */
export function createServiceTabTransition(app){
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let active;
 const cancel=()=>{
  if(!active)return;
  const {layer,animations}=active;
  active=null;
  for(const animation of animations)animation.cancel();
  layer.remove();
  delete app.dataset.serviceTabTransition;
  motion.removeEventListener('change',reduce);
 };
 const reduce=()=>{if(motion.matches)cancel();};

 const switchTab=(tab,navigate)=>{
  cancel();
  const rail=tab.closest('.service-tabs');
  if(!rail||!app.contains(rail)||motion.matches)return navigate();
  const tabs=[...rail.querySelectorAll('.nav-tab')],offset=tabs.indexOf(tab)-tabs.findIndex(node=>node.classList.contains('active'));
  const scroll=rail.closest('.flow-home-view,.l1-scroll');
  const content=scroll?.closest('.bottom-nav-content');
  if(!offset||!content||typeof content.animate!=='function')return navigate();

  const screen=app.closest('.screen');
  const screenClass=screen.className,screenStyle=screen.style.cssText;
  const host=scroll.parentElement,hostClass=host.className;
  const old=app.getBoundingClientRect(),clipTop=rail.getBoundingClientRect().bottom;
  const width=app.offsetWidth,height=app.offsetHeight,scale=old.width/width;
  const positions=[scroll,...scroll.querySelectorAll('*')].flatMap(node=>node.scrollTop||node.scrollLeft?[[node,node.scrollTop,node.scrollLeft]]:[]);
  const header=scroll.querySelector('.home-header360,.service-header');
  const heights=header?[...header.children].filter(node=>!node.matches('.home-hero')).map(node=>[node,node.offsetHeight]):[];

  const result=navigate();
  const destination=app.querySelector('.service-tabs');
  if(content.isConnected||destination?.querySelector('.nav-tab.active')?.dataset.value!==tab.dataset.value)return result;
  const liveScroll=destination.closest('.flow-home-view,.l1-scroll');
  if(!liveScroll)return result;
  const next=app.getBoundingClientRect();
  const body=[...liveScroll.children].filter(node=>!node.matches('.home-header360,.service-header'));
  const banner=liveScroll.querySelector('.home-header360 > .home-hero');
  if(banner)body.unshift(banner);

  // Replace the retained controls with spacers so only the outgoing body is painted.
  for(const [node,size] of heights){
   const spacer=app.ownerDocument.createElement('div');
   spacer.style.height=`${size}px`;
   node.replaceWith(spacer);
  }
  host.className=hostClass;
  for(const node of content.querySelectorAll('[id]'))node.removeAttribute('id');
  const layer=app.ownerDocument.createElement('div'),scene=app.ownerDocument.createElement('div');
  layer.className='service-tab-motion-outgoing';
  layer.setAttribute('aria-hidden','true');
  layer.inert=true;
  layer.style.clipPath=`inset(${Math.max(0,(Math.max(clipTop,destination.getBoundingClientRect().bottom)-next.top)/scale)}px 0 0)`;
  scene.className=`${screenClass} service-tab-motion-source`;
  scene.style.cssText=screenStyle;
  Object.assign(scene.style,{top:`${(old.top-next.top)/scale}px`,left:`${(old.left-next.left)/scale}px`,width:`${width}px`,height:`${height}px`,borderRadius:'0',overflow:'visible'});
  scene.append(content);
  layer.append(scene);
  app.append(layer);
  for(const [node,top,left] of positions)node.scrollTo({top,left,behavior:'instant'});
  const distance=Math.sign(offset)*width;
  const animate=(node,from,to,id)=>{
   const animation=node.animate([{transform:`translateX(${from}px)`},{transform:`translateX(${to}px)`}],{duration:260,easing:tabEasing,fill:'both'});
   animation.id=id;
   return animation;
  };
  const animations=[animate(scene,0,-distance,'service-tab-exit'),...body.map(node=>animate(node,distance,0,'service-tab-enter'))];
  const startTime=animations[0].startTime??document.timeline.currentTime;
  for(const animation of animations)animation.startTime=startTime;
  const record={layer,animations};
  active=record;
  app.dataset.serviceTabTransition=offset>0?'forward':'back';
  motion.addEventListener('change',reduce);
  Promise.allSettled(animations.map(animation=>animation.finished)).then(()=>{if(active===record)cancel();});
  return result;
 };
 return {switchTab,cancel};
}
// Exit where the expanded 208px flow meets the compact 90px stack; keep 16px hysteresis.
const exit=208-90;
export const HEADER_SCROLL_BOUNDS=Object.freeze({exit,enter:exit+16,initial:exit+8});
/** One scroll root preserves the expanded header space while its controls remain sticky. */
export function mountServiceTabsChrome(app,{scrollTop}={}){
 const host=app.querySelector('.l1-home,.l1-view'),scroll=host?.querySelector('.l1-scroll'),header=host?.querySelector('.service-header');
 if(!host||!scroll||!header)return mountTabRail(app);
 const row=header.querySelector('.home-masthead,.brand-row'),search=header.querySelector('.header-search'),tabs=header.querySelector('.service-tabs');
 if(!row||!search||!tabs)return mountTabRail(app);
 const top=scrollTop??scroll.scrollTop,tabLeft=tabs.scrollLeft,document=host.ownerDocument;
 if(!header.classList.contains('has-home-masthead')){
  const expanded=header.offsetHeight,scale=header.getBoundingClientRect().height/expanded,origin=header.getBoundingClientRect().top;
  const y=node=>(node.getBoundingClientRect().top-origin)/scale;
  const searchTop=8;
  const geometry={'masthead-height':y(search)-searchTop,'row-top':y(row),'search-flow':y(tabs)-y(search)+searchTop,'tabs-flow':expanded-y(tabs)};
  for(const [name,value] of Object.entries(geometry))host.style.setProperty(`--service-${name}`,`${Math.round(value)}px`);
 }
 const wrap=(name,child)=>{const node=document.createElement('div');node.className=name;node.append(child);return node;};
 header.replaceChildren(wrap('service-masthead',row),wrap('service-search-rail',wrap('service-search-inner',search)),wrap('service-tabs-rail',tabs));
 host.classList.add('has-service-chrome');scroll.prepend(header);scroll.scrollTop=top;tabs.scrollTo({left:tabLeft,behavior:'instant'});
 const disposeRail=mountTabRail(app);
 let collapsed=Math.round(scroll.scrollTop)>HEADER_SCROLL_BOUNDS.initial;
 const update=()=>{
  const scrollTop=Math.round(scroll.scrollTop);
  if(collapsed?scrollTop<HEADER_SCROLL_BOUNDS.exit:scrollTop>HEADER_SCROLL_BOUNDS.enter)collapsed=!collapsed;
  host.classList.toggle('is-service-collapsed',collapsed);
  const card=scroll.querySelector('.journey-context:not([data-contextual-page="all"]) .journey-context-card');
  const bounds=card?.getBoundingClientRect(),viewport=scroll.getBoundingClientRect(),tabsBottom=tabs.getBoundingClientRect().bottom;
  host.classList.toggle('has-visible-context',!!bounds&&bounds.bottom>Math.max(viewport.top,tabsBottom)&&bounds.top<viewport.bottom);
  const anchor=scroll.querySelector('.clp-sticky-filter-anchor'),heading=scroll.querySelector('.clp-personalized-heading'),results=scroll.querySelector('.clp-results');
  if(anchor&&heading&&results){const visible=heading.getBoundingClientRect().bottom<=tabsBottom&&results.getBoundingClientRect().bottom>tabsBottom;anchor.classList.toggle('is-visible',visible);anchor.inert=!visible;anchor.setAttribute('aria-hidden',String(!visible));}
 };
 scroll.addEventListener('scroll',update,{passive:true});header.addEventListener('transitionend',update);update();
 const ready=requestAnimationFrame(()=>{update();host.classList.add('is-service-chrome-ready');});
 return()=>{disposeRail();cancelAnimationFrame(ready);scroll.removeEventListener('scroll',update);header.removeEventListener('transitionend',update);host.classList.remove('has-service-chrome','is-service-collapsed','is-service-chrome-ready','has-visible-context');};
}
