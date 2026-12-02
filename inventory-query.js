const norm=v=>String(v??'').toLowerCase().replace(/[^a-z0-9]/g,'');
const aliases={sunroof:['sunroofmoonroof','sunrooftype'],reverseCamera:['rearviewcamera','reversecamera','rearparkingcamera','parkingcamera'],parkingSensors:['reversesensors','rearparkingsensors','parkingsensors'],bluetooth:['bluetoothcompatibility','bluetoothconnectivity'],cruiseControl:['cruisecontrol']};
const positive=v=>v===true||(v!=null&&!['','false','no','none','0','na','unknown','notavailable','notprovided','notapplicable','null','undefined','optional'].includes(norm(v)));
export function matchesInventoryFacts(car,filters={}){
 if(filters.seats&&filters.seats!=='Any'&&(car.seats==null||car.seats<Number(filters.seats)))return false;
 if(filters.maxKm!=null&&(!Number.isFinite(car.km)||car.km>filters.maxKm))return false;
 if(filters.ownerCount!=null&&car.ownerCount!==filters.ownerCount)return false;
 const facts=car.features||[];
 for(const required of filters.requiredFeatures||[]){const keys=aliases[required]||[norm(required)];if(!facts.some(f=>keys.some(k=>norm(f.key)===k)&&positive(f.value)))return false;}
 return true;
}
