/* DOM adaptation of Glassy UI lib/liquid-motion.ts, MIT.
 * Copyright (c) 2026 Glassy UI contributors. See ../GLASSYUI-LICENSE.
 * Leading/trailing edge springs retain position AND velocity across route renders.
 */
const states=new WeakMap();
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const spring=value=>({value,velocity:0,target:value,response:.26,bounce:.22});
export function stepSpring(s,dt,snap=false){
 if(snap){s.value=s.target;s.velocity=0;return false;}
 const steps=Math.max(1,Math.ceil(dt*120)),h=dt/steps,k=(2*Math.PI/s.response)**2,c=4*Math.PI*(1-s.bounce)/s.response;
 for(let i=0;i<steps;i++){s.velocity+=(-k*(s.value-s.target)-c*s.velocity)*h;s.value+=s.velocity*h;}
 if(Math.abs(s.value-s.target)<.02&&Math.abs(s.velocity)<.2){s.value=s.target;s.velocity=0;return false;}
 return true;
}

export function mountLiquidIndicator(root,{
 pillSelector='.bottom-nav-9177 .bottom-nav-pill',
 indicatorSelector='.bottom-nav-selection',
 itemSelector='.bottom-nav-tab',
 selectedSelector='[aria-current="page"]',
 stateKey=pillSelector,
 radio=false
}={}){
 const pill=root.querySelector(pillSelector),indicator=pill?.querySelector(indicatorSelector);
 if(!indicator)return()=>{};
 const items=[...pill.querySelectorAll(itemSelector)],selected=()=>items.find(n=>n.matches(selectedSelector));
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const target=indicator.offsetLeft,width=indicator.offsetWidth;
 const controls=states.get(root)||new Map();
 let state=controls.get(stateKey),initial=!state;
 if(!state)state={left:spring(target),right:spring(target+width),lift:spring(0),keyboard:false};
 controls.set(stateKey,state);
 states.set(root,controls);
 let frame=0,last=0,held=false,drag=null,swallow=false,dead=false;
 const paint=()=>{
  const rawWidth=state.right.value-state.left.value;
  const lift=motion.matches?0:Math.max(state.lift.value,0)*.25;
  const drawnWidth=width+(rawWidth-width)*.25+lift*2;
  const drawnHeight=1+(clamp(1/Math.sqrt(Math.max(rawWidth/width,1)),.8,1)-1)*.25+lift*.025;
  const left=(state.left.value+state.right.value-drawnWidth)/2;
  indicator.style.transform=state.left.value===state.left.target&&state.right.value===state.right.target&&state.lift.value===0?'none':`translate3d(${left-target}px,0,0) scale(${drawnWidth/width},${drawnHeight})`;
  indicator.style.transformOrigin='0 50%';
  if(radio)indicator.style.setProperty('--liquid-lift',String(lift*4));
  pill.dataset.liquidMoving=String(frame!==0);
  pill.dataset.liquidLift=lift.toFixed(3);
 };
 const tick=now=>{
  frame=0;if(dead)return;
  const dt=last?Math.min((now-last)/1000,.05):1/60;last=now;
  const travelling=Math.max(Math.abs(state.left.velocity),Math.abs(state.right.velocity))>90;
  state.lift.target=held||drag?.active||travelling?1:0;
  let moving=false;
  for(const s of [state.left,state.right,state.lift])moving=stepSpring(s,dt,motion.matches)||moving;
  if(moving)frame=requestAnimationFrame(tick);else last=0;
  paint();
 };
 const start=()=>{if(!dead&&!frame)frame=requestAnimationFrame(tick);};
 const aim=(left,snap=false,dragging=false)=>{
  const direction=left+width/2-(state.left.value+state.right.value)/2;
  for(const [edge,s]of [['left',state.left],['right',state.right]]){
   const leading=direction>0?edge==='right':edge==='left';
   s.response=dragging?(leading ? .1 : .18):(leading ? .2 : .3);
   s.bounce=dragging?(leading ? .12 : .04):(leading ? .32 : .12);
   s.target=left+(edge==='right'?width:0);
   if(snap)stepSpring(s,0,true);
  }
  if(snap){state.lift.target=0;stepSpring(state.lift,0,true);paint();}
  else{paint();start();}
 };
 const x=event=>{const rect=pill.getBoundingClientRect();return(event.clientX-rect.left)*pill.offsetWidth/rect.width;};
 const resting=()=>selected()?.offsetLeft??target;
 const down=event=>{
  const button=event.target.closest(itemSelector);
  if(event.button!==0||!event.isPrimary||!button)return;
  held=true;state.keyboard=false;start();
  if(button===selected())drag={id:event.pointerId,start:x(event),offset:x(event)-(state.left.target+width/2),active:false};
 };
 const move=event=>{
  if(!drag||event.pointerId!==drag.id)return;
  if(!drag.active&&Math.abs(x(event)-drag.start)<4)return;
  if(!drag.active){drag.active=true;pill.setPointerCapture(event.pointerId);pill.dataset.liquidDragging='true';}
  const centre=clamp(x(event)-drag.offset,items[0].offsetLeft+width/2,items.at(-1).offsetLeft+width/2);
  aim(centre-width/2,motion.matches,true);event.preventDefault();
 };
 const release=event=>{
  if(!drag&&!held)return;
  if(drag&&event.pointerId!==drag.id)return;
  const current=drag;drag=null;held=false;delete pill.dataset.liquidDragging;
  if(current?.active){
   swallow=event.type==='pointerup';
   if(pill.hasPointerCapture(current.id))pill.releasePointerCapture(current.id);
   if(event.type==='pointerup'){
    const centre=(state.left.target+state.right.target)/2;
    const nearest=items.reduce((a,b)=>Math.abs(b.offsetLeft+width/2-centre)<Math.abs(a.offsetLeft+width/2-centre)?b:a);
    if(radio)state.pointerFocus=true;
    swallow=false;nearest.click();swallow=true;
   }
   event.preventDefault();
  }
  if(!dead)aim(resting(),motion.matches);
  start();
 };
 const click=event=>{
  if(swallow){event.preventDefault();event.stopImmediatePropagation();swallow=false;return;}
  if(radio&&event.detail>0&&event.target.closest(itemSelector))state.pointerFocus=true;
 };
 const clearPointerFocus=()=>delete pill.dataset.liquidPointerFocus;
 const key=event=>{
  const item=event.target.closest(itemSelector);
  if(!item)return;
  clearPointerFocus();
  if(['Enter',' '].includes(event.key))state.keyboard=true;
  const horizontal=['ArrowLeft','ArrowRight','Home','End'];
  if(!horizontal.includes(event.key)&&!(radio&&['ArrowUp','ArrowDown'].includes(event.key)))return;
  event.preventDefault();state.keyboard=true;
  const i=items.indexOf(item);
  const direction=['ArrowRight','ArrowDown'].includes(event.key)?1:-1;
  const next=event.key==='Home'?0:event.key==='End'?items.length-1:(i+direction+items.length)%items.length;
  items[next].focus({preventScroll:true});items[next].click();
 };
 const changed=()=>{if(motion.matches){cancelAnimationFrame(frame);frame=0;aim(resting(),true);}};
 const keyboard=state.keyboard;
 // Activity restores focus on its new button after replacing the control.
 if(state.pointerFocus)pill.dataset.liquidPointerFocus='true';
 state.pointerFocus=false;
 aim(target,initial||motion.matches||(keyboard&&!radio));state.keyboard=false;
 if(keyboard)queueMicrotask(()=>{if(!dead)selected()?.focus({preventScroll:true});});
 motion.addEventListener('change',changed);
 pill.addEventListener('pointerdown',down);pill.addEventListener('pointermove',move);
 pill.addEventListener('click',click,true);pill.addEventListener('keydown',key);
 if(radio)pill.addEventListener('focusout',clearPointerFocus);
 window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
 return()=>{dead=true;cancelAnimationFrame(frame);frame=0;motion.removeEventListener('change',changed);pill.removeEventListener('pointerdown',down);pill.removeEventListener('pointermove',move);pill.removeEventListener('click',click,true);pill.removeEventListener('keydown',key);if(radio)pill.removeEventListener('focusout',clearPointerFocus);window.removeEventListener('pointerup',release);window.removeEventListener('pointercancel',release);};
}
