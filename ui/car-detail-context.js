/** The CDP and CarGPT share this car-bound, source-only fact contract. */
export function buildCarDetailContext(car){
 if(!car)return null;const d=car.detail||{};
 return {price:car.price,km:car.km,body:car.body,seats:car.seats,id:car.id,snapshotVersion:car.snapshotVersion,year:car.year,make:car.make,model:car.model,variant:car.variant,priceRupees:car.priceRupees,priceLakh:car.price,originalPriceRupees:car.originalPriceRupees,odometerKm:car.km,fuel:car.fuel,transmission:car.transmission,bodyType:car.body,ownerCount:car.ownerCount,city:car.city,location:car.location,seller:car.seller,registrationRegion:car.registrationRegion,sourceUrl:car.sourceUrl||car.listingUrl,capturedAt:d.provenance?.collectedAt||car.fetchedAt,detailLoaded:!!car.detail,listedEmiMonthlyRupees:car.emiMonthlyRupees,finance:car.finance,specifications:d.specifications||car.specifications,features:d.features||car.features||[],overview:d.presentation?.overview||d.overview||[],documents:d.documents||{},inspection:d.condition||null,priceSummary:d.priceSummary||null,assurance:d.presentation?.assurance||d.assurance||null,highlights:d.presentation?.highlights||[],serviceHistory:d.presentation?.serviceHistory||null,photos:(d.media||car.media||[]).map(m=>({id:m.id,category:m.category,label:m.label,url:m.url})),missingFields:d.quality?.missing||[],availability:'Dated snapshot; live availability is not verified',unknownValueRule:'Null, blank and unprovided values are unknown. Never fill them with general model knowledge.'};
}
const norm=v=>String(v??'').toLowerCase().replace(/[^a-z0-9]/g,'');
const rupees=n=>'₹'+Number(n).toLocaleString('en-IN');
export function isCarFactQuestion(text){return /\b(?:this car|that car|first car|second car|third car|about (?:it|the car)|specs?|specifications?|features?|sunroof|airbags?|engine|capacity|seats?|owners?|ownership|insurance|warranty|inspection|service history|mileage|boot|price|cost|charges|break.?up|emi|fuel|transmission|kilometres?|kilometers?|driven|variant|registration|colour|color)\b/i.test(text);}
export function resolveCarReference(text,{selectedCar=null,results=[],cars=[]}={}){
 const identity=String(text).match(/\b\d{10,12}\b/);if(identity){const found=cars.find(c=>c.id===identity[0]);return found||null;}
 const ordinal=String(text).toLowerCase().match(/\b(first|second|third|fourth|1st|2nd|3rd|4th)(?:\s+car)?\b/);if(ordinal)return results[({first:0,second:1,third:2,fourth:3,'1st':0,'2nd':1,'3rd':2,'4th':3})[ordinal[1]]]||null;
 const q=norm(text),named=cars.filter(c=>{const model=norm(c.model),short=norm(String(c.model).replace(c.make,''));return model.length>=5&&q.includes(model)||(short.length>=4||short.length>=2&&/\d/.test(short))&&!['city','new','one'].includes(short)&&q.includes(short);});
 if(named.length){if(selectedCar&&named.some(c=>c.id===selectedCar.id))return selectedCar;const year=String(text).match(/\b(?:19|20)\d{2}\b/),filtered=year?named.filter(c=>c.year===Number(year[0])):named;if(filtered.length===1)return filtered[0];const visible=filtered.filter(c=>results.some(r=>r.id===c.id));if(visible.length===1)return visible[0];return null;}
 return selectedCar||results[0]||null;
}
export function answerCarFact(car,question){
 const c=buildCarDetailContext(car);if(!c)return null;const q=question.toLowerCase(),name=`${c.year} ${c.model} ${c.variant||''}`,unknown=field=>`${field} is not provided in this car’s captured CDP.`,overview=new Map(c.overview.map(x=>[norm(x.key),x.value]));let text;
 if(/sunroof|airbags?|bluetooth|cruise|reverse camera|parking camera|parking sensor|android auto|apple carplay|ventilat|rear ac|leather/.test(q)){
  const terms=[['sunroof',['sunroof','moonroof']],['airbag',['airbag']],['bluetooth',['bluetooth']],['cruise',['cruise']],['camera',['camera']],['sensor',['sensor']],['android',['androidauto']],['carplay',['applecarplay']],['ventilat',['ventilat']],['rear ac',['rearac']],['leather',['leather']]].filter(([word])=>q.includes(word));
  const facts=c.features.filter(f=>terms.some(([,keys])=>keys.some(k=>norm(f.key+' '+f.label).includes(norm(k)))));
  text=facts.length?facts.map(f=>`${f.label}: ${f.value===true?'Yes':f.value===false?'No':f.value}`).join('. '):unknown('That feature');
 }else if(/price|cost|charges|break.?up/.test(q)){
  text=`Listed price: ${rupees(c.priceRupees)}.`;if(/charges|break.?up|fee|include/.test(q))text+=c.priceSummary?.charges?.length?' '+c.priceSummary.charges.map(x=>`${x.title}: ${x.amountDescription==='INCLUDED'?'included':Number.isFinite(x.amount)?rupees(x.amount):'not provided'}`).join('; '):' Additional charges are not itemized in this car’s CDP.';
 }else if(/\bemi\b|monthly|finance/.test(q))text=c.listedEmiMonthlyRupees?`Source-listed EMI starts at ${rupees(c.listedEmiMonthlyRupees)}/month. This is the captured listing amount; lender eligibility and final terms are not verified.`:unknown('A source-listed EMI');
 else if(/engine|displacement|\bcc\b/.test(q))text=c.specifications?.engineCapacityCc?`Engine capacity: ${c.specifications.engineCapacityCc} cc.`:overview.get('enginecapacity')?`Engine capacity: ${overview.get('enginecapacity')}.`:unknown('Engine capacity');
 else if(/\bseat|seater|people/.test(q))text=c.specifications?.seats?`Seating capacity: ${c.specifications.seats}.`:unknown('Seating capacity');
 else if(/owner|ownership/.test(q))text=c.ownerCount!=null?`Owner count: ${c.ownerCount}.`:unknown('Owner count');
 else if(/insurance/.test(q)){const facts=c.overview.filter(f=>/insurance/i.test(f.key));text=facts.length?facts.map(f=>`${f.label}: ${f.value}`).join('. '):unknown('Insurance details');}
 else if(/warranty|promise|assuran/.test(q)){const a=c.assurance;text=a?.benefits?.length?`${a.title}: ${a.benefits.map(b=>b.title).join(', ')}. These are captured source claims; current eligibility is not verified.`:a?.sourceTitle?`${a.sourceTitle}. Detailed warranty terms are not provided in this captured CDP.`:unknown('Warranty details');}
 else if(/inspect|condition|accident|damage|repair|tyre|tire/.test(q)){const report=c.inspection;text=report&&!report.gated&&report.sections?.length?report.sections.map(s=>`${s.label}${s.status?': '+s.status:''}`).join('; ')+(report.disclosedIssues?.length?'. Disclosed issues: '+report.disclosedIssues.map(i=>i.label||i.heading).join('; '):''):unknown('A public inspection report');}
 else if(/service history|serviced|maintenance/.test(q))text=c.serviceHistory?.available?c.serviceHistory.summary.map(x=>`${x.label}: ${x.value??x.description??'See source record'}`).join('; '):unknown('Service history');
 else if(/mileage|efficien/.test(q))text=c.specifications?.mileageKmpl?`Source mileage: ${c.specifications.mileageKmpl} km/L.`:unknown('Mileage efficiency');
 else if(/boot/.test(q))text=c.specifications?.bootSpaceLitres?`Boot space: ${c.specifications.bootSpaceLitres} litres.`:unknown('Boot space');
 else if(/colour|color/.test(q))text=c.specifications?.colour?`Colour: ${c.specifications.colour}.`:unknown('Colour');
 else if(/kilomet|kilomet|\bkm\b|driven|odometer/.test(q))text=`Odometer: ${Number(c.odometerKm).toLocaleString('en-IN')} km.`;
 else if(/variant/.test(q))text=`Variant: ${c.variant||'not provided'}.`;
 else if(/fuel|transmission|automatic|manual/.test(q))text=`Fuel: ${c.fuel}. Transmission: ${c.transmission}.`;
 else if(/registration/.test(q))text=`Registration region: ${c.registrationRegion||'not provided'}.`;
 else if(/feature|specification|\bspecs\b/.test(q))text=c.features.length?c.features.map(f=>`${f.label}: ${f.value===true?'Yes':f.value===false?'No':f.value}`).join('; '):unknown('Features');
 else text=`${c.variant}; ${rupees(c.priceRupees)}; ${Number(c.odometerKm).toLocaleString('en-IN')} km; ${c.fuel}; ${c.transmission}; ${c.city}.`;
 return {carId:c.id,snapshotVersion:c.snapshotVersion,sourceUrl:c.sourceUrl,text:`${name}: ${text}`,facts:c};
}
