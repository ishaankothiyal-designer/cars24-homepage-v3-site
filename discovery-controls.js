/** Shared discovery taxonomy and multi-select body-type controls. */
export const TOP_LEVEL_INTENTS=[['buy','Buy car',0],['sell','Sell car',1],['loans','Get loans',4],['ownership','Vehicle ownership',2]];
export const OWNERSHIP_GROUPS=[['garage','My Garage','Manage your car and its services',2],['checks','Car checks','Inspections, history and vehicle records',5],['challan','Check challans','Check with your vehicle number',3],['insurance','Insurance','Car, bike, health and life cover',2],['care','Ownership services','FASTag, roadside assistance and care',4]];
export const ownershipLandingTab=task=>/challan/i.test(task)?'challan':/insurance/i.test(task)?'insurance':/inspection|check|history|odometer|rto|PDI/i.test(task)?'checks':'ownership';
export const landingBucket=id=>['garage','checks','challan','insurance','care'].includes(id)?'ownership':id;
export const bodySelection=value=>Array.isArray(value)?value.filter(x=>x!=='Any'):value&&value!=='Any'?[value]:[];
export function toggleBody(value,body){if(body==='Any')return 'Any';const selected=bodySelection(value);const next=selected.includes(body)?selected.filter(x=>x!==body):[...selected,body];return next.length?next:'Any';}
export const bodyLabel=value=>bodySelection(value).join(' or ')||'All body types';
export function bodyChoices(value,action='retail-pick',prefix='body:'){
 const selected=bodySelection(value);
 return `<div class="options body-type-options" role="group" aria-label="Body types">${['SUV','Hatchback','Sedan','MUV','Any'].map(body=>{const checked=body==='Any'?!selected.length:selected.includes(body);return `<button type="button" class="choice body-type-choice${checked?' selected':''}" role="checkbox" aria-checked="${checked}" data-action="${action}" data-value="${prefix}${body}"><span class="choice-label">${body==='Any'?'Open to all':body}</span><span class="check" aria-hidden="true">✓</span></button>`;}).join('')}</div>`;
}

/** Make values accept legacy single strings and multiple selected makes. */
export const makeSelection=value=>[...new Set((Array.isArray(value)?value:[value]).filter(x=>x&&x!=='Any'))];
export const makeLabel=value=>makeSelection(value).join(' or ')||'All makes';
export function toggleMake(value,make){
 if(make==='Any')return 'Any';
 const selected=makeSelection(value),next=selected.includes(make)?selected.filter(x=>x!==make):[...selected,make];
 return next.length>1?next:next[0]||'Any';
}
const escapeMake=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const DISCOVERY_MAKES=['Maruti Suzuki','Hyundai','Tata','Honda','Mahindra','Kia'];
export function makeChoices(value,query='',action='retail-pick',prefix='make:'){
 const selected=makeSelection(value),visible=DISCOVERY_MAKES.filter(make=>make.toLowerCase().includes(query.trim().toLowerCase()));
 const row=make=>{const checked=make==='Any'?!selected.length:selected.includes(make);return `<button type="button" class="choice make-choice${checked?' selected':''}" role="checkbox" aria-checked="${checked}" data-action="${action}" data-value="${escapeMake(prefix+make)}">${make==='Any'?'':`<make-logo make="${escapeMake(make)}"></make-logo>`}<span class="choice-label">${make==='Any'?'Open to all':escapeMake(make)}</span><span class="check" aria-hidden="true">✓</span></button>`;};
 return `<div class="options make-options" role="group" aria-label="Car makes">${visible.length?visible.map(row).join(''):'<p class="inline-note" role="status">No matching makes. Try another name or stay open to all.</p>'}${row('Any')}</div>`;
}
export function makePicker(value,query='',id='buyer-make-search',action='retail-pick',prefix='make:'){
 return `<div class="make-picker"><label class="field make-search-field" for="${id}">Search makes<input type="search" id="${id}" data-make-search="${id}" placeholder="Search makes" autocomplete="off" value="${escapeMake(query)}" aria-controls="${id}-options"></label><div id="${id}-options">${makeChoices(value,query,action,prefix)}</div></div>`;
}

// Onboarding exposes these three fuel choices; arrays preserve OR filtering.
export const ONBOARDING_FUELS=['Petrol','Diesel','CNG'];
export const fuelSelection=value=>[...new Set((Array.isArray(value)?value:[value]).filter(v=>v&&v!=='Any'))];
export function toggleFuel(value,fuel){if(fuel==='Any')return [...ONBOARDING_FUELS];const selected=fuelSelection(value);return selected.includes(fuel)?selected.filter(v=>v!==fuel):[...selected,fuel];}
export function fuelChoices(value,action='retail-fuel-filter'){const selected=fuelSelection(value);return `<div class="options body-type-options" role="group" aria-label="Fuel types">${['Petrol','Diesel','CNG','Electric','Any'].map(fuel=>{const checked=fuel==='Any'?!selected.length:selected.includes(fuel);return `<button type="button" class="choice body-type-choice${checked?' selected':''}" role="checkbox" aria-checked="${checked}" data-action="${action}" data-value="${fuel}"><span class="choice-label">${fuel==='Any'?'Open to all':fuel}</span><span class="check" aria-hidden="true">✓</span></button>`;}).join('')}</div>`;}

// Home price entries use disjoint CLP bands without changing onboarding budget choices.
export const HOME_PRICE_BANDS=[
 {value:'under-7',id:'home-price:under-7',label:'Under ₹7 lakh',min:0,max:7,maxExclusive:true},
 {value:'7-15',id:'home-price:7-15',label:'₹7–15 lakh',min:7,max:15,maxExclusive:true},
 {value:'over-15',id:'home-price:over-15',label:'₹15 lakh+',min:15,max:Infinity,maxExclusive:false},
];
export const homePriceBand=value=>HOME_PRICE_BANDS.find(band=>band.id===value||band.value===value||band.label===value);

// Buyer preferences (USER-BUYER-PREFERENCES-2026-12-02). Budget is required and single-select; the
// optional sections follow the requested order. Kilometres is an optional single upper limit;
// the other optional sections are multi-select. Option values match the car
// dataset (`make: 'Maruti Suzuki'`); labels are what buyers see. Budget ids reuse BUDGETS.
export const PREFERENCE_BUDGETS=Object.freeze([['under-5','Under ₹5 lakh'],['5-8','₹5–8 lakh'],['8-12','₹8–12 lakh'],['over-12','Over ₹12 lakh']]);
export const PREFERENCE_SECTIONS=Object.freeze([
 {key:'body',title:'Body type',label:'Body types',options:[['Hatchback','Hatchback'],['SUV','SUV'],['Sedan','Sedan']]},
 {key:'fuel',title:'Fuel type',label:'Fuel types',options:[['Petrol','Petrol'],['Diesel','Diesel'],['CNG','CNG'],['Electric','Electric']]},
 {key:'km',title:'Kilometres driven',label:'Kilometres driven',options:[['10000','Under 10K'],['20000','Under 20K'],['30000','Under 30K'],['50000','Under 50K']]},
 {key:'transmission',title:'Transmission',label:'Transmission',options:[['Manual','Manual'],['Automatic','Automatic']]},
 {key:'make',title:'Preferred brands',label:'Car brands',options:[['Maruti Suzuki','Maruti'],['Hyundai','Hyundai'],['Honda','Honda'],['Mahindra','Mahindra'],['Renault','Renault'],['Tata','Tata'],['Kia','Kia'],['Toyota','Toyota'],['Audi','Audi'],['Datsun','Datsun'],['Ford','Ford'],['Jeep','Jeep'],['Lexus','Lexus'],['MG','MG'],['Mercedes Benz','Mercedes'],['Nissan','Nissan'],['Skoda','Skoda'],['Vinfast','Vinfast'],['Volkswagen','Volkswagen'],['BMW','BMW'],['Citroen','Citroen'],['Chevrolet','Chevrolet'],['Volvo','Volvo'],['Land Rover','Land Rover'],['Porsche','Porsche'],['Jaguar','Jaguar'],['Fiat','Fiat'],['Mitsubishi','Mitsubishi'],['BYD','BYD']]}
]);
/** Optional distance cap, expressed as an inclusive integer-kilometre range for listing editors. Of several, the largest covers the others. */
export function preferenceKmRange(value){
 const limits=preferenceValues(value).filter(v=>['10000','20000','30000','50000'].includes(v)).map(Number);
 return limits.length?{min:0,max:Math.max(...limits)-1}:null;
}
/** The single selection displayed when reopening older saved kilometre limits. */
export function preferenceKmSelection(value){
 const range=preferenceKmRange(value);
 return range?[String(range.max+1)]:[];
}
export const preferenceKmLabel=value=>{const range=preferenceKmRange(value);return range?`Under ${(range.max+1)/1000}K km`:'';};
export const isPreferenceBudget=value=>value==='any'||PREFERENCE_BUDGETS.some(([id])=>id===value);
/** Any single value or array, without the legacy 'Any' sentinel. */
export const preferenceValues=value=>[...new Set((Array.isArray(value)?value:[value]).filter(v=>v&&v!=='Any'&&v!=='any'))];
export function togglePreference(value,option){const selected=preferenceValues(value);return selected.includes(option)?selected.filter(v=>v!==option):[...selected,option];}
/** The picks the preferences screen can show: values outside its options are dropped, so nothing filters invisibly. */
export function preferencePicks(source={}){
 const picks={budget:isPreferenceBudget(source?.budget)?source.budget:null};
 for(const {key,options} of PREFERENCE_SECTIONS){const allowed=options.map(([value])=>value);picks[key]=[...new Set(preferenceValues(source?.[key]).map(v=>key==='make'&&/^maruti$/i.test(v)?'Maruti Suzuki':v))].filter(v=>allowed.includes(v));}
 picks.km=preferenceKmSelection(picks.km);
 return picks;
}
/** Saved form: empty optional sections keep 'Any' (no filter); other hidden listing filters are cleared. Kilometres become one upper limit. */
export function preferenceProfile(source={}){
 const picks=preferencePicks(source);
 return {...source,intent:'buy',model:'Any',seats:'Any',budget:picks.budget,...Object.fromEntries(PREFERENCE_SECTIONS.map(({key})=>[key,picks[key].length?picks[key]:'Any']))};
}
// The location picker offers "New Delhi" and older copy uses "Gurgaon"; the dataset says Delhi / Gurugram.
const CITY_ALIASES={newdelhi:'delhi',gurgaon:'gurugram',bangalore:'bengaluru',bombay:'mumbai'};
export const cityKey=value=>{const key=String(value??'').toLowerCase().replace(/[^a-z0-9]/g,'');return CITY_ALIASES[key]||key;};
export const sameCity=(a,b)=>cityKey(a)===cityKey(b);
