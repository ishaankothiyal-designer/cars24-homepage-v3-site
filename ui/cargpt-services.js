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
export const CHAT_SLOT_PREVIEW_COUNT=8;
/** One picker is used by in-chat test drives and seller inspections. */
export function renderChatSlotPicker({dates=[],slots=[],unavailable=[],date='',slot='',kind='test-drive',expanded=false,error=''}={}){
 const label=kind==='inspection'?'inspection':'test drive',day=d=>new Date(d+'T12:00:00+05:30').toLocaleDateString('en-IN',{day:'numeric',month:'short',timeZone:'Asia/Kolkata'});
 const dateButtons=dates.map((d,i)=>`<button type="button" class="cargpt-date" data-c3-action="date" data-date="${e(d)}" aria-pressed="${date===d}" aria-label="${e(day(d))}"><span>${i===0?'Tomorrow':new Date(d+'T12:00:00+05:30').toLocaleDateString('en-IN',{weekday:'short',timeZone:'Asia/Kolkata'})}</span><strong>${e(day(d))}</strong></button>`).join('');
 const visibleSlots=expanded?slots:slots.slice(0,CHAT_SLOT_PREVIEW_COUNT);
 const timeButtons=visibleSlots.map((time,index)=>{
  const disabled=unavailable.includes(time);
  const badge=index===0&&!disabled?`<span class="cargpt-filling" id="cargpt-first-slot-status">Filling fast</span>`:'';
  return `<button type="button" class="cargpt-slot" data-c3-action="slot" data-slot="${e(time)}" aria-label="${e(time)}" aria-pressed="${slot===time}"${badge?' aria-describedby="cargpt-first-slot-status"':''}${disabled?' disabled':''}>${badge}${e(time)}</button>`;
 }).join('');
 const toggle=slots.length>CHAT_SLOT_PREVIEW_COUNT?`<button type="button" class="cargpt-see-more" data-c3-action="more-slots" aria-controls="cargpt-appointment-times" aria-expanded="${expanded}">${expanded?'See fewer':'See more'}<i class="chevron-down-large-filled" aria-hidden="true"></i></button>`:'';
 return `<section class="cargpt-slot-picker" role="region" aria-label="${label==='inspection'?'Inspection':'Test drive'} date and time">
  <div class="cargpt-slot-section"><h2>Select date</h2><div class="cargpt-date-rail" role="group" aria-label="Appointment date">${dateButtons}</div></div>
  <hr>
  <div class="cargpt-slot-section"><h3>Select Time Slot</h3><div class="cargpt-slot-grid" id="cargpt-appointment-times" role="group" aria-label="Appointment time, IST">${timeButtons}</div></div>
  ${toggle}
  ${slot&&!visibleSlots.includes(slot)?`<p class="cargpt-response small">Selected time · ${e(slot)}</p>`:''}
  ${error?`<p class="cargpt-booking-error" role="alert">${e(error)}</p>`:''}
  <button type="button" class="cargpt-primary" data-c3-action="confirm-booking" ${date&&slot&&!unavailable.includes(slot)?'':'disabled'}>Book ${label}</button>
  <p class="cargpt-response small">Demo appointment · no real slot reserved</p>
 </section>`;
}
export function demoChallans(registration){
 const items=[{id:'DEMO-CH-01',type:'Speeding',offense:'Driving above the posted speed limit',amount:1200,location:'Golf Course Road, Gurugram',date:'2026-11-19'}, {id:'DEMO-CH-02',type:'Traffic signal',offense:'Crossing a red signal',amount:1000,location:'IFFCO Chowk, Gurugram',date:'2026-11-23'}, {id:'DEMO-CH-03',type:'Parking',offense:'Parking in a no-parking area',amount:500,location:'Sector 29 Market, Gurugram',date:'2026-11-27'}];
 return {registration,items,total:items.reduce((sum,item)=>sum+item.amount,0),demo:true};
}
export function renderDemoChallans(data){
 const money=n=>'₹'+Number(n).toLocaleString('en-IN');
 return `<section class="cargpt-challans" aria-label="Demo vehicle challans"><h2>${data.items.length} demo challans · ${e(money(data.total))}</h2><p class="cargpt-response small">${e(data.registration)} · Illustrative data, not a live vehicle lookup. Amounts and locations are fictional examples.</p><div class="cargpt-challan-rail" role="region" tabindex="0" aria-label="Challan list">${data.items.map(item=>`<article class="cargpt-challan-card"><span class="cargpt-challan-status">Pending · Demo</span><h3>${e(item.type)}</h3><p>${e(item.offense)}</p><strong>${e(money(item.amount))}</strong><dl><dt>Violation location</dt><dd>${e(item.location)}</dd><dt>Date</dt><dd>${e(item.date)}</dd></dl><small>${e(item.id)}</small></article>`).join('')}</div></section>`;
}
