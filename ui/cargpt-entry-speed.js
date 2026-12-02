// Entry-only Idle ambience; vary the Rive clock, never its state or colours.
export function createEntryOrbSpeed(render,{random=Math.random,schedule=setTimeout,cancel=clearTimeout}={}){
 let active=false,reducedMotion=false,dead=false,timer=null,playbackRate=2.8;
 const clear=()=>{if(timer!==null)cancel(timer);timer=null;};
 const chooseRate=()=>{
  let value=2.8+random()*.7;
  // Avoid nearly identical successive targets while keeping the full range.
  if(Math.abs(value-playbackRate)<.1)value=2.8+((value-2.8+.35)%.7);
  return value;
 };
 const paint=()=>render({phase:'idle',playbackRate,active,reducedMotion});
 const next=()=>{timer=schedule(()=>{
  timer=null;if(dead||!active||reducedMotion)return;
  playbackRate=chooseRate();
  paint();next();
 },2000+random()*3000);};
 return {
  update(state){
   if(dead)return;const wasRunning=active&&!reducedMotion;
   active=state.active;reducedMotion=state.reducedMotion;
   const running=active&&!reducedMotion;
   if(!running){clear();playbackRate=2.8;}
   else if(!wasRunning)playbackRate=chooseRate();
   paint();if(running&&!wasRunning)next();
  },
  destroy(){dead=true;clear();}
 };
}
