const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
const split=text=>segmenter?Array.from(segmenter.segment(text),part=>part.segment):Array.from(text);
const minimumRate=76;
const maximumLagSeconds=.42;

export function createReplyReveal(feed,onSettled){
 const still=matchMedia('(prefers-reduced-motion: reduce), (forced-colors: active)');
 let node=null,target='',remaining=[],frame=0,lastTime=null,credit=0,rate=minimumRate;

 function pause(){
  if(frame)cancelAnimationFrame(frame);
  frame=0;lastTime=null;credit=0;
  delete feed.dataset.c3Revealing;
 }

 function append(text){
  const follow=feed.scrollHeight-feed.clientHeight-feed.scrollTop<24;
  const chunk=document.createElement('span');
  chunk.className='cargpt-stream-chunk';
  chunk.textContent=text;node.append(chunk);
  if(follow)feed.scrollTop=feed.scrollHeight;
 }

 function flush(){
  pause();remaining=[];
  if(node)node.textContent=target;
 }

 function draw(now){
  frame=0;
  if(still.matches||document.hidden){flush();onSettled();return;}
  credit+=rate*Math.min(now-(lastTime??now-16),48)/1000;
  lastTime=now;
  const count=Math.min(remaining.length,Math.floor(credit));
  if(count){append(remaining.splice(0,count).join(''));credit-=count;}
  if(remaining.length)frame=requestAnimationFrame(draw);
  else{pause();onSettled();}
 }

 return {
  get pending(){return frame!==0;},
  update(visible,text,active){
   if(node!==visible){pause();node=visible;target='';remaining=[];}
   if(!node)return;
   if(text===target)return;
   target=text;
   if(still.matches||document.hidden||(!active&&!node.textContent&&!frame)){flush();return;}
   const shown=node.textContent;
   if(!text.startsWith(shown)){
    // A provider revision can replace the end of a partial word.
    const before=split(shown),after=split(text);
    const changed=before.findIndex((unit,index)=>unit!==after[index]);
    node.textContent=before.slice(0,changed).join('');
   }
   remaining=split(text.slice(node.textContent.length));
   rate=Math.max(minimumRate,remaining.length/maximumLagSeconds);
   if(remaining.length&&!frame){feed.dataset.c3Revealing='';frame=requestAnimationFrame(draw);}
  },
  destroy(){pause();node=null;remaining=[];},
 };
}
