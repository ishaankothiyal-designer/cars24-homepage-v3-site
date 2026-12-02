// One continuous surface travels between the launcher and the conversation.
let active=null,origin=null;
const fallbackEase='cubic-bezier(0.23, 1, 0.32, 1)';
const expanded={transform:'translate(0px, 0px) scale(1)',clipPath:'inset(0px 0px 0px 0px round 0px)',opacity:1};

function anchorBox(trigger,app){
 if(!trigger?.isConnected||!app)return null;
 const a=trigger.getBoundingClientRect(),b=app.getBoundingClientRect();
 if(!a.width||!a.height||!b.width||!b.height)return null;
 return {x:(a.left+a.width/2-b.left)/b.width,y:(a.top+a.height/2-b.top)/b.height,w:a.width/b.width,h:a.height/b.height};
}
function collapsed(app,anchor){
 const w=app.clientWidth,h=app.clientHeight,s=Math.max(.02,anchor.w,anchor.h);
 const x=Math.max(0,(w-anchor.w*w/s)/2),y=Math.max(0,(h-anchor.h*h/s)/2),radius=Math.min(anchor.w*w,anchor.h*h)/(2*s);
 return {transform:`translate(${(anchor.x-.5)*w}px, ${(anchor.y-.5)*h}px) scale(${s})`,clipPath:`inset(${y}px ${x}px ${y}px ${x}px round ${radius}px)`,opacity:1};
}
function timing(app,direction,reduced){
 const css=getComputedStyle(app);
 const returning=direction==='leave'&&!reduced;
 return {duration:parseFloat(css.getPropertyValue(reduced?'--c3-resume-duration':direction==='enter'?'--c3-open-duration':'--c3-close-duration'))||(reduced?150:280),easing:css.getPropertyValue(returning?'--c3-close-ease':'--c3-ease').trim()||(returning?'cubic-bezier(0.32, 0.72, 0, 1)':fallbackEase),fill:'both'};
}
function reverse(action,direction){
 if(!active)return false;
 if(active.direction===direction)return true;
 active.direction=direction;active.onFinish=action;active.reversed=!active.reversed;
 if(active.animation)active.animation.reverse();
 return true;
}
function run(direction,commit,context){
 const {app,screen}=context,page=document.documentElement;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const native=typeof document.startViewTransition==='function';
 const record={direction,onFinish:null,reversed:false,animation:null,styles:[]};active=record;
 const set=(node,name,value)=>{record.styles.push([node,name,node.style.getPropertyValue(name)]);node.style.setProperty(name,value);};
 const finish=()=>{const done=record.onFinish;record.onFinish=null;done?.();};
 const cleanup=()=>{
  record.animation?.cancel();
  for(const [node,name,value] of record.styles)if(value)node.style.setProperty(name,value);else node.style.removeProperty(name);
  if(active===record){active=null;delete page.dataset.cargptScreenTransition;}
 };
 const animate=(target,pseudoElement)=>{
  // On return use the restored launcher's current position, including viewport changes.
  const frame=native?screen:app,previousBox=native?context.box:context.appBox;
  const targetBox=direction==='leave'?anchorBox(context.findTrigger?.(),frame)||previousBox:previousBox;
  const small=targetBox?collapsed(frame,targetBox):{...expanded,opacity:0};
  // Keep the return leg solid until near the launcher, then hand off to its live orb.
  const frames=reduced?(direction==='leave'?[{opacity:1},{opacity:0}]:[{opacity:0},{opacity:1}]):direction==='leave'?[expanded,{opacity:1,offset:.8},{...small,opacity:0}]:[small,expanded];
  record.animation=target.animate(frames,{...timing(app,direction,reduced),...(pseudoElement?{pseudoElement}:{})});
  if(record.reversed)record.animation.reverse();
  record.animation.finished.then(finish,()=>{}).finally(()=>{if(!native)cleanup();});
 };
 if(!native){
  if(direction==='enter'){
   commit();const view=app.querySelector('.cargpt-view');if(view)animate(view);else cleanup();
  }else{
   const view=app.querySelector('.cargpt-view');
   if(view){record.onFinish=commit;animate(view);}else{commit();cleanup();}
  }
  return;
 }
 // Native snapshots keep the real previous page behind the moving screen, in both directions.
 page.dataset.cargptScreenTransition=direction;
 const bounds=screen.getBoundingClientRect();
 set(page,'view-transition-name','none');set(screen,'view-transition-name','c24-cargpt-screen');
 for(const [selector,name] of [['.status-bar','c24-cargpt-status'],['.dynamic-island','c24-cargpt-island']]){const node=screen.querySelector(selector);if(node)set(node,'view-transition-name',name);}
 set(page,'--c3-screen-clip',`inset(${bounds.top}px ${innerWidth-bounds.right}px ${innerHeight-bounds.bottom}px ${bounds.left}px round ${getComputedStyle(screen).borderTopLeftRadius})`);
 record.transition=document.startViewTransition(commit);
 record.transition.ready.then(()=>animate(page,`::view-transition-${direction==='enter'?'new':'old'}(c24-cargpt-screen)`)).catch(()=>{});
 record.transition.updateCallbackDone.catch(()=>{});
 record.transition.finished.catch(()=>{}).then(()=>{finish();cleanup();});
}

export function revealCarGPT({trigger,anchor=trigger,enter,findTrigger}) {
 if(reverse(enter,'enter'))return;
 const app=document.querySelector('#app'),screen=app?.closest('.screen'),box=anchorBox(anchor,screen);
 origin=app&&screen?{app,screen,box,appBox:anchorBox(anchor,app),findTrigger}:null;
 // Keyboard and programmatic navigation stay immediate.
 if(!origin||!trigger){enter();return;}
 run('enter',enter,origin);
}
export function leaveCarGPT(view,close,{instant=false}={}) {
 if(instant){if(active){active.onFinish=null;active.transition?.skipTransition();active.animation?.cancel();}close();return;}
 if(reverse(close,'leave'))return;
 if(!view||!origin?.app){close();return;}
 run('leave',close,origin);
}
