import {filterClpCars} from './clp-filters.js';
const preferenceFields=['budget','body','fuel','km','transmission','make'];
const hasPick=value=>Array.isArray(value)?value.length>0:Boolean(value&&value!=='any'&&value!=='Any');
const loanCap=profile=>profile.buyLoanBudget===profile.budget;

export function buyPreferenceMatches(cars,{profile,extra={},seller='all'}){
 const eligible=seller==='all'?cars:cars.filter(car=>car.seller===seller);
 if(profile.preferenceMatch!=='any')return filterClpCars(eligible,{profile,extra});
 const pinned={...profile};
 const options={};
 for(const key of preferenceFields){
  if(key==='budget'&&loanCap(profile))continue;
  if(hasPick(profile[key]))options[key]=profile[key];
  delete pinned[key];
 }
 const pool=filterClpCars(eligible,{profile:pinned,extra});
 const picks=Object.entries(options);
 if(!picks.length)return pool;
 // Take turns across the selected preferences so a large choice cannot hide a small one.
 const choices=picks.map(([key,value])=>filterClpCars(pool,{profile:{[key]:value}}));
 const remaining=new Set(choices.flat());
 const result=[];
 const positions=choices.map(()=>0);
 while(remaining.size){
  for(const [index,choice] of choices.entries()){
   while(positions[index]<choice.length&&!remaining.has(choice[positions[index]]))positions[index]++;
   const car=choice[positions[index]];
   if(car&&remaining.delete(car))result.push(car);
  }
 }
 return result;
}
