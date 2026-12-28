import {getMockVehicleProfile} from './mock-vehicle-tags.js';
export function carImage(car) {
 return car.imageUrl || (/^https?:/.test(car.image) ? car.image : `./assets/${car.image}`);
}
const lakh=rupees=>`${(rupees/100000).toFixed(2)} lakh`;
export const searchCardFamily=count=>count>1?'india-mobile-v2':'india-mobile';
/** The smallest recorded cut, as a share of the earlier price, that is worth a tag. */
const NOTABLE_DROP=.05;
const EDITORIAL_TAGS={Recommended:'Recommended',Popular:'Popular','Top picks':'Popular',Featured:'Popular'};
/** The one tag a car has in a listing, if any. A sample shares the pick of its source car, but has no earlier price. */
export function listingTag(car){
 if((car.originalPriceRupees-car.priceRupees)/car.originalPriceRupees>=NOTABLE_DROP)return 'Price drop';
 return EDITORIAL_TAGS[getMockVehicleProfile(car.sourceInventoryId||car.id)?.editorialTag]||'';
}
export function listingCardContext(car,family,city,{buy=false}={}){
 if(family!=='v2.5'&&family!=='v3'&&family!=='buy-preferences')return {};
 return {listingCar:car,listingCity:city,...(buy?{buyShelfTag:listingTag(car)}:{})};
}
export function cardData(car, saved=false, recommended=false, {allowPriceDrop=false,showDemoComparisonPrice=false}={}) {
 const photos=car.photos?.length?car.photos:[carImage(car)];
 const mockProfile=getMockVehicleProfile(car);
 const hasPriceDrop=car.originalPriceRupees>car.priceRupees;
 const priceRupees=car.priceRupees??Math.round(car.price*100000);
 const demoPriceWas=showDemoComparisonPrice&&!hasPriceDrop&&Number.isFinite(priceRupees)&&priceRupees>0;
 // The opt-in CarGPT preview uses a labelled comparison price when the source has no prior price.
 const previousPrice=demoPriceWas?Math.ceil(priceRupees*1.05/1000)*1000:hasPriceDrop?car.originalPriceRupees:null;
 const currentLakh=`${car.price.toFixed(2)} lakh`;
 const previousLakh=previousPrice?lakh(previousPrice):'';
 // Small recorded reductions can round to the same lakh amount on the two lines.
 const showExactRupees=showDemoComparisonPrice&&previousLakh===currentLakh;
 return {
  id:car.id, name:`${car.year} ${car.model}`, variant:car.variant || car.body,
  tags:[`${car.km.toLocaleString('en-IN')} km`,car.fuel,car.transmission==='Automatic'?'Auto':car.transmission,car.registrationRegion].filter(Boolean),
  price:`₹${showExactRupees?priceRupees.toLocaleString('en-IN'):currentLakh}`, photos,photo:car.isDemoSnapshot&&car.cutoutImageUrl?car.cutoutImageUrl:photos[0],photoCount:photos.length,photoIndex:0,
  seller:car.seller,city:car.city,freeTestDrive:!!car.freeTestDrive,location:car.location || car.city,sourceNote:`${car.seller} · Checked ${car.fetchedAt}`,
  listingUrl:car.listingUrl,wishlisted:saved,owned:car.seller==='Cars24 Owned Stock',
  elite:car.category==='ELITE',categoryLabel:car.category==='PRIME'?'PRIME':car.category==='BUDGET'?'Budget':'',recommended,
  mockRibbon:mockProfile?.editorialTag,
  ribbon:allowPriceDrop&&(hasPriceDrop||/^price[ -]?drop$/i.test(car.ribbon||''))?'Price Drop':(/^price[ -]?drop$/i.test(car.ribbon||'')?undefined:car.ribbon),
  recommendedLabel:'Recommended',assuranceLead:car.assuranceLead||'',assurance:car.assurance||'',
  assurances:car.assurances||[],emi:car.emiMonthlyRupees?`EMI ₹${car.emiMonthlyRupees.toLocaleString('en-IN')}/mo`:'',priceWas:previousPrice?`₹${showExactRupees?previousPrice.toLocaleString('en-IN'):previousLakh}`:'',demoPriceWas,usp:car.uspLabel||'',
  ctaPrimary:car.freeTestDrive?'Free Test Drive':'View on CARS24',ctaSecondary:'View Details'
 };
}
export function cardSource(car,recommended=false) {
 return `${car.location || car.city} · CARS24 listing checked ${car.fetchedAt}${recommended?' · Recommended from your selected filters':''}`;
}

/** Shared legacy-to-source data mapping for every runtime vehicle-card consumer. */
export function toVehicleCardData(d,{family=d.family,oneFooter=true}={}){
 const list=family==='list',compact=family==='carousel-grid',assurance=[d.assuranceLead,d.assurance].filter(Boolean).join(' ');
 return {id:d.id,name:d.name,variant:d.variant,tags:list?d.tags?.slice(0,3):d.tags,photo:d.photo,
  photos:compact||list?undefined:d.photos?.map((photo,index)=>index===0?d.photo:photo),
  price:d.emiFirst&&d.emi?d.emi:d.price,emi:compact?undefined:d.emiFirst?`Full price ${d.price}`:d.emi,previousPrice:d.priceWas,
  previousPriceTitle:d.demoPriceWas?'Illustrative comparison price':undefined,
  seller:d.seller,categoryLabel:d.elite?'Elite':d.categoryLabel==='PRIME'?'Mid-range':d.categoryLabel,
  usp:d.usp==='As good as new'?'Good as new':d.usp,ribbon:d.ribbon==='Price Drop'?d.ribbon:d.mockRibbon!==undefined?(d.mockRibbon||undefined):d.ribbon||(d.recommended?'Recommended':undefined),
  assurance:assurance||undefined,location:d.resultNote!==undefined||(oneFooter&&assurance)?undefined:d.location||d.city,
  resultNote:d.resultNote,wishlisted:d.wishlisted};
}
