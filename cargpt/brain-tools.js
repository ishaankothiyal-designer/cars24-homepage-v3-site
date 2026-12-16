import {buildCarDetailContext,resolveCarReference} from '../ui/car-detail-context.js';
import {monthlyPayment} from '../roadmap-model.js';
import {carColour,normalizeColour} from '../inventory-colour.js';
import {BUSINESS_TOPICS,CARS24_SERVICES,businessContext} from './ecosystem.js';

const groups=['body','fuel','transmission','make','model'];
const numeric=['min','max','emiMax','seatsMin','kmMax','yearMin','yearMax','ownersMax'];
const strings=['city','sort','intent'];
const lists=['colours','excludedColours','features','needs','unstockedMakes'];
const sorts=['relevance','price','year','km','mileage'];
const intents=['search','advice','compare','unclear'];
const string={type:'STRING'}, number={type:'NUMBER'};
const arr=items=>({type:'ARRAY',items});
const obj=properties=>({type:'OBJECT',properties});
const fields=(keys,schema)=>Object.fromEntries(keys.map(key=>[key,schema]));
const group=obj(fields(groups,arr(string)));
const filter=obj({...fields(numeric,number),city:string,sort:{...string,enum:sorts},intent:{...string,enum:intents},...fields(lists,arr(string)),include:group,exclude:group});
const tool=(name,description,properties,required=[])=>({name,description,parameters:{...obj(properties),required}});

export const BRAIN_TOOLS=[
 tool('search_cars','Show Cars24 listings with the requested constraints. Retain omitted filters unless the shopper requests a fresh search. Use max/min in lakh, seatsMin for capacity and include/exclude groups. Keep explicitly requested makes even when unstocked. Use a short label for independent shortlists.',{filters:filter,sort:string,city:string,label:string,fresh:{type:'BOOLEAN'}},['filters']),
 tool('refine','Change only the named current filters. Remove by key, for example budget, city, colours or inc.fuel. Cheaper ones sort by price.',{add:filter,remove:arr(string),sort:string}),
 tool('find_listings','Look up real listing IDs by make/model, year and city. Set allowNearby for comparisons when the city is a preference. Check each returned city before describing where a car is listed.',{model:string,year:number,city:string,allowNearby:{type:'BOOLEAN'}},['model']),
 tool('get_car','Read listing facts for a known car ID. For this car use the open or reference ID. Missing values are not listed.',{id:string},['id']),
 tool('compare','Compare two or three distinct shown or inventory IDs, in the order requested.',{ids:arr(string)},['ids']),
 tool('calc_emi','Calculate estimated EMI for a captured listing. Use downRupees for an explicit rupee amount and downPct for a percentage.',{id:string,downPct:number,downRupees:number,months:number,ratePct:number},['id']),
 tool('save_car','Save a known listing in the local demo.',{id:string},['id']),
 tool('book_test_drive','Open the test-drive date/time picker. Propose a slot for explicit confirmation only when the shopper chose a date and one exact time. Pass date as tomorrow or YYYY-MM-DD. Omit any missing choice.',{id:string,slot:string,date:string}),
 tool('get_appointment_slots','Show the existing date/time picker for a known listing or seller vehicle. Use for appointment availability, another date or time, or to help the shopper choose. This does not reserve anything.',{kind:{...string,enum:['test-drive','inspection']},date:string,id:string},['kind']),
 tool('get_business_context','Read the supported Cars24 services, current business context and data limits. Use to answer process or capability questions, or when deciding which service fits.',{topics:arr({...string,enum:BUSINESS_TOPICS})},['topics']),
 tool('get_sell_estimate','Get a grounded demo valuation for the shopper’s car. Use the provided make, model, year or registration together with retained seller details. A sample estimate requires a known model. Do not use buying inventory as an offer.',{make:string,model:string,year:number,registration:string}),
 tool('get_demo_challans','Show demo challan records for an explicitly supplied registration or the retained vehicle. This is not a live government lookup.',{registration:string}),
 tool('services','Show an action for an existing Cars24 service. Use its intent key from get_business_context. For a loan on a requested model, use a verified listing ID.',{intent:{...string,enum:Object.keys(CARS24_SERVICES)},carId:string},['intent']),
 tool('outside_cars24','Decline requests outside the Cars24 ecosystem. Call only when the entire prompt is outside scope. No lookup or action is performed.',{}),
];

const dictionary=value=>value&&typeof value==='object'&&!Array.isArray(value);
const listOfStrings=value=>Array.isArray(value)&&value.length<=20&&value.every(item=>typeof item==='string'&&item.trim()&&item.length<=100);
const cleanString=value=>typeof value==='string'&&value.trim().length>0&&value.length<=100;
const invalid=message=>({error:message});

function mergeFilters(base,add){
 if(!dictionary(add))throw Error('Filters must be an object');
 const next=structuredClone(base);
 for(const [key,value] of Object.entries(add)){
  if(value==null)continue;
  if(numeric.includes(key)){
   if(typeof value!=='number'||!Number.isFinite(value)||value<0)throw Error(`Invalid ${key}`);
   if(key==='seatsMin'&&(!Number.isInteger(value)||value<2||value>9))throw Error('Seats must be 2–9');
   if(key==='max'&&next.max!==value&&!Object.hasOwn(add,'min'))next.min=null;
   next[key]=value;
  }else if(lists.includes(key)){
   if(!listOfStrings(value))throw Error(`Invalid ${key}`);
   if(['colours','excludedColours'].includes(key)&&value.some(shade=>!normalizeColour(shade)))throw Error('Unknown colour');
   next[key]=['colours','excludedColours'].includes(key)?value.map(normalizeColour):value;
   if(key==='colours'&&!Object.hasOwn(add,'excludedColours'))next.excludedColours=[];
  }else if(strings.includes(key)){
   if(!cleanString(value)||key==='sort'&&!sorts.includes(value)||key==='intent'&&!intents.includes(value))throw Error(`Invalid ${key}`);
   next[key]=value;
  }else if(key==='include'||key==='exclude'){
   if(!dictionary(value))throw Error(`Invalid ${key}`);
   for(const [field,items] of Object.entries(value)){
    if(!groups.includes(field)||!listOfStrings(items))throw Error(`Invalid ${field}`);
    next[key][field]=items.filter(item=>!/^any$/i.test(item));
    if(key==='include')next.exclude[field]=next.exclude[field].filter(item=>!items.includes(item));
   }
   if(key==='include'&&value.model?.length&&!value.make)next.include.make=[];
   if(key==='include'&&Object.hasOwn(value,'make')){
    next.unstockedMakes=[];
    if(!value.model)next.include.model=[];
   }
  }else throw Error(`Unknown filter ${key}`);
 }
 return next;
}

function removeFilters(filters,keys){
 if(!listOfStrings(keys))throw Error('Invalid remove list');
 for(const key of keys){
  if(key==='budget')filters.min=filters.max=null;
  else if(key==='year')filters.yearMin=filters.yearMax=null;
  else if(key==='city')filters.city='any';
  else if(key==='sort')filters.sort='relevance';
  else if(numeric.includes(key))filters[key]=null;
  else if(lists.includes(key))filters[key]=[];
  else {
   const field=key.replace(/^inc\./,'');
   if(!groups.includes(field))throw Error(`Unknown removable filter ${key}`);
   filters.include[field]=[];filters.exclude[field]=[];
   if(field==='make'){filters.include.model=[];filters.unstockedMakes=[];}
  }
 }
 return filters;
}

export function describeBrainSearch(output,findCar){
 return {
  route:output.route,count:output.alternativesOnly?0:output.results.length,...(output.alternativesOnly?{alternativesOnly:true}:{}),ladderStep:output.ladder.findIndex(step=>step.used)+1,notice:output.notice,
  filters:output.filters,blockers:output.blockers,carServices:output.carServices,
  cars:output.results.slice(0,6).flatMap(item=>{
   const car=findCar(item.id);if(!car)return [];
   return [{id:car.id,title:`${car.year} ${car.model}`,price:car.price,km:car.km,fuel:car.fuel,
    transmission:car.transmission,city:car.city,distanceKm:item.distanceKm,why:item.why,differences:item.differences}];
  }),
 };
}

export function estimateEmi(car,args={}){
 const price=car.priceRupees??Math.round(car.price*100000),months=args.months??60,ratePct=args.ratePct??12,downPct=args.downPct??20;
 const downRupees=args.downRupees??Math.round(price*downPct/100);
 if(![price,months,ratePct,downPct,downRupees].every(Number.isFinite)||price<=0||
   !Number.isInteger(months)||months<1||months>120||ratePct<0||ratePct>50||downPct<0||downPct>100||downRupees<0||downRupees>price)return {error:'Invalid finance inputs'};
 return {id:car.id,priceRupees:price,downRupees,months,ratePct,monthlyRupees:Math.round(monthlyPayment(price,downRupees,ratePct,months)),estimate:true};
}

export function createBrainTools({getFilters,search,findCar,shownCars,reference,loadDetail,showComparison,save,offerBooking,showService,findListings,getBusinessState,sellEstimate,showChallans,appointmentSlots,decline,resetFilters=getFilters}){
 const resolve=input=>{
  if(typeof input==='string'&&findCar(input))return findCar(input);
  if(input==null||/^(?:the )?(?:this|that|it|selected|current|first|second|third|fourth|1st|2nd|3rd|4th)(?: car| one)?$/i.test(input)){
   return resolveCarReference(input??'this car',{selectedCar:reference(),results:shownCars()});
  }
  return null;
 };
 const find=async(filters,label)=>{
  if(filters.intent==='unclear')return {route:'Car GPT',count:0,ladderStep:0,cars:[],carServices:[],blockers:["I didn't get that"]};
  const result=await search(filters,label);
  return result?describeBrainSearch(result,findCar):invalid('Inventory could not be loaded');
 };
 const facts=async car=>{
  if(car.snapshotVersion&&!car.detail)try{await loadDetail(car);}catch{ /* Catalogue facts remain available. */ }
  const {id,priceRupees,priceLakh,year,odometerKm,model,variant,fuel,transmission,body,seats,city,ownerCount,seller,sourceUrl,specifications,serviceHistory,features,listedEmiMonthlyRupees,assurance,inspection,priceSummary}=buildCarDetailContext(car);
  return {id,priceRupees,priceLakh,year,odometerKm,model,variant,fuel,transmission,body,seats,sourceUrl,
   city,ownerCount,seller,
   mileageKmpl:specifications?.mileageKmpl??car.mileageKmpl??null,safetyRating:specifications?.safetyRating??null,
   colour:carColour(car)?.value??specifications?.colour??specifications?.color??null,serviceHistory:serviceHistory?.available?serviceHistory.summary:null,
   features,listedEmiMonthlyRupees,
   assurance:assurance?.benefits?.map(benefit=>benefit.title).filter(Boolean)??null,
   inspection:inspection&&!inspection.gated?inspection.sections?.slice(0,8).map(({label,status})=>({label,status}))??null:null,
   charges:priceSummary?.charges?.slice(0,8).map(({title,amount,amountDescription})=>({title,amount:Number.isFinite(amount)?amount:null,amountDescription}))??null};
 };
 return async function run(name,args={}){
  if(!dictionary(args))return invalid('Arguments must be an object');
  try{
   switch(name){
   case 'search_cars':
    if(!dictionary(args.filters))return invalid('Filters must be an object');
    return await find(mergeFilters(args.fresh===true?resetFilters():getFilters(),{...args.filters,...(args.sort!==undefined?{sort:args.sort}:{}),...(args.city!==undefined?{city:args.city}:{})}),cleanString(args.label)?args.label.trim():undefined);
   case 'refine':
    if(args.add!==undefined&&!dictionary(args.add))return invalid('Filters must be an object');
    return await find(mergeFilters(removeFilters(structuredClone(getFilters()),args.remove??[]),
     {...args.add,...(args.sort!==undefined?{sort:args.sort}:{})}));
   case 'get_car': {
    const car=resolve(args.id);return car?await facts(car):invalid('Unknown listing ID');
   }
   case 'find_listings':
    if(!cleanString(args.model)||args.city!==undefined&&!cleanString(args.city)||args.year!==undefined&&!Number.isInteger(args.year)||args.allowNearby!==undefined&&typeof args.allowNearby!=='boolean')return invalid('Specify a car model and optionally a city and listing year');
    return {cars:findListings(args)};
   case 'compare': {
    if(!Array.isArray(args.ids)||args.ids.length<2||args.ids.length>3)return invalid('Choose two or three listings');
    const cars=args.ids.map(resolve);
    if(cars.some(car=>!car)||new Set(cars.map(car=>car.listingUrl||car.id)).size!==cars.length)return invalid('Choose distinct known listings');
    if(cars.length===2)showComparison(cars);
    return {ids:cars.map(car=>car.id),cars:await Promise.all(cars.map(facts)),widget:cars.length===2};
   }
   case 'calc_emi': {
    const car=resolve(args.id);if(!car)return invalid('Unknown listing ID');
    return estimateEmi(car,args);
   }
   case 'save_car': {
    const car=resolve(args.id);if(!car)return invalid('Unknown listing ID');
    return {id:car.id,saved:Boolean(await save(car.id))};
   }
   case 'book_test_drive': {
    const car=resolve(args.id);if(!car)return invalid('Choose a listing for the demo test drive');
    return offerBooking(car,args);
   }
   case 'get_appointment_slots': {
    if(!['test-drive','inspection'].includes(args.kind)||args.date!==undefined&&!cleanString(args.date))return invalid('Choose an inspection or test drive and optionally a date');
    const car=args.kind==='test-drive'&&args.id!==undefined?resolve(args.id):null;
    if(args.kind==='test-drive'&&args.id!==undefined&&!car)return invalid('Unknown listing ID');
    return appointmentSlots({...args,car});
   }
   case 'services': {
    if(!Object.hasOwn(CARS24_SERVICES,args.intent))return invalid('Unknown service intent');
    const car=args.carId==null?null:resolve(args.carId);
    if(args.carId!=null&&!car)return invalid('Unknown listing ID');
    const service=CARS24_SERVICES[args.intent];
    showService(service,car);
    return {intent:args.intent,carId:car?.id??null,service,requiresUserAction:true};
   }
   case 'get_business_context':
    if(!Array.isArray(args.topics)||!args.topics.length||args.topics.some(topic=>!BUSINESS_TOPICS.includes(topic)))return invalid('Choose supported Cars24 business topics');
    return businessContext([...new Set(args.topics)],getBusinessState?.());
   case 'get_sell_estimate':
    if(['make','model','registration'].some(key=>args[key]!==undefined&&!cleanString(args[key]))||args.year!==undefined&&(!Number.isInteger(args.year)||args.year<1900||args.year>new Date().getFullYear()))return invalid('Supply a valid vehicle make, model, year or registration');
    return sellEstimate(args);
   case 'get_demo_challans':
    if(args.registration!==undefined&&!cleanString(args.registration))return invalid('Provide a valid vehicle registration');
    return showChallans(args.registration);
   case 'outside_cars24':
    return decline();
   default:return invalid('Unknown CarGPT tool');
   }
  }catch(error){return invalid(error instanceof Error?error.message:'The action could not be completed');}
 };
}
