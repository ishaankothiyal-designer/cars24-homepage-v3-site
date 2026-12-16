export const BRAIN_CONTEXT_MAX_BYTES = 2047;
const encoder = new TextEncoder();
const open = /^(?:any|all|open to (?:all|both)|no preference|not sure)$/i;
const limitText = (value, limit) => String(value).trim().slice(0, limit);
const object = entries => Object.fromEntries(entries.filter(([,value])=>value!==undefined));
const list = (values=[], limit=6, map=value=>limitText(value,72)) =>
 Array.isArray(values)&&values.length ? values.slice(0,limit).map(map).filter(Boolean) : undefined;

function value(value,limit=72){
 if(value==null||value==='')return undefined;
 if(Array.isArray(value))return list(value,6,item=>limitText(item,limit));
 if(typeof value==='number')return Number.isFinite(value)?value:undefined;
 if(typeof value==='boolean')return value;
 if(typeof value!=='string')return undefined;
 return open.test(value.trim())?'any':limitText(value,limit);
}
const preferenceFields=['budget','body','make','model','fuel','transmission','city','intent'];
function filters(source={}){
 const fields=['min','max','emiMax','seatsMin','kmMax','yearMin','yearMax','ownersMax','city','sort','body','make','model','fuel','transmission','colours','excludedColours','features','needs','unstockedMakes'];
 const selected=object(fields.map(key=>[key,value(source[key])]));
 for(const group of ['include','exclude']){
  const values=object(['body','make','model','fuel','transmission'].map(key=>[key,value(source[group]?.[key])]));
  if(Object.keys(values).length)selected[group]=values;
 }
 return Object.keys(selected).length?selected:undefined;
}
function id(value){
 return typeof value==='object'?value?.id&&limitText(value.id,24):value&&limitText(value,24);
}

export function buildContext({profile={},screen={},handoff={},session={},business={}}={}){
 const context={
  profile:object(preferenceFields.map(key=>[key,value(profile[key]??profile[key==='make'?'makes':key==='model'?'models':key])])),
  screen:object([
   ['route',value(screen.route)],['filters',filters(screen.filters)],['visibleIds',list(screen.visibleIds,10,id)],
   ['inView',id(screen.inView)],['openCar',id(screen.openCar)],
  ]),
  handoff:object([
   ['query',value(handoff.query,160)],['chips',list(handoff.chips,8,chip=>value(chip?.label??chip,45))],
   ['blockers',list(handoff.blockers,3)],['closestIds',list(handoff.closestIds,3,id)],['notes',list(handoff.notes,3)],
  ]),
  session:object([
   ['filters',filters(session.filters)],['shownIds',list(session.shownIds,12,id)],['reference',id(session.reference)],
   ['shortlist',list(session.shortlist,6,car=>({id:id(car),label:value(car.label,54)}))],
   ['comparison',list(session.comparison,2,car=>({id:id(car),label:value(car.year+' '+car.model,54)}))],
   ['previousShortlists',list(session.previousShortlists,2,group=>({label:value(group.resultLabel,45),ids:list(group.carIds,3,id)}))],
   ['finance',session.finance&&object([['id',id(session.finance.id)],['months',value(session.finance.months)],['downRupees',value(session.finance.downRupees)],['ratePct',value(session.finance.ratePct)]])],
   ['turns',list(Array.isArray(session.turns)?session.turns.slice(-4):[],4,turn=>turn?.text?{role:turn.role==='assistant'?'assistant':'user',text:limitText(turn.text,130)}:null)],
   ['pendingAction',session.pendingAction&&object([['tool',value(session.pendingAction.tool)],['id',id(session.pendingAction.id)],['date',value(session.pendingAction.date)],['slot',value(session.pendingAction.slot)]])],
  ]),
  business:object([
   ['journey',value(business.journey)],['vehicle',value(business.vehicle)],['hasRegistration',value(business.hasRegistration)],
   ['loanType',value(business.loanType)],['pendingQuestion',value(business.pendingQuestion)],['appointment',value(business.appointment)],['stage',value(business.stage)],
  ]),
 };
 for(const key of Object.keys(context))if(!Object.keys(context[key]).length)delete context[key];
 const tooLarge=()=>encoder.encode(JSON.stringify(context)).length>BRAIN_CONTEXT_MAX_BYTES;
 const optional=[
  ['session','turns'],['handoff','notes'],['handoff','chips'],['screen','filters'],['handoff','query'],
  ['screen','visibleIds'],['handoff','blockers'],['session','shortlist'],['session','previousShortlists'],['screen','inView'],['profile','model'],
  ['session','shownIds'],['profile','make'],['business','vehicle'],['business','appointment'],
  ['session','filters'],['profile','fuel'],['profile','transmission'],['profile','body'],
 ];
 for(const [section,key] of optional){
  while(tooLarge()&&context[section]?.[key]){
   const item=context[section][key];
   if(Array.isArray(item)&&item.length>1)item.shift();
   else delete context[section][key];
  }
 }
 for(const key of Object.keys(context))if(!Object.keys(context[key]).length)delete context[key];
 return context;
}
