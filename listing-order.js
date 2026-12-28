import {listingTag} from './car-card-adapter.js';

const OWNED='Cars24 Owned Stock';
const TAGS=['Price drop','Recommended','Popular'];

/**
 * Cars with a tag come before those without one, and in both groups Cars24's own cars before those of other sellers.
 * With `isLocal` each group has the cars of the buyer's city first, and those with a tag go by their tag.
 * Otherwise the cars keep the order they had.
 */
export function tagsFirst(cars,isLocal){
 const places=new Map(cars.map(car=>{
  const tag=TAGS.indexOf(listingTag(car));
  return [car,[tag<0,car.seller!==OWNED,...(isLocal?[!isLocal(car),tag]:[])].map(Number)];
 }));
 return [...cars].sort((a,b)=>{
  const first=places.get(a),second=places.get(b),at=first.findIndex((place,index)=>place!==second[index]);
  return at<0?0:first[at]-second[at];
 });
}
