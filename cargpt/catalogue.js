import {filterClpCars} from '../clp-filters.js';
import {CARS as EXISTING_CARS} from '../model.js';
import {matchingCars as filterCars} from '../search-model.js';
// The supplied C3 reference catalogue is excluded from the hosted runtime.
export const C3_CARS=[];
export const CARS=EXISTING_CARS;
export function matchingCars(filters,includeSource=true,pool){const initial=filterCars(filters,pool||(includeSource?CARS:EXISTING_CARS));const constrained=filters.clpProfile||filters.clpFilters?filterClpCars(initial,{profile:filters.clpProfile||{},extra:filters.clpFilters||{}}).filter(car=>!filters.clpSeller||car.seller===filters.clpSeller):initial;return constrained.filter((car,index,cars)=>cars.findIndex(other=>other.listingUrl===car.listingUrl)===index).filter(car=>(!filters.seats||car.seats>=filters.seats)&&(!filters.maxKm||car.km<=filters.maxKm)).sort((a,b)=>filters.cheapest?a.price-b.price:b.year-a.year||(a.ownerCount||1)-(b.ownerCount||1)||a.km-b.km);}
export function nearbyCars(filters){const local=CARS.filter(car=>!filters.city||car.city===filters.city);const sameModel=local.filter(car=>(!filters.model||filters.model==='Any'||car.model===filters.model)&&(!filters.seats||car.seats>=filters.seats));return (sameModel.length?sameModel:local).sort((a,b)=>Math.abs(a.price-filters.max)-Math.abs(b.price-filters.max)).slice(0,3);}
