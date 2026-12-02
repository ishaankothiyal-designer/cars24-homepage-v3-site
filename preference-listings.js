import {ALL_DEMO_CARS,sameCity} from './model.js';
import {demoDifferences} from './demo-discovery.js';
import {filterClpCars} from './clp-filters.js';
import {CLP_FILTER_OPTIONS} from './clp-filter-options.js';

/** Keep exact results untouched; a sparse prototype catalogue must not strand a buyer. */
export function withPreferenceAlternatives(result,profile,{extra={},seller='all',limit=12,additionalDifferences=()=>[]}={}){
 if(result.cars.length)return result;
 const cars=[...new Map(ALL_DEMO_CARS.map(car=>[car.id,car])).values()].map(car=>{
  const differences=demoDifferences(car,profile,seller);
  for(const [key,value] of Object.entries(extra)){
   if(!filterClpCars([car],{extra:{[key]:value}}).length){
    const label=CLP_FILTER_OPTIONS.filters[{makes:'makeModel',models:'makeModel'}[key]||key]?.label||key;
    differences.push(`${label} differs`);
   }
  }
  differences.push(...additionalDifferences(car));
  return {...car,demoDifferences:[...new Set(differences)]};
 }).sort((a,b)=>{
  const score=car=>car.demoDifferences.length+(!sameCity(car.city,profile.city)?100:0);
  return score(a)-score(b)||a.price-b.price||String(a.id).localeCompare(String(b.id));
 }).slice(0,limit);
 return {...result,cars,total:0,mode:'alternatives',notice:'Similar cars for you. Some preferences differ; your selected filters are unchanged.'};
}
