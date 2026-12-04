// Occasional navigation: 220ms ease-out, reversible and interruptible.
// Native snapshots retain the outgoing WebGL image without cloning Garage.
const duration=220,easing='cubic-bezier(.23,1,.32,1)';
export function createGarageTransition(app,read){
 const doc=app.ownerDocument,root=doc.documentElement,screen=app.closest('.screen');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let revision=0,active=null,committing=false,input='keyboard',navClone=null,navAnimations=[];
 const pointer=()=>{input='pointer';},keyboard=()=>{input='keyboard';};
 doc.addEventListener('pointerdown',pointer,true);
 doc.addEventListener('keydown',keyboard,true);
 const clear=()=>{
  delete root.dataset.garageTransition;
  for(const name of ['top','right','bottom','left','radius','nav-height'])root.style.removeProperty('--garage-transition-'+name);
 };
 const clearNav=()=>{navClone?.remove();navClone=null;for(const animation of navAnimations)animation.cancel();navAnimations=[];};
 const cancel=()=>{revision++;active?.skipTransition();active=null;clearNav();clear();};
 const commit=callback=>{committing=true;try{callback();}finally{committing=false;}};
 function navigate(to,callback){
  if(committing)return false;
  const {route,variant,authenticated}=read();
  const crosses=to!==route&&(to==='garage'||route==='garage'&&to==='home')&&(to!=='garage'||authenticated);
  cancel();
  if(variant!=='intent'||!crosses||input!=='pointer'||motion.matches)return false;
  const id=revision,direction=to==='garage'?'enter':'leave';
  const finish=()=>{if(id===revision){active=null;clearNav();clear();}};
  const box=screen.getBoundingClientRect(),scale=box.width/screen.offsetWidth;
  const clip={top:box.top,right:Math.max(0,innerWidth-box.right),bottom:Math.max(0,innerHeight-box.bottom),left:box.left,radius:parseFloat(getComputedStyle(screen).borderTopLeftRadius)*scale};
  for(const [name,value]of Object.entries(clip))root.style.setProperty('--garage-transition-'+name,value+'px');
  const oldNav=app.querySelector('.bottom-nav-intent');
  const oldHome=oldNav?.querySelector('[data-value="home"] img')?.getBoundingClientRect();
  const clone=oldNav?.cloneNode(true);
  if(clone){
   const originals=oldNav.querySelectorAll('canvas');
   clone.querySelectorAll('canvas').forEach((canvas,index)=>{canvas.width=originals[index].width;canvas.height=originals[index].height;canvas.getContext('2d')?.drawImage(originals[index],0,0);});
  }
  root.style.setProperty('--garage-transition-nav-height',(oldNav?.getBoundingClientRect().height||0)+'px');
  const update=()=>{
   if(id!==revision)return;
   commit(callback);
   // Keep navigation live and interactive; only the page uses native snapshots.
   if(clone){
    navClone=clone;clone.inert=true;clone.setAttribute('aria-hidden','true');
    clone.style.cssText=`zoom:${app.style.zoom};pointer-events:none;z-index:21`;
    screen.append(clone);
    const fade=clone.animate([{opacity:1},{opacity:0}],{duration:140,easing,fill:'forwards'});fade.id='garage-nav-out';navAnimations.push(fade);
   }
   const pill=app.querySelector('.bottom-nav-main,.bottom-nav-home-return');
   const home=pill?.querySelector('[data-value="home"] img')?.getBoundingClientRect();
   if(oldHome&&home){
    const travel=(oldHome.left+oldHome.width/2-home.left-home.width/2)/scale;
    const morph=pill.animate([{opacity:0,transform:`translateX(${travel}px)`},{opacity:1,transform:'translateX(0)'}],{duration,easing});
    morph.id='garage-nav-morph';navAnimations.push(morph);
   }
   for(const control of app.querySelectorAll('.bottom-nav-intent > .bottom-nav-search,.bottom-nav-intent > .bottom-nav-garage')){
    const reveal=control.animate([{opacity:0},{opacity:1}],{duration:180,easing});reveal.id='garage-nav-reveal';navAnimations.push(reveal);
   }
  };
  root.dataset.garageTransition=direction;
  if(typeof doc.startViewTransition==='function'){
   const transition=doc.startViewTransition(update);
   active=transition;
   transition.ready.catch(()=>{});
   transition.finished.then(finish,finish);
   return true;
  }
  // Older browsers keep the same immediate routing and animate only live incoming UI.
  update();
  const content=app.querySelector('.bottom-nav-content');
  const animation=content?.animate([{opacity:0,transform:`translateX(${direction==='enter'?24:-24}px)`},{opacity:1,transform:'translateX(0)'}],{duration,easing});
  active={skipTransition:()=>animation?.cancel()};
  if(animation)animation.finished.then(finish,finish);else finish();
  return true;
 }
 return {navigate,cancel,destroy(){cancel();doc.removeEventListener('pointerdown',pointer,true);doc.removeEventListener('keydown',keyboard,true);}};
}
