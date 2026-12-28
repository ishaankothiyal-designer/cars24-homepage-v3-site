export {buyPreferenceMatches} from './buy-preference-matching.js';
import {OPEN_FILTERS} from './roadmap-model.js';

const preferenceFields=['budget','body','fuel','km','transmission','make'];
const extraFields={budget:'budget',body:'body',fuel:'fuel',km:'km',transmission:'transmission',make:'makes'};
const hasPick=value=>Array.isArray(value)?value.length>0:Boolean(value&&value!=='any'&&value!=='Any');

export function buyPreferenceProfile(base,picks,flexible=false,loanBudget=null){
 const profile={...base,...OPEN_FILTERS,intent:'buy',buyLoanBudget:loanBudget};
 for(const key of preferenceFields)if(hasPick(picks[key]))profile[key]=picks[key];
 profile.preferenceAnswers=preferenceFields.filter(key=>hasPick(profile[key]));
 profile.preferenceMatch=flexible?'any':undefined;
 return profile;
}

export function buyPreferenceAnswers(answers,key,value,flexible){
 const profile={...answers.profile,[key]:hasPick(value)?value:OPEN_FILTERS[key]};
 const extra={...answers.extra};
 delete extra[extraFields[key]];
 if(key==='make'){profile.model='Any';delete extra.models;}
 if(key==='budget')profile.buyLoanBudget=null;
 profile.preferenceMatch=flexible?'any':undefined;
 profile.preferenceAnswers=preferenceFields.filter(field=>hasPick(profile[field]));
 return {...answers,profile,extra};
}
