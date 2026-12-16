const statuses={
 think:'Thinking…',
 search:'Finding matching cars…',
 refine:'Updating your shortlist…',
 details:'Opening car details…',
 photos:'Loading listing photos…',
 compare:'Comparing your cars…',
 emi:'Calculating monthly EMI…',
 valuation:'Estimating your car’s value…',
 inspection:'Checking inspection dates…',
 drive:'Checking test-drive times…',
 confirmInspection:'Confirming your inspection…',
 confirmDrive:'Confirming your test drive…',
 loan:'Checking loan options…',
 challan:'Looking up demo challans…',
 insurance:'Checking insurance options…',
 fastag:'Finding FASTag options…',
 save:'Saving your selection…',
};

export function carGPTActivity(kind,car){
 const defaultLabel=statuses[kind]??statuses.think;
 const model=typeof car?.model==='string'?car.model.trim():'';
 const label=kind==='details'&&model&&model.length<=25?`Opening ${model}…`:defaultLabel;
 return {kind,label};
}

const tools={
 search_cars:'search',refine:'refine',get_car:'details',get_car_details:'details',show_car:'details',
 show_photos:'photos',compare:'compare',compare_cars:'compare',calc_emi:'emi',show_emi:'emi',
 save_car:'save',book_test_drive:'drive',show_slots:'drive',show_inspection_slots:'inspection',
 get_demo_challans:'challan',get_sell_estimate:'valuation',update_vehicle:'valuation',find_listings:'search',
};
const services={
 sell_valuation:'valuation',check_challans:'challan',loan_eligibility:'loan',insurance:'insurance',fastag:'fastag',
};

export function activityForTool(name,args,appointmentKind){
 if(name==='services')return services[args?.intent];
 if(name==='get_appointment_slots')return args?.kind==='inspection'?'inspection':'drive';
 if(name==='select_appointment_slot')return appointmentKind==='inspection'?'inspection':'drive';
 if(name==='confirm_appointment')return appointmentKind==='inspection'?'confirmInspection':'confirmDrive';
 return Object.hasOwn(tools,name)?tools[name]:undefined;
}

// This only labels work while routing or tool selection is underway.
export function activityForRequest(text,{journey,appointmentKind}={}){
 if(/\binspect(?:ion)?\b/i.test(text))return 'inspection';
 if(/\btest[ -]drive\b|\b(?:book|reschedule)\b.*\b(?:appointment|slot)\b/i.test(text)){
  return journey==='sell'||appointmentKind==='inspection'?'inspection':'drive';
 }
 if(/\b(?:compare|versus|vs\.?|side by side)\b/i.test(text))return 'compare';
 if(/\b(?:emi|monthly payments?|instalments?)\b/i.test(text))return 'emi';
 if(/\b(?:loan|loans|finance|financing)\b/i.test(text))return 'loan';
 if(/\b(?:sell|selling|valuation|value my car)\b/i.test(text))return 'valuation';
 if(/\bchallans?\b/i.test(text))return 'challan';
 if(/\binsurance\b/i.test(text))return 'insurance';
 if(/\bfast\s?tag\b/i.test(text))return 'fastag';
 if(/\b(?:photos?|pictures?|gallery)\b/i.test(text))return 'photos';
 if(/\b(?:save|shortlist) (?:this|that|the)\b/i.test(text))return 'save';
 if(/\b(?:mileage|safety rating|good deal|service history|details of|open (?:this|that|the))\b/i.test(text))return 'details';
 if(/\b(?:cheaper|only petrol|only diesel|sort by|remove (?:the )?filter)\b/i.test(text))return 'refine';
 if(/\b(?:cars?|suvs?|hatchbacks?|sedans?|seaters?)\b/i.test(text))return 'search';
 return 'think';
}
