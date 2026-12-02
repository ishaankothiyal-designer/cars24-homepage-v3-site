const e=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Keep the source summary visible even when Live streams a shorter spoken reply.
export function renderSellEstimate(preview){
 return `<section role="region" aria-label="Car details and indicative value"><p class="cargpt-response">${e(preview.text)}</p></section>`;
}
export function normalizeChatSlot(value=''){
 const text=String(value).toLowerCase().replace(/\./g,'').trim(),match=text.match(/^(\d{1,2})(?::([0-5]\d))?\s*(am|pm)?$/);if(!match)return '';
 let hour=+match[1];if(hour>23||hour<0)return '';let period=match[3]?.toUpperCase();if(period&&(!hour||hour>12))return '';if(!period){period=hour>=12?'PM':'AM';hour=hour%12||12;}
 return `${hour}${match[2]&&match[2]!=='00'?':'+match[2]:''} ${period}`;
}
export function resolveChatDate(value,dates=[]){
 const text=String(value||'').trim().toLowerCase();if(text==='tomorrow')return dates[0]||'';if(text==='day after tomorrow')return dates[1]||'';
 if(dates.includes(text))return text;
 return dates.find(date=>new Date(date+'T12:00:00+05:30').toLocaleDateString('en-IN',{weekday:'long',timeZone:'Asia/Kolkata'}).toLowerCase()===text)||'';
}
/** One picker is used by in-chat test drives and seller inspections. */
export function renderChatSlotPicker({dates=[],slots=[],unavailable=[],date='',slot='',kind='test-drive',vehicle='',location='',error=''}={}){
 const label=kind==='inspection'?'inspection':'test drive',day=d=>new Date(d+'T12:00:00+05:30').toLocaleDateString('en-IN',{day:'numeric',month:'short',timeZone:'Asia/Kolkata'});
 return `<section class="cargpt-slot-picker" role="region" aria-label="${label==='inspection'?'Inspection':'Test drive'} date and time"><h2>Book ${kind==='inspection'?'an inspection':'a test drive'}</h2><p class="cargpt-response small">${e(vehicle)}${location?' · '+e(location):''}</p><h3>Select date</h3><div class="cargpt-date-rail" role="group" aria-label="Appointment date">${dates.map((d,i)=>`<button type="button" class="cargpt-date" data-c3-action="date" data-date="${e(d)}" aria-pressed="${date===d}" aria-label="${e(day(d))}"><span>${i===0?'Tomorrow':new Date(d+'T12:00:00+05:30').toLocaleDateString('en-IN',{weekday:'short',timeZone:'Asia/Kolkata'})}</span><strong>${e(day(d))}</strong></button>`).join('')}</div><hr><h3>Select time · IST</h3><div class="cargpt-slot-grid" role="group" aria-label="Appointment time">${slots.map(t=>`<button type="button" class="cargpt-slot" data-c3-action="slot" data-slot="${e(t)}" aria-pressed="${slot===t}" ${unavailable.includes(t)?'disabled':''}>${e(t)}</button>`).join('')}</div><p class="cargpt-booking-error" role="alert">${e(error)}</p><button type="button" class="cargpt-primary" data-c3-action="confirm-booking" ${date&&slot&&!unavailable.includes(slot)?'':'disabled'}>Book ${label}</button><p class="cargpt-response small">Demo appointment · no real slot reserved</p></section>`;
}
export function demoChallans(registration){
 const items=[{id:'DEMO-CH-01',type:'Speeding',offense:'Driving above the posted speed limit',amount:1200,location:'Golf Course Road, Gurugram',date:'2026-11-19'}, {id:'DEMO-CH-02',type:'Traffic signal',offense:'Crossing a red signal',amount:1000,location:'IFFCO Chowk, Gurugram',date:'2026-11-23'}, {id:'DEMO-CH-03',type:'Parking',offense:'Parking in a no-parking area',amount:500,location:'Sector 29 Market, Gurugram',date:'2026-11-27'}];
 return {registration,items,total:items.reduce((sum,item)=>sum+item.amount,0),demo:true};
}
export function renderDemoChallans(data){
 const money=n=>'₹'+Number(n).toLocaleString('en-IN');
 return `<section class="cargpt-challans" aria-label="Demo vehicle challans"><h2>${data.items.length} demo challans · ${e(money(data.total))}</h2><p class="cargpt-response small">${e(data.registration)} · Illustrative data, not a live vehicle lookup. Amounts and locations are fictional examples.</p><div class="cargpt-challan-rail" role="region" tabindex="0" aria-label="Challan list">${data.items.map(item=>`<article class="cargpt-challan-card"><span class="cargpt-challan-status">Pending · Demo</span><h3>${e(item.type)}</h3><p>${e(item.offense)}</p><strong>${e(money(item.amount))}</strong><dl><dt>Violation location</dt><dd>${e(item.location)}</dd><dt>Date</dt><dd>${e(item.date)}</dd></dl><small>${e(item.id)}</small></article>`).join('')}</div></section>`;
}
