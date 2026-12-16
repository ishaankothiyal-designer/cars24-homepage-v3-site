import {photoColourObservations,photoColourSnapshot} from './inventory-colour-observations.js';

export const colourNames = [
  'white','black','red','blue','silver','grey','brown','orange','green','maroon','pink','yellow','purple','beige','gold',
];
const aliases = {gray:'grey',burgundy:'maroon',lal:'red',laal:'red'};
const allowedColours = new Set(colourNames);
export const colourWordPattern = `\\b(${[...colourNames,...Object.keys(aliases)].join('|')})\\b`;
export function normalizeColour(value){
 if(typeof value!=='string')return null;
 const colour=value.trim().toLowerCase();
 return allowedColours.has(colour)?colour:Object.hasOwn(aliases,colour)?aliases[colour]:null;
}
export function carColour(car){
 if(!car)return null;
 const recorded=[car.color,car.colour,car.specifications?.colour,car.specifications?.color].map(normalizeColour).find(Boolean);
 if(recorded)return {value:recorded,source:'listing'};
 if(car.snapshotVersion!==photoColourSnapshot)return null;
 const entry=Object.hasOwn(photoColourObservations,car.id)?photoColourObservations[car.id]:null;
 if(!entry||car.cutoutImageUrl?.split('/').at(-1)!==entry[1])return null;
 return {value:entry[0],source:'photo'};
}
export const colourLabel=value=>value[0].toUpperCase()+value.slice(1);
