import {sameVehicleModel,makeKey} from '../vehicle-models.js';

// Matches the existing Sell registration demo. This is never an RTO lookup.
const SAMPLE_CAR={make:'Honda',model:'City',year:'2020'};
export function sellVehicleName(vehicle){
 const model=String(vehicle.model||''),make=String(vehicle.make||'');
 return [vehicle.year,make&&!makeKey(model).startsWith(makeKey(make)+' ')?make:'',model].filter(Boolean).join(' ');
}

/** Indicative prototype band only: nearby-year local listing median +/- 10%.
 * Listing prices are not seller offers. No live valuation service is connected.
 */
export function buildSellPreview(input={},cars=[]){
 if(!input.registration&&!input.model)return null;
 const vehicle={...input};
 if(!vehicle.model){
  const sample=vehicle.make?cars.find(car=>makeKey(car.make)===makeKey(vehicle.make)):SAMPLE_CAR;
  if(sample)Object.assign(vehicle,{make:vehicle.make||sample.make,model:sample.model,year:vehicle.year||String(sample.year),demoIdentity:true});
 }
 const matches=cars.filter(car=>sameVehicleModel(car.model,vehicle.model)&&(!vehicle.make||makeKey(car.make)===makeKey(vehicle.make))&&Number.isFinite(car.price)&&car.price>0);
 if(!vehicle.make&&matches[0]?.make)vehicle.make=matches[0].make;
 let comparables=matches;
 if(vehicle.year&&matches.length){
  const gap=Math.min(...matches.map(car=>Math.abs(Number(car.year)-Number(vehicle.year))));
  comparables=gap<=2?matches.filter(car=>Math.abs(Number(car.year)-Number(vehicle.year))===gap):[];
 }
 const prices=comparables.map(car=>car.price).sort((a,b)=>a-b),middle=Math.floor(prices.length/2);
 const median=prices.length?(prices[middle]+prices[Math.floor((prices.length-1)/2)])/2:null;
 const estimate=median?{minLakh:Math.max(.1,Math.floor(median*.9*10)/10),maxLakh:Math.ceil(median*1.1*10)/10,comparableCount:prices.length,demo:true,source:'Local sample listing prices; not a seller offer'}:null;
 const range=estimate?`₹${estimate.minLakh.toFixed(1)}–₹${estimate.maxLakh.toFixed(1)} lakh`:'';
 const name=sellVehicleName(vehicle),identity=`${name}${vehicle.registration?` (${vehicle.registration})`:''}`;
 const text=`${vehicle.demoIdentity?'Sample car for this demo:':'Your car:'} ${identity}. ${range?`Rough demo estimate: ${range}. Based on sample listings, not a final offer.`:'A rough estimate is unavailable for this model in the sample data.'} Book an inspection to get your car’s final valuation.`;
 return {vehicle,name,estimate,range,text,demo:true,identitySource:vehicle.demoIdentity?'sample; not a registration lookup':'provided vehicle details'};
}
