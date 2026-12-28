import {HOME_SERVICE_TABS} from './navigation-artwork.js';

export function allServiceTabArtwork(selected,brandArtwork=false){
 if(!selected)return 'all-inactive';
 return brandArtwork?'all-brand-active':'all-active';
}

/** Shared seven-service navigation; the host keeps routing and scroll state. */
export function renderServiceTabs({selected='all',variant='standard',action='nav',brandArtwork=variant==='home'}={}){
 const command=String(action).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const sharedHeader=variant==='header';
 const layout=variant==='home'?'home':'standard';
 const image=(file,extra='')=>`<img class="home-tab-image${extra?' '+extra:''}" src="./assets/header-9156/${file}.png" alt="" loading="eager" decoding="sync" >`;
 const artwork=(id,state)=>{
  const file=id==='all'?allServiceTabArtwork(state==='active',brandArtwork):id==='insurance'?'insurance-shield':`${id}-${state}`;
  const overlay=id==='insurance'&&state==='inactive'?image('insurance-overlay','home-insurance-layer'):'';
  return `<span class="service-tab-art" data-tab-art="${state}">${image(file)}${overlay}</span>`;
 };
 const tabArtwork=id=>(id===selected?['active','inactive']:['inactive','active']).map(state=>artwork(id,state)).join('');
 return `<nav class="nav-tabs service-tabs${sharedHeader?' bh-tab-rail':''}" data-service-tabs-variant="${layout}" aria-label="Cars24 services">${HOME_SERVICE_TABS.map(([id,label])=>`<button type="button" class="nav-tab${sharedHeader?' bh-tab':''} ${id===selected?'active':''}" data-action="${command}" data-value="${id}" ${id===selected?'aria-current="page"':''}><span class="nav-img" aria-hidden="true">${tabArtwork(id)}</span>${label}</button>`).join('')}</nav>`;
}
