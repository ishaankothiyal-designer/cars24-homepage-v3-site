import {mountConsoleSelects} from './studio-console-select.js';

const KEY='cars24-console-login-v1';
const VERSION_KEY='cars24-console-version-v1';
const DEVICE_KEY='cars24-console-device-v1';
const EDGE=8;
const clamp=(value,min,max)=>Math.min(Math.max(value,min),max);

export function createStudioLoginPreference(){
 let saved;
 try{
  const value=localStorage.getItem(KEY);
  if(value==='true'||value==='false')saved=value==='true';
 }catch{}
 return {
  resolve(fallback=false){return saved??fallback;},
  remember(value){
   saved=value;
   try{localStorage.setItem(KEY,String(value));}catch{}
  },
 };
}

function sharedSlots(surface,keepNodes){
 const slots=new Map(),nodes=new Map();
 for(const node of surface.querySelectorAll('[data-console-shared]')){
  const key=node.dataset.consoleShared,slot=document.createComment(key);
  slots.set(key,slot);nodes.set(key,node);
  if(keepNodes)node.after(slot);else node.replaceWith(slot);
 }
 return {slots,nodes};
}
function sidePanels(surface){
 return {journeys:surface.querySelector('[data-console-panel="journeys"]'),controls:surface.querySelector('[data-console-panel="controls"]')};
}
export function mountStudioConsole(root,{read,changeLogin,changePermission,enhancePanel,syncDevice}){
 const assistive=root?.querySelector('[data-console-assistive]');
 const drawer=root?.querySelector('[data-console-drawer]');
 if(!assistive||!drawer)return;
 const phone=root.querySelector('.device-wrap');
 const drawerContent=drawer.querySelector('[data-console-drawer-content]');
 const drawerPersonas=drawer.querySelector('[data-console-drawer-personas]');
 const drawerFooter=drawer.querySelector('[data-console-drawer-footer]');
 const v1=root.ownerDocument.getElementById('console-v1-shell')?.content.cloneNode(true);
 const v2={panels:sidePanels(root),...sharedSlots(root,true)};
 const layouts={v2};
 if(v1){
  const panels=sidePanels(v1);
  for(const panel of Object.values(panels))if(panel)enhancePanel?.(panel);
  layouts.v1={panels,...sharedSlots(v1,false)};
 }
 const help=root.ownerDocument.querySelector('[data-console-versions]');
 const helpTrigger=help?.querySelector('[data-console-version-trigger]');
 const helpMenu=help?.querySelector('[data-console-version-menu]');
 const mobile=()=>matchMedia('(max-width: 56.25rem)').matches;
 let version='v2',open=false,underlay,drag,position,skipClick=false,dockFrame=0;
 const drawerLocations=new Map();
 const selects=mountConsoleSelects(root,()=>version==='v2'||mobile(),()=>version==='v2');

 function refresh(){
  const state=read();
  const login=root.querySelector('#console-login');
  const permission=root.querySelector('#console-location-permission');
  const permissionStatus=root.querySelector('#console-location-permission-status');
  const device=root.querySelector('#console-device');
  if(device)device.value=root.dataset.consoleDevice;
  login?.setAttribute('aria-checked',String(state.authenticated));
  permission?.setAttribute('aria-checked',String(state.permission==='always-allow'));
  if(permissionStatus){
   const label={'not-asked':'not asked yet','always-allow':'Always allow',denied:'Don’t allow'}[state.permission];
   permissionStatus.dataset.permission=state.permission;
   permissionStatus.textContent=state.permissionOnce?label+' · This session':label;
  }
  selects.refresh();
 }
 function focusable(panel){
  return [...panel.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),summary,[tabindex="0"]')]
   .filter(node=>node.tabIndex>=0&&node.getClientRects().length);
 }
 function moveToDrawer(node,slot){
  const location=document.createComment('console drawer slot');
  node.before(location);
  drawerLocations.set(node,location);
  slot.append(node);
 }
 function show(visible=false,{restoreFocus=true}={}){
  if(visible===open||visible&&!mobile())return;
  selects.close();
  open=visible;
  assistive.setAttribute('aria-expanded',String(visible));
  if(visible){
   underlay={inert:phone.inert,hidden:phone.getAttribute('aria-hidden')};
   phone.inert=true;
   phone.setAttribute('aria-hidden','true');
   const panels=layouts[version].panels;
   const reset=root.querySelector('#console-journeys [data-action="reset"], #console-controls [data-action="reset"]');
   for(const panel of [panels.controls,panels.journeys])moveToDrawer(panel,drawerContent);
   moveToDrawer(v2.nodes.get('persona'),drawerPersonas);
   moveToDrawer(v2.nodes.get('persona-status'),drawerPersonas);
   if(reset)moveToDrawer(reset,drawerFooter);
   root.dataset.consoleMenu='drawer';
   drawer.hidden=false;
   drawer.querySelector('.console-drawer-scroll').scrollTop=0;
   focusable(drawer)[0]?.focus({preventScroll:true});
  }else{
   delete root.dataset.consoleMenu;
   drawer.hidden=true;
   for(const [node,location] of drawerLocations)location.replaceWith(node);
   drawerLocations.clear();
   phone.inert=underlay.inert;
   if(underlay.hidden===null)phone.removeAttribute('aria-hidden');
   else phone.setAttribute('aria-hidden',underlay.hidden);
   underlay=undefined;
   dock();
   if(restoreFocus&&mobile())assistive.focus({preventScroll:true});
  }
 }
 function showHelp(visible,{restoreFocus=true}={}){
  if(!helpMenu||!helpTrigger)return;
  helpMenu.hidden=!visible;
  helpTrigger.setAttribute('aria-expanded',String(visible));
  if(visible)focusable(helpMenu)[0]?.focus({preventScroll:true});
  else if(restoreFocus&&!mobile())helpTrigger.focus({preventScroll:true});
 }
 function reflowPhone(change){
  const positions=[];
  for(const node of phone.querySelectorAll('*')){
   if(node.scrollLeft||node.scrollTop)positions.push([node,node.scrollLeft,node.scrollTop]);
  }
  change();
  syncDevice?.();
  for(const [node,left,top] of positions)node.scrollTo({left,top,behavior:'instant'});
 }
 function applyDevice(device,{persist=true}={}){
  if(!['ios','android'].includes(device)||device===root.dataset.consoleDevice)return;
  reflowPhone(()=>{
   root.dataset.consoleDevice=device;
   const status=phone.querySelector('.status-bar');
   const title=device==='android'?'Android':'iPhone';
   phone.setAttribute('aria-label',`Interactive ${title} prototype`);
   status.setAttribute('aria-label',`${title} status bar`);
   status.querySelector('span').textContent=device==='android'?'9:30':'9:41';
  });
  if(persist)try{localStorage.setItem(DEVICE_KEY,device);}catch{}
  refresh();
 }
 function applyVersion(next){
  const current=layouts[version],target=layouts[next];
  if(!target?.panels.journeys||!target.panels.controls||next===version)return;
  selects.close();
  if(open)show();
  reflowPhone(()=>{
   for(const kind of ['journeys','controls'])current.panels[kind].replaceWith(target.panels[kind]);
   for(const [key,node] of v2.nodes)target.slots.get(key)?.after(node);
   version=next;
   root.dataset.consoleVersion=version;
   root.classList.toggle('console-shell',version==='v2');
  });
  for(const label of document.querySelectorAll('[data-console-version-label]'))label.textContent=version==='v2'?'Switch to Console v1':'Switch to Console v2';
  for(const option of root.querySelectorAll('option[data-label-v1][data-label-v2]'))option.textContent=version==='v2'?option.dataset.labelV2:option.dataset.labelV1;
  try{localStorage.setItem(VERSION_KEY,version);}catch{}
  refresh();
 }
 function bounds(){
  const rect=assistive.getBoundingClientRect();
  const view=window.visualViewport;
  const left=(view?.offsetLeft||0)+EDGE,top=(view?.offsetTop||0)+EDGE;
  return {
   left,top,
   width:Math.max(0,(view?.width||innerWidth)-rect.width-EDGE*2),
   height:Math.max(0,(view?.height||innerHeight)-rect.height-EDGE*2),
  };
 }
 function mountAssistive(target){
  const docked=target!==root;
  if(assistive.parentElement===target&&(!docked||target.firstElementChild===assistive))return;
  if(docked)target.prepend(assistive);
  else target.append(assistive);
  assistive.toggleAttribute('data-console-docked',docked);
  assistive.classList.toggle('home-header-icon',docked);
 }
 function dock(){
  if(open||drag)return;
  let header=mobile()?phone.querySelector('.home-header-actions'):null;
  if(header?.closest('[inert]')&&phone.querySelector('.location-picker-host'))header=null;
  mountAssistive(header&&!position?header:root);
  const rect=header?.getBoundingClientRect();
  const screen=phone.querySelector('.screen').getBoundingClientRect();
  const concealed=Boolean(header&&(!rect.width||!rect.height||rect.bottom<=Math.max(0,screen.top)||rect.top>=Math.min(innerHeight,screen.bottom)
   ||header.closest('[inert],[aria-hidden="true"]')||header.checkVisibility?.({opacityProperty:true,visibilityProperty:true})===false));
  assistive.toggleAttribute('data-console-masthead-hidden',concealed);
  assistive.tabIndex=concealed?-1:0;
 }
 function scheduleDock(){
  if(dockFrame)return;
  dockFrame=requestAnimationFrame(()=>{dockFrame=0;dock();});
 }
 function place(x,y){
  const floating=assistive.parentElement===root;
  mountAssistive(root);
  if(!floating&&drag)assistive.setPointerCapture(drag.id);
  const {left,top,width,height}=bounds();
  const nextX=clamp(x,left,left+width),nextY=clamp(y,top,top+height);
  position={x:width?(nextX-left)/width:0,y:height?(nextY-top)/height:0};
  root.style.setProperty('--console-assistive-x',nextX/16+'rem');
  root.style.setProperty('--console-assistive-y',nextY/16+'rem');
 }
 function resize(){
  selects.close();
  selects.refresh();
  if(!mobile()){if(open)show(false,{restoreFocus:false});dock();return;}
  if(helpMenu&&!helpMenu.hidden)showHelp(false,{restoreFocus:false});
  if(position){
   const {left,top,width,height}=bounds();
   place(left+position.x*width,top+position.y*height);
  }
  dock();
 }
 assistive.addEventListener('pointerdown',event=>{
  if(event.button!==0)return;
  const {left,top}=assistive.getBoundingClientRect();
  drag={id:event.pointerId,x:event.clientX,y:event.clientY,left,top,moved:false};
  assistive.setPointerCapture(event.pointerId);
 });
 document.addEventListener('pointermove',event=>{
  if(drag?.id!==event.pointerId)return;
  const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)<7)return;
  drag.moved=true;
  place(drag.left+dx,drag.top+dy);
 });
 function endDrag(event){
  if(drag?.id!==event.pointerId)return;
  skipClick=drag.moved;
  drag=undefined;
  dock();
  if(skipClick)setTimeout(()=>{skipClick=false;},0);
 }
 document.addEventListener('pointerup',endDrag);
 document.addEventListener('pointercancel',endDrag);
 root.addEventListener('click',event=>{
  const target=event.target.closest('button,a');
  if(!target)return;
  if(target.matches('a[data-action]')){
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey){event.stopPropagation();return;}
   event.preventDefault();
  }
  if(target===assistive){
   if(skipClick&&event.detail!==0)return;
   show(!open);
  }
  else if(target.hasAttribute('data-console-close'))show();
  else if(target.hasAttribute('data-console-version-switch'))applyVersion(version==='v2'?'v1':'v2');
  else if(target.id==='console-login')changeLogin(target.getAttribute('aria-checked')!=='true');
  else if(target.id==='console-location-permission')changePermission(target.getAttribute('aria-checked')==='true'?'denied':'always-allow');
  else if(open&&drawer.contains(target)&&target.matches('[data-action],a[href]')&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey)
   show(false,{restoreFocus:false});
 });
 root.addEventListener('change',event=>{
  if(event.target.id==='console-device')applyDevice(event.target.value);
 });
 help?.addEventListener('click',event=>{
  if(event.target.closest('[data-console-version-trigger]'))showHelp(helpMenu.hidden);
  else if(event.target.closest('[data-console-version-switch]')){applyVersion(version==='v2'?'v1':'v2');showHelp(false);}
  else if(event.target.closest('a[href]'))showHelp(false,{restoreFocus:false});
 });
 root.ownerDocument.addEventListener('click',event=>{
  if(helpMenu&&!helpMenu.hidden&&!help.contains(event.target))showHelp(false,{restoreFocus:false});
 });
 document.addEventListener('keydown',event=>{
  if(selects.handleKey(event))return;
  if(event.target===assistive&&['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'].includes(event.key)){
   const {left,top}=assistive.getBoundingClientRect(),step=16;
   place(left+(event.key==='ArrowLeft'?-step:event.key==='ArrowRight'?step:0),top+(event.key==='ArrowUp'?-step:event.key==='ArrowDown'?step:0));
   event.preventDefault();
  }
  if(!open&&helpMenu&&!helpMenu.hidden&&event.key==='Escape'){
   event.preventDefault();event.stopImmediatePropagation();showHelp(false);return;
  }
  if(!open)return;
  if(event.key==='Escape'){
   event.preventDefault();
   event.stopImmediatePropagation();
   show();
  }else if(event.key==='Tab'){
   const stops=focusable(drawer),first=stops[0],last=stops.at(-1);
   if(!stops.includes(document.activeElement)||event.shiftKey&&document.activeElement===first||!event.shiftKey&&document.activeElement===last){
    event.preventDefault();
    (event.shiftKey?last:first)?.focus({preventScroll:true});
   }
  }
 },true);
 window.addEventListener('resize',resize);
 window.visualViewport?.addEventListener('resize',resize);
 phone.addEventListener('scroll',scheduleDock,{capture:true,passive:true});
 new MutationObserver(scheduleDock).observe(phone,{subtree:true,childList:true,attributes:true,attributeFilter:['inert','class','aria-hidden']});
 try{applyDevice(localStorage.getItem(DEVICE_KEY),{persist:false});}catch{}
 try{if(localStorage.getItem(VERSION_KEY)==='v1')applyVersion('v1');}catch{}
 resize();
 refresh();
 return {refresh};
}
