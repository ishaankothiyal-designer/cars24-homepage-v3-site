const searchBar='[data-testid="search-input-v2"]';
const headerParts='.clp-header,.clp-search-rail,.clp-banner-space';
const entryBar='.home-search,.header-search,.clp-search,[data-action="search"]';
const duration=300,easing='cubic-bezier(.42,0,.58,1)';
const sourceOut='cubic-bezier(.18,.8,.32,1)',sourceIn='cubic-bezier(.68,0,.82,.2)';
const statusSwap={enter:.1,leave:.9};
const cssText=(node,pseudo)=>{const css=getComputedStyle(node,pseudo);return [...css].map(name=>`${name}:${css.getPropertyValue(name)};`).join('');};
const painted=(node,frame)=>{const box=node.getBoundingClientRect();return box.width>0&&box.height>0&&box.bottom>frame.top&&box.top<frame.bottom&&box.right>frame.left&&box.left<frame.right;};
function paintedClone(node){
 const clone=node.cloneNode(true),originals=[node,...node.querySelectorAll('*')],copies=[clone,...clone.querySelectorAll('*')];
 copies.forEach((copy,index)=>{copy.style.cssText=cssText(originals[index]);copy.removeAttribute('id');if(copy instanceof HTMLInputElement)copy.value=originals[index].value;});
 return clone;
}

export function createSearchTransition(app){
 let active=null,committing=false,hasOrigin=false;
 const screen=app.closest('.screen'),page=document.documentElement;
 const status=screen?.querySelector('.status-bar'),statusIcons=status?.querySelector('.status-icons');
 const findHeaders=source=>{
  const home=source?.closest('.home-header360'),header=source?.closest('.app-header'),clp=source?.closest('.clp-source');
  const nodes=home?[...home.querySelectorAll('.home-masthead-group,.home-search-sticky,.home-service-tabs,.home-hero')]:
   header?(header.querySelector('.service-masthead')?[...header.querySelectorAll('.service-masthead,.service-search-rail,.service-tabs-rail')]:[header]):[...(clp?.querySelectorAll(headerParts)||[])];
  const l1Banner=header?.closest('.l1-home,.l1-view')?.querySelector('.l1-scroll > .home-hero');
  if(l1Banner&&painted(l1Banner,l1Banner.parentElement.getBoundingClientRect()))nodes.push(l1Banner);
  const frame=screen.getBoundingClientRect();
  return nodes.filter(node=>painted(node,frame));
 };
 const findEntry=()=>{const focused=document.activeElement?.closest?.(entryBar);return focused&&app.contains(focused)&&painted(focused,screen.getBoundingClientRect())?focused:[...app.querySelectorAll(entryBar)].find(node=>painted(node,screen.getBoundingClientRect()));};
 function cleanup(record){
  if(record.cleaned)return;record.cleaned=true;
  if(record.frame!=null)cancelAnimationFrame(record.frame);
  record.animations?.forEach(animation=>animation.cancel());record.layer?.remove();record.canvas?.remove();
  for(const [node,name,value] of record.styles){if(value)node.style.setProperty(name,value);else node.style.removeProperty(name);}
  record.observer?.disconnect();
  if(active===record){active=null;if(record.direction==='leave')hasOrigin=false;delete page.dataset.searchPageTransition;}
 }
 function cancel(){const record=active;if(!record)return;record.cancelled=true;record.transition?.skipTransition();cleanup(record);}
 function targetReady(record,direction){return new Promise(resolve=>{
  const locate=()=>direction==='enter'?app.querySelector(searchBar):findEntry(),found=locate();if(found){resolve(found);return;}
  let timer;
  const finish=node=>{record.observer?.disconnect();clearTimeout(timer);resolve(node);};
  record.observer=new MutationObserver(()=>{const node=locate();if(node)finish(node);});
  record.observer.observe(app,{childList:true,subtree:true});timer=setTimeout(()=>finish(null),600);
 });}
 function retainCanvas(){
  const canvas=document.createElement('div');
  canvas.className='search-motion-canvas';canvas.setAttribute('aria-hidden','true');
  canvas.style.background=getComputedStyle(screen).background;
  for(const pseudo of ['::before','::after']){
   if(getComputedStyle(screen,pseudo).content==='none')continue;
   const mesh=document.createElement('div');mesh.style.cssText=cssText(screen,pseudo);
   mesh.style.animation='none';canvas.append(mesh);
  }
  return canvas;
 }
 function retainViewport(source){
  const frame=screen.getBoundingClientRect(),box=app.getBoundingClientRect(),scale=frame.width/screen.clientWidth,zoom=parseFloat(getComputedStyle(app).zoom)||1;
  const nodes=[...app.children],searchRoot=app.querySelector('#unified-search-root'),searchView=searchRoot?.firstElementChild;
  const headers='.home-masthead-group,.home-search-sticky,.home-search-inner,.home-masthead,.home-brand-row,.home-brand-logo,.home-location,.home-header-actions,.app-header,.service-masthead,.service-search-rail,.service-search-inner,.service-tabs-rail,.nav-tabs,.home-service-tabs';
  const movingHeaders=findHeaders(source),banner=movingHeaders.find(node=>node.matches('.home-hero'));
  const visible=[...nodes,...app.querySelectorAll(`.view,.flow-home-view,.home-reference,.home-header360,.l1-home,.clp-source,.clp-scroll,.search-experience,.unified-search-header,.search-body,.bottom-nav,#l1-scroll,#page-scroll,${headers}`)].filter(node=>node.matches(headers)||painted(node,frame));
  const frozen=[...new Set([...visible,...(banner?[banner,...banner.querySelectorAll('*')]:[])])].map(node=>[node,cssText(node)]);
  const scrolls=[...app.querySelectorAll('*')].filter(node=>node.scrollTop||node.scrollLeft).map(node=>[node,node.scrollTop,node.scrollLeft]);
  const offscreen=[...app.querySelectorAll('car-card')].filter(node=>!painted(node,frame)).map(node=>({node,height:node.getBoundingClientRect().height/(scale*zoom),width:node.getBoundingClientRect().width/(scale*zoom)}));
  return {headers:movingHeaders,source,nodes,searchRoot,searchView,frozen,scrolls,offscreen,frame,box,scale,zoom,style:cssText(app),canvas:retainCanvas(),statusInk:status&&getComputedStyle(status).color,statusArt:statusIcons&&getComputedStyle(statusIcons).filter,bar:paintedClone(source),barBox:source.getBoundingClientRect(),barWidth:source.offsetWidth,barHeight:source.offsetHeight};
 }
 function attachViewport(record,capture){
  const layer=document.createElement('div');layer.className='search-motion-layer';layer.dataset.searchMotionLayer='';layer.setAttribute('aria-hidden','true');layer.inert=true;
  const scene=document.createElement('div');scene.className=app.className;scene.style.cssText=capture.style;
  Object.assign(scene.style,{position:'absolute',inset:'auto',left:`${(capture.box.left-capture.frame.left)/(capture.scale*capture.zoom)}px`,top:`${(capture.box.top-capture.frame.top)/(capture.scale*capture.zoom)}px`,margin:'0',width:`${capture.box.width/(capture.scale*capture.zoom)}px`,height:`${capture.box.height/(capture.scale*capture.zoom)}px`,zoom:String(capture.zoom),transform:'none',zIndex:'1'});
  for(const [node,style] of capture.frozen)node.style.cssText=style;
  for(const {node,height,width} of capture.offscreen){const spacer=document.createElement('div');Object.assign(spacer.style,{height:`${height}px`,width:`${width}px`,flex:'none'});node.replaceWith(spacer);}
  if(capture.searchRoot&&capture.searchView&&!capture.searchRoot.contains(capture.searchView))capture.searchRoot.append(capture.searchView);
  scene.append(...capture.nodes);
  scene.querySelectorAll('[id]').forEach(node=>{if(node instanceof HTMLElement)node.removeAttribute('id');});
  layer.append(scene);screen.insertBefore(capture.canvas,app);screen.append(layer);
  record.canvas=capture.canvas;record.layer=layer;
  for(const [node,top,left] of capture.scrolls){node.scrollTop=top;node.scrollLeft=left;}
  return scene;
 }
 function animateFallback(record,capture,target){
  const targetBox=target?.getBoundingClientRect(),scene=record.scene,entering=record.direction==='enter';
  const animate=(node,frames,options={})=>{const animation=node.animate(frames,{duration,easing,fill:'both',...options});animation.pause();record.animations.push(animation);return animation;};
  animate(record.canvas,[{opacity:1},{opacity:0}],{easing:entering?sourceOut:sourceIn});
  const swap={duration:duration*statusSwap[record.direction],easing:'steps(1,end)'};
  if(status)animate(status,[{color:capture.statusInk},{color:getComputedStyle(status).color}],swap);
  if(statusIcons)animate(statusIcons,[{filter:capture.statusArt},{filter:getComputedStyle(statusIcons).filter}],swap);
  const outgoing={easing:entering?sourceOut:easing},incoming={easing:entering?easing:sourceIn};
  animate(scene,[{opacity:1,transform:'translateY(0)',filter:'blur(0px)'},{opacity:0,transform:'translateY(24px)',filter:'blur(4px)'}],outgoing);
  const transform=getComputedStyle(app).transform;
  animate(app,[{opacity:0,transform:`translateY(24px) ${transform==='none'?'':transform}`,filter:'blur(4px)'},{opacity:1,transform,filter:'blur(0px)'}],incoming);
  const headers=entering?capture.headers:findHeaders(target);
  for(const header of headers){
   const original=getComputedStyle(header).transform,base=original==='none'?'':original;
   animate(header,entering?[{transform:original},{transform:`translateY(-48px) ${base}`}]:[{transform:`translateY(-48px) ${base}`},{transform:original}],entering?outgoing:incoming);
  }
  if(target&&targetBox){
   capture.source.style.visibility='hidden';
   const targetClone=paintedClone(target),start=capture.barBox,end=targetBox,scale=capture.scale;
   const barPair=document.createElement('div');barPair.className='search-motion-bar-pair';record.layer.append(barPair);
   const place=(node,width,height)=>{Object.assign(node.style,{position:'absolute',inset:'auto',left:`${(start.left-capture.frame.left)/scale}px`,top:`${(start.top-capture.frame.top)/scale}px`,width:`${width}px`,height:`${height}px`,margin:'0',zoom:'1',transformOrigin:'0 0',pointerEvents:'none',mixBlendMode:'plus-lighter'});barPair.append(node);};
   place(capture.bar,capture.barWidth,capture.barHeight);place(targetClone,target.offsetWidth,target.offsetHeight);
   const frames=(width,height,old)=>[{transform:`translate(0,0) scale(${start.width/(scale*width)},${start.height/(scale*height)})`,opacity:old?1:0,filter:old?'blur(0px)':'blur(4px)'},{transform:`translate(${(end.left-start.left)/scale}px,${(end.top-start.top)/scale}px) scale(${end.width/(scale*width)},${end.height/(scale*height)})`,opacity:old?0:1,filter:old?'blur(4px)':'blur(0px)'}];
   capture.bar.dataset.searchMotionBar='source';targetClone.dataset.searchMotionBar='target';
   animate(capture.bar,frames(capture.barWidth,capture.barHeight,true));animate(targetClone,frames(target.offsetWidth,target.offsetHeight,false));
   record.set(target,'visibility','hidden');
  }
  record.frame=requestAnimationFrame(()=>{if(record.cancelled||record.cleaned)return;record.frame=requestAnimationFrame(started=>{record.frame=null;if(record.cancelled||record.cleaned)return;for(const animation of record.animations){animation.play();animation.startTime=started;}});});
  Promise.all(record.animations.map(animation=>animation.finished.catch(()=>{}))).then(()=>finish(record));
 }
 function finish(record){
  if(!record.cancelled){const target=record.direction==='enter'?record.target?.querySelector('input'):record.target;cleanup(record);target?.focus({preventScroll:true});}
  else cleanup(record);
 }
 function run(direction,navigate){
  if(committing)return false;
  if(active){if(direction==='enter')return true;cancel();hasOrigin=false;committing=true;try{navigate();}finally{committing=false;}return true;}
  if(!screen||matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
  const source=direction==='enter'?findEntry():app.querySelector(searchBar);
  if(!source||!painted(source,screen.getBoundingClientRect())||(direction==='leave'&&!hasOrigin))return false;
  const record={direction,styles:[],cancelled:false,cleaned:false,transition:null,observer:null,animations:[]};active=record;
  const set=(node,name,value)=>{if(!node)return;record.styles.push([node,name,node.style.getPropertyValue(name)]);node.style.setProperty(name,value);};record.set=set;
  const native=typeof document.startViewTransition==='function',capture=native?null:retainViewport(source);
  page.dataset.searchPageTransition=direction;
  const commit=async()=>{
   if(record.cancelled)return;
   if(!native)set(app,'opacity','0');
   committing=true;try{navigate();}finally{committing=false;}
   if(!native)record.scene=attachViewport(record,capture);
   const target=await targetReady(record,direction);if(record.cancelled)return;record.target=target;
   if(direction==='enter')hasOrigin=true;
   if(native){if(target)set(target,'view-transition-name','c24-search-bar');if(direction==='leave')findHeaders(target).forEach((header,index)=>set(header,'view-transition-name',`c24-search-header-${index}`));}
   else animateFallback(record,capture,target);
  };
  if(!native){commit().catch(()=>{cleanup(record);});return true;}
  const frame=screen.getBoundingClientRect();set(page,'view-transition-name','none');
  set(page,'--search-motion-clip',`inset(${frame.top}px ${innerWidth-frame.right}px ${innerHeight-frame.bottom}px ${frame.left}px round ${getComputedStyle(screen).borderTopLeftRadius})`);
  if(direction==='enter')findHeaders(source).forEach((header,index)=>set(header,'view-transition-name',`c24-search-header-${index}`));
  set(screen,'view-transition-name','c24-search-canvas');set(app,'view-transition-name','c24-search-page');set(source,'view-transition-name','c24-search-bar');
  set(status,'view-transition-name','c24-search-status');set(screen.querySelector('.dynamic-island'),'view-transition-name','c24-search-island');
  record.transition=document.startViewTransition(commit);
  record.transition.ready.catch(()=>{});record.transition.updateCallbackDone.catch(()=>{});record.transition.finished.catch(()=>{}).then(()=>finish(record));
  return true;
 }
 return {
  open:navigate=>{if(!committing&&!active)hasOrigin=false;return run('enter',navigate);},
  back:(navigate,isSearch)=>{if(committing)return false;if(active&&!isSearch){cancel();hasOrigin=false;return true;}if(!isSearch)return false;const handled=run('leave',navigate);if(!handled)hasOrigin=false;return handled;},
  cancel:()=>{if(!committing){cancel();hasOrigin=false;}}
 };
}
