import {createEntryOrbSpeed} from './cargpt-entry-speed.js';
import {mountGlassLens} from './glass-lens.js';
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const carGPTOrbMarkup=({playbackRate=1}={})=>`<canvas class="cargpt-entry-live" data-cargpt-orb${playbackRate!==1?` data-playback-rate="${playbackRate}"`:''} aria-hidden="true"></canvas>`;
export function carGPTDiscoveryMarkup({surface='listing',carId=''}={}){
 const detail=surface==='detail',action=detail?'cdp-ask':'clp-cargpt';
 const prompts=['Show me all photos of this car','Book test drive for this car','Is this a good deal?','Show me similar cars'];
 return `<aside class="cargpt-discovery-entry" data-cargpt-discovery data-surface="${surface}" data-entry-key="${escape(surface+':'+carId)}" data-expanded="false" aria-label="CarGPT assistance">${detail?'<div class="cargpt-discovery-material" aria-hidden="true"></div>':''}<button type="button" class="bottom-nav-search cargpt-discovery-launcher" data-action="${action}" aria-label="${detail?'Ask CarGPT about this car':'Open CarGPT'}">${carGPTOrbMarkup()}</button>${detail?`<div class="cargpt-entry-nudges" role="region" aria-label="CarGPT suggestions" tabindex="0" inert>${prompts.map((label,index)=>`<button type="button" class="cargpt-entry-nudge" data-action="cdp-cargpt-query" data-value="${escape(label)}" data-cargpt-nudge="${index}">${escape(label)}</button>`).join('')}</div>`:''}</aside>`;
}

// CDP suggestions depend only on the main hero leaving the viewport, not price or scroll direction.
// Derive this again on route return; CLP stays compact.
export function mountCarGPTDiscovery(root,{excludeBottomNav=false}={}){
 let dead=false;const cleanups=[],placements=[];
 const surfaces=selector=>[...root.querySelectorAll(selector)].filter(node=>!excludeBottomNav||!node.closest('.bottom-nav-9177'));
 // Non-detail entries share Home coordinates; CDP keeps its original footer owner.
 // Move the existing assistance entry (including its live canvas) into the same
 // app overlay as Home's navigation; route-specific handlers stay delegated.
 for(const entry of root.querySelectorAll('[data-cargpt-discovery]:not([data-surface=detail])'))if(entry.parentElement!==root){placements.push({entry,parent:entry.parentNode,next:entry.nextSibling});root.append(entry);}
 for(const surface of surfaces('.bottom-nav-pill,.bottom-nav-search,.cargpt-discovery-material'))cleanups.push(mountGlassLens(surface));
 for(const canvas of surfaces('[data-cargpt-orb]')){
  let orb,speed,visible=false;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const update=()=>speed?.update({active:visible&&!document.hidden,reducedMotion:media.matches});
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update();});observer.observe(canvas);
  document.addEventListener('visibilitychange',update);media.addEventListener('change',update);
  import('./cargpt-rive.js').then(({mountRiveOrb})=>{if(dead)return;orb=mountRiveOrb(canvas,{playbackRate:2.8,variablePlayback:true});speed=createEntryOrbSpeed(state=>orb.update(state));update();}).catch(()=>{if(!dead)canvas.dataset.renderer='unavailable';});
  cleanups.push(()=>{observer.disconnect();document.removeEventListener('visibilitychange',update);media.removeEventListener('change',update);speed?.destroy();orb?.destroy();});
 }
 for(const entry of root.querySelectorAll('[data-cargpt-discovery]')){
  let keyboardScroll=false;
  const scroll=root.querySelector('.clp-scroll,.cdp-page-scroll'),rail=entry.querySelector('.cargpt-entry-nudges');
  if(entry.dataset.surface==='detail'){
   const resize=()=>entry.querySelector('.cargpt-discovery-launcher').style.setProperty('--c3-entry-travel',`${Math.max(0,entry.clientWidth-80)}px`);
   const observer=new ResizeObserver(resize);observer.observe(entry);resize();cleanups.push(()=>observer.disconnect());
  }
  if(!rail||!scroll)continue;
  const hero=scroll.querySelector('[data-section="2682-83460"]');
  const expand=value=>{
   if(entry.dataset.expanded===String(value))return;
   if(keyboardScroll)entry.dataset.instant='true';else delete entry.dataset.instant;
   entry.dataset.expanded=String(value);rail.inert=!value;
   if(!value&&rail.contains(document.activeElement))entry.querySelector('.cargpt-discovery-launcher').focus({preventScroll:true});
  };
  const reveal=()=>{
   const top=scroll.getBoundingClientRect().top;
   // Only the main hero passing above the viewport triggers the tray.
   // The price and later gallery images must not delay or reset it.
   expand(Boolean(hero&&hero.getBoundingClientRect().bottom<=top));
  };
  reveal();if(entry.dataset.expanded==='true')entry.dataset.instant='true';
  const geometry=new ResizeObserver(reveal);
  for(const node of [scroll,hero])if(node)geometry.observe(node);
  cleanups.push(()=>geometry.disconnect());
  const onKey=event=>{
   if(rail.contains(event.target)||event.target.matches('input,textarea,select,[contenteditable="true"]')||!['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(event.key))return;
   keyboardScroll=true;event.preventDefault();const top=scroll.scrollTop,page=scroll.clientHeight*.8;
   const amount=event.key==='ArrowDown'?40:event.key==='ArrowUp'?-40:event.key==='PageUp'||(event.key===' '&&event.shiftKey)?-page:page;
   const next=Math.max(0,Math.min(scroll.scrollHeight-scroll.clientHeight,event.key==='Home'?0:event.key==='End'?scroll.scrollHeight:top+amount));
   scroll.scrollTo({top:next,behavior:'instant'});reveal();
  };
  const onPointer=()=>{keyboardScroll=false;};
  root.addEventListener('keydown',onKey);scroll.addEventListener('scroll',reveal,{passive:true});scroll.addEventListener('pointerdown',onPointer,{passive:true});scroll.addEventListener('wheel',onPointer,{passive:true});
  const keyboard=event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();rail.scrollTo({left:event.key==='Home'?0:event.key==='End'?rail.scrollWidth:rail.scrollLeft+(event.key==='ArrowRight'?1:-1)*rail.clientWidth*.8,behavior:'instant'});};
  rail.addEventListener('keydown',keyboard);
  cleanups.push(()=>{root.removeEventListener('keydown',onKey);scroll.removeEventListener('scroll',reveal);scroll.removeEventListener('pointerdown',onPointer);scroll.removeEventListener('wheel',onPointer);rail.removeEventListener('keydown',keyboard);});
 }
 return()=>{
  dead=true;cleanups.forEach(dispose=>dispose());
  // Restore the renderer's original child ownership before its route unmount.
  // Otherwise the imperatively lifted overlay can survive into CarGPT itself.
  for(const {entry,parent,next}of placements)if(parent.isConnected)parent.insertBefore(entry,next?.parentNode===parent?next:null);else entry.remove();
 };
}
