import {SERVICE_CATALOGS} from '../service-catalog.js';

const taskKey=label=>label.toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/_$/,'');
export const BUSINESS_TOPICS=['buy','sell','loans','insurance','checks','ownership','appointments','saved'];
export const OUTSIDE_SCOPE='I can help with Cars24, including buying and selling cars, loans, insurance, vehicle checks and ownership services. What would you like help with?';

const tasks=Object.fromEntries(Object.entries(SERVICE_CATALOGS).flatMap(([category,{items}])=>items.map(([label,description])=>{
 const family=category==='care'?'ownership':category;
 const route={'Sell my car':'sell','Check challans':'challan'}[label]||label;
 return [taskKey(label),{label,description,route,family:label==='Car insurance'?'insurance':family}];
})));

export const CARS24_SERVICES={
 ...tasks,
 garage:{label:'Open My Garage',route:'garage',family:'ownership',description:'Manage the cars and services in My Garage'},
 sell_valuation:{...tasks.car_valuation,route:'sell'},
 loan_eligibility:{label:'Check loan eligibility',route:'Loan eligibility',family:'loans',description:'Start the eligibility flow'},
 insurance:{...tasks.car_insurance,description:'Start the motor insurance flow'},
 fastag:tasks.buy_or_recharge_fastag,
 test_drive:{label:'View test-drive options',route:'booking',family:'appointments',description:'Continue to the demo test-drive flow'},
 orders:{label:'View orders',route:'retail-orders',family:'appointments',description:'Open the order and appointment history'},
 saved_cars:{label:'View saved cars',route:'saved',family:'saved',description:'Open the listings saved in this prototype'},
};

export const BUSINESS_ENTRY_OPTIONS={
 insurance:{text:'Which kind of insurance would you like help with?',intents:['car_insurance','bike_insurance','health_insurance','life_insurance','existing_cover']},
 checks:{text:'Would you like to arrange an inspection or check your vehicle’s records?',intents:['new_car_pdi','used_car_inspection','vehicle_history','rto_records','odometer_records']},
 ownership:{text:'What would you like to do for your car?',intents:['garage','check_challans','fastag','roadside_assistance','warranty','assured_buyback']},
};

const boundaries={
 buy:'Inventory and vehicle details come from the current Cars24 snapshot. Use listing tools for price, specifications and availability.',
 sell:'The valuation uses sample comparable listings. A final offer would require an inspection.',
 loans:'EMI calculations are indicative. Eligibility and approval must come from the dedicated loan flow.',
 insurance:'These routes start insurance journeys. The prototype has no verified premiums, policy coverage or claims status.',
 checks:'Physical inspections and vehicle records are separate journeys. Use the listed routes for each.',
 ownership:'Challan records in chat are examples. FASTag, roadside assistance, warranty and buyback are service entry points.',
 appointments:'Appointments can be offered in the local demo. A test drive requires an explicit user confirmation.',
 saved:'Saved listings are available from the prototype’s saved-cars page.',
};

export function businessContext(topics,current={}){
 return {
  current,
  businesses:topics.map(topic=>({
   topic,scope:boundaries[topic],
   services:Object.entries(CARS24_SERVICES)
    .filter(([,service])=>service.family===topic)
    .map(([intent,{label,description}])=>({intent,label,description})),
  })),
 };
}
