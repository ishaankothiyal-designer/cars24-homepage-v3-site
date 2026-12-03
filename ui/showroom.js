const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

export function renderShowrooms({showrooms=[]}={}){
 const locations=[...new Map(showrooms.filter(item=>item?.value&&item?.label).map(item=>[item.value,item])).values()];
 if(!locations.length)return `<section class="showroom-directory" aria-label="Showroom directory"><div class="empty showroom-empty"><h3>No showrooms to display</h3><button type="button" class="primary" data-action="listings">Browse cars</button></div></section>`;
 return `<section class="showroom-directory" aria-label="Showroom directory"><p class="showroom-intro">Explore showrooms in Gurugram.</p><div class="showroom-list">${locations.map(({value,label})=>`<article class="showroom-card"><h3>${esc(label)}</h3><button type="button" class="secondary" data-action="showroom-cars" data-value="${esc(value)}" aria-label="View matching cars at ${esc(label)}">View matching cars</button></article>`).join('')}</div></section>`;
}

/** Compact discovery cards retain the same showroom IDs as the directory/filter. */
export function renderInlineShowroomCards(showrooms=[]){
 const unique=[...new Map(showrooms.filter(item=>item?.value&&item?.label).map(item=>[item.value,item])).values()].slice(0,3);
 return unique.map(({value,label})=>`<button type="button" class="clp-inline-showroom" data-action="home-showroom" data-value="${esc(value)}" aria-label="Visit ${esc(label)}"><img src="./assets/showrooms-current/gurugram-hub.jpg" alt="" loading="lazy"><span class="clp-inline-showroom-copy"><strong>${esc(label)}</strong><small>Explore cars in person</small><span>View showroom →</span></span></button>`).join('');
}
