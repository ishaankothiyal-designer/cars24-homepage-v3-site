import {carColour,colourLabel} from '../inventory-colour.js';
import {buyQuestion,BUY_FIELDS,serviceFromQuery} from './context.js';
import {OUTSIDE_SCOPE} from './ecosystem.js';
import {activityForRequest} from './activity.js';

const labelFor = {body:'body type',make:'make',fuel:'fuel',transmission:'transmission',colour:'colour',city:'city',budget:'budget'};
const distinct = values => [...new Set(values.filter(Boolean))];
const format = new Intl.NumberFormat('en-IN',{maximumFractionDigits:1});
const choice = (field,value,label=value) => ({id:`filter:${field}:${value}`,type:'filter',field,value,label});
const reply = label => ({id:`reply:${label}`,type:'reply',label});
const details = car => ({id:`details:${car.id}`,type:'details',carId:car.id,label:`View ${car.model}`});
const testDrive = carId => ({id:`test-drive:${carId}`,type:'test-drive',carId,label:'Book test drive'});
const similar = carId => ({id:`similar:${carId}`,type:'similar',carId,label:'Show me similar cars'});
const compare = (first,second) => ({id:`compare:${first.id}:${second.id}`,type:'compare',ids:[first.id,second.id],
 label:first.model===second.model?`Compare the two ${first.model} listings`:`Compare ${first.model} and ${second.model}`});
const widgetTurns=new Set(['detail','comparison-picker','booking-prompt','service-picker']);
const serviceFollowUps={
 sell:['Check my car’s value','Book an inspection'],
 loans:['Show loan options','Explain the loan documents'],
 challan:['Check my challans','How do I pay a challan?'],
 insurance:['Show insurance options','Explain what is covered'],
 checks:['Show car check options','Book an inspection'],
 ownership:['View my car details','Show ownership services'],
 fastag:['Show FASTag options','How do I recharge my FASTag?'],
};
const serviceJourneys={valuation:'sell',loan:'loans',challan:'challan',insurance:'insurance',fastag:'fastag'};
const readChoices = (filters,field) => {
 const value=filters.include?.[field]??filters[field];
 return (Array.isArray(value)?value:[value]).filter(item=>item&&item!=='Any');
};
const photoColours = cars => distinct(cars.map(car=>carColour(car)?.value));
const questions = {
 body:'What body type would you prefer?', transmission:'Automatic or manual?',
 fuel:'What fuel type would you prefer?', make:'Do you have a preferred make?',
 colour:'What colour would you like?', city:'Which city should I search in?', budget:'What is your new budget?',
};
const questionPatterns = {
 body:/\b(?:body\s*(?:style|type)|(?:suv|hatchback|sedan).*(?:suv|hatchback|sedan)|gaadi ka type)\b/i,
 transmission:/\b(?:transmission|automatic.*manual|manual.*automatic)\b/i,
 fuel:/\b(?:fuel(?: type)?|petrol.*diesel|diesel.*petrol)\b/i,
 make:/\b(?:preferred (?:car )?(?:make|brands?)|which (?:car )?(?:make|brand)|(?:make|brand) preference)\b/i,
 colour:/\b(?:colou?r|rang)\b/i,
 city:/\b(?:which city|where (?:should i|are you)|preferred city|location should i)\b/i,
 budget:/\b(?:budget|price range|spend|kitne lakh)\b/i,
};
export const questionFor = field => questions[field];
export function requestedFilter(text=''){
 const question=text.trim().match(/([^.!?]+)\?\s*$/)?.[1];
 if(!question)return null;
 const fields=Object.keys(questionPatterns).filter(field=>questionPatterns[field].test(question));
 return fields.length===1?fields[0]:null;
}

function answerChoices(field,filters,cars){
 if(field==='budget'){
  const cap=filters.max;
  const ceilings=cap>0&&cap<60?distinct([Math.max(0.5,Math.floor(cap*.8*2)/2),cap,Math.ceil(cap*1.2*2)/2]):[5,8,12];
  return ceilings.map(value=>choice(field,value,`Up to ₹${format.format(value)} lakh`));
 }
 if(field==='city'){
  const cities=distinct([filters.city==='any'||filters.city==='NCR'?null:filters.city,...cars.map(car=>car.city)]).slice(0,2);
  return [...cities.map(city=>choice(field,city,city)),choice(field,'Any','Any city')];
 }
 if(field==='colour'){
  const selected=new Set([...(filters.colours??[]),...(filters.excludedColours??[])]);
  const colours=distinct([...photoColours(cars),'white','silver','red','black','blue'])
   .filter(colour=>!selected.has(colour)).slice(0,3);
  return [...colours.map(value=>choice(field,value,colourLabel(value))),choice(field,'Any','Any colour')];
 }
 if(field==='make'){
  const makes=distinct(cars.map(car=>car.make)).slice(0,3);
  return [...makes.map(value=>choice(field,value)),choice(field,'Any','Any make')];
 }
 const options=buyQuestion(BUY_FIELDS.filter(key=>key!==field))?.options??[];
 return options.map(({value,label})=>choice(field,value,value==='Any'?`Any ${labelFor[field]}`:label));
}

function cheaperBudget(cars,filters){
 const prices=cars.map(car=>car.price).filter(Number.isFinite).sort((a,b)=>a-b);
 if(prices.length<2||prices[0]===prices.at(-1))return null;
 const middle=prices[Math.floor((prices.length-1)/2)];
 const cap=Math.ceil(middle*10)/10;
 return cap>=prices.at(-1)||(filters.max!=null&&cap>=filters.max)?null:cap;
}

export function nextActions(state){
 const turn=state.messages.at(-1);
 if(turn?.role!=='assistant'||!turn.text||state.error||state.journeyQuestion||widgetTurns.has(turn.kind)||['intro','entry','slots','booking-pending','services'].includes(state.stage))return [];
 const userText=state.messages.findLast(message=>message.role==='user')?.text??'';
 const car=turn.car??state.selectedCar;
 if(turn.text===OUTSIDE_SCOPE)return ['Show matching cars','Check my car’s value','Show loan options'].map(reply);
 const offer=state.pendingAction;
 if(offer?.tool==='book_test_drive')return [reply('Confirm test drive'),{...testDrive(offer.id),label:'Choose another time'}];
 if(turn.booking){
  if(turn.booking.kind==='inspection')return (turn.booking.status==='confirmed'?
   ['How do I prepare for the inspection?','What happens after the inspection?']:serviceFollowUps.sell).map(reply);
  const booked=turn.booking.car;
  if(!booked)return [reply('Show matching cars')];
  if(turn.booking.status==='cancelled')return [testDrive(booked.id),similar(booked.id)];
  const first=turn.similarCars?.[0];
  return first?[details(first),compare(booked,first)]:[similar(booked.id),reply('Show matching cars')];
 }
 if(turn.finance||(car&&/\b(?:emi|down payment|loan (?:term|terms|tenure))\b/i.test(turn.text)&&/\b(?:emi|down payment|loan|tenure|finance)\b/i.test(userText))){
  const carId=turn.finance?.id??car.id;
  const financeActions=[['down-payment','Down payment'],['terms','Loan terms']]
   .filter(([topic])=>topic!==turn.financeTopic)
   .map(([topic,label])=>({id:`finance:${carId}:${topic}`,type:'finance',carId,topic,label}));
  const alreadyBooked=state.booking?.status==='confirmed'&&state.booking.carId===carId;
  return [...financeActions,alreadyBooked?similar(carId):testDrive(carId)];
 }
 if(turn.comparison?.cars?.length)return turn.comparison.cars.map(details);
 if(turn.serviceActions?.length)return [];
 const filters=state.engineFilters??state.searchContext?.engineFilters??state.filters;
 const cars=state.results.filter(car=>!turn.carIds?.length||turn.carIds.includes(car.id));
 const journey=(turn.sellPreview?'sell':turn.challans?'challan':serviceFromQuery(userText)||serviceJourneys[activityForRequest(userText)])||state.entryContext?.journey;
 const shopping=state.searchContext||state.engineFilters||['buy','all',null,undefined].includes(journey);
 const field=turn.nextFilter??(shopping?requestedFilter(turn.text):null);
 if(field)return answerChoices(field,filters,cars);
 const model=readChoices(filters,'model'),make=readChoices(filters,'make');
 if(turn.replies?.length){
  const actions=turn.replies.map(reply);
  if(model.length||make.length||filters.unstockedMakes?.length)actions.splice(Math.min(1,actions.length),0,choice('make','Any','Any make'));
  return actions.slice(0,4);
 }
 if(!['results','alternatives'].includes(turn.kind)||!cars.length){
  if(serviceFollowUps[journey])return serviceFollowUps[journey].map(reply);
  if(car)return [details(car),similar(car.id),state.booking?.status==='confirmed'&&state.booking.carId===car.id?reply('Show EMI options'):testDrive(car.id)];
  return [reply('Show matching cars'),{id:'question:budget',type:'question',field:'budget',label:'Choose a budget'}];
 }
 const actions=[];
 const first=cars[0],second=cars.find(car=>car.id!==first.id&&car.model!==first.model&&(!car.listingUrl||car.listingUrl!==first.listingUrl));
 if(second)actions.push(compare(first,second));
 if(!readChoices(filters,'transmission').length&&cars.some(car=>car.transmission==='Automatic')&&cars.some(car=>car.transmission==='Manual')){
  actions.push(choice('transmission','Automatic','Automatic only'));
 }
 const cap=cheaperBudget(cars,filters);
 if(cap!==null)actions.push(choice('budget',cap,`Up to ₹${format.format(cap)} lakh`));
 if(actions.length<3)actions.push(details(first));
 return actions.slice(0,3);
}

export function parseClearPreference(text){
 const field=text.trim().toLowerCase().match(/^(?:any|all|clear|remove) (?:the )?(make|brand|model|body(?: type)?|fuel|transmission|colou?r|budget|city)(?: filter)?[.!]?$/)?.[1];
 if(!field)return null;
 return {brand:'make','body type':'body',color:'colour'}[field]??field;
}

export function applySearchAction(base,{field,value}){
 const filters=structuredClone(base);
 const any=value==='Any';
 if(field==='budget'){
  filters.min=null;filters.max=any?null:value;
 }else if(field==='city'){
  filters.city=any?'any':value;
 }else if(field==='colour'){
  filters.colours=any?[]:[value];filters.excludedColours=[];
  filters.notes=filters.notes.filter(note=>note!=='Colour is based on reviewed listing photos.');
 }else if(Object.hasOwn(filters.include,field)){
  filters.include[field]=any?[]:[value];filters.exclude[field]=[];
  if(field==='make'){filters.include.model=[];filters.exclude.model=[];}
  if(field==='make'||field==='model')filters.unstockedMakes=[];
 }
 return filters;
}
