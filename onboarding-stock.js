import {matches,sameCity} from './model.js';

const fields=['budget','body','fuel','km','make','transmission'];
const inventoryCache=new WeakMap();

/** Find eligible choices using the existing listing filters and the selected city. */
export function onboardingStock(cars,profile){
 let cache=inventoryCache.get(cars);
 if(!cache||cache.length!==cars.length){
  cache={length:cars.length,answers:new Map(),cities:new Set(cars.map(car=>car.city))};
  inventoryCache.set(cars,cache);
 }
 const city=[...cache.cities].some(candidate=>sameCity(candidate,profile.city))?profile.city:'Any';
 return (key,value)=>{
  const selected=Object.fromEntries(fields.map(field=>[field,field===key?value:profile[field]]));
  const query={...selected,city};
  const id=JSON.stringify(query);
  if(!cache.answers.has(id)){
   if(cache.answers.size>=512)cache.answers.delete(cache.answers.keys().next().value);
   cache.answers.set(id,matches(query,cars).length>0);
  }
  return cache.answers.get(id);
 };
}
