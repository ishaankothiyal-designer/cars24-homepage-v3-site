import {validRegistration,normalizeRegistration} from '../model.js';
import {resolveVehicleModel,resolveVehicleMake,sameVehicleModel} from '../vehicle-models.js';

const plate=/\b(?:[a-z]{2}[\s-]*\d{1,2}[\s-]*[a-z]{1,3}[\s-]*\d{4}|\d{2}[\s-]*bh[\s-]*\d{4}[\s-]*[a-z]{1,2})\b/i;
const plateLabel=/\b(?:registration(?: number)?|(?:car|vehicle) number|number plate|license plate)\s*(?:is\b|:|=)?\s*([a-z\d-]+)/i;

export function vehicleReply(text,cars){
 const compact=text.trim().replace(/[\s-]/g,'');
 const standalone=validRegistration(compact);
 const candidate=standalone?compact:text.match(plate)?.[0]?.replace(/[\s-]/g,'');
 const registration=candidate&&validRegistration(candidate)?normalizeRegistration(candidate):undefined;
 const invalidRegistration=!registration&&/\d/.test(text.match(plateLabel)?.[1]||text.trim())&&
  (plateLabel.test(text)||/^(?:[a-z]{2}\d|\d{2}bh)[a-z\d]{3,12}$/i.test(compact));
 // Look for the seller's model in the text around the registration.
 const rest=standalone?'':candidate?text.replace(plate,' '):text;
 const model=resolveVehicleModel(rest,cars);
 const year=rest.match(/\b(?:19|20)\d{2}\b/)?.[0];
 return {registration,invalidRegistration,make:model?.make||resolveVehicleMake(rest),model:model?.model,year};
}

export function mergeVehicleReply(previous={},updates={}){
 const changedPlate=updates.registration&&previous.registration&&updates.registration!==previous.registration;
 const changedModel=updates.model&&previous.model&&!sameVehicleModel(updates.model,previous.model);
 const replacesSample=previous.demoIdentity&&(updates.make||updates.model);
 const retained=changedPlate?{city:previous.city}:changedModel||replacesSample?{city:previous.city,registration:previous.registration}:previous;
 return {...retained,...updates};
}
