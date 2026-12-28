/** Dashboard-only presentation preferences. Vehicle data and journey state stay with callers. */
const sharedFamilies=['india-mobile','india-mobile-v2','list'];
const listingOnlyFamilies=['v2.5','v3'];
const listingVersionKey='cars24-listing-card-version';
export const DEFAULT_LISTING_CARD_FAMILY='v3';
export const CAR_CARD_FAMILIES=[...sharedFamilies,...listingOnlyFamilies];
export const CARD_LAYOUT_LABELS={'india-mobile':'India Mobile Card','india-mobile-v2':'India Mobile Card V2',list:'List cards','v2.5':'V2.5',v3:'V3'};
export const cardFamilyKey=scope=>scope==='contextual'?'cars24-contextual-card-family-v1':'cars24-clp-card-family-v2';
export function getCardFamily(scope='listing'){
 try{
  const listingVersion=scope==='listing'&&localStorage.getItem(listingVersionKey);
  if(listingOnlyFamilies.includes(listingVersion))return listingVersion;
  const value=localStorage.getItem(cardFamilyKey(scope));
  if(sharedFamilies.includes(value))return value;
 }catch{}
 return scope==='listing'?DEFAULT_LISTING_CARD_FAMILY:'india-mobile';
}
export function setCardFamily(scope,family){
 if(!(scope==='listing'?CAR_CARD_FAMILIES:sharedFamilies).includes(family))return false;
 try{
  if(listingOnlyFamilies.includes(family))localStorage.setItem(listingVersionKey,family);
  else{
   localStorage.setItem(cardFamilyKey(scope),family);
   if(scope==='listing')localStorage.removeItem(listingVersionKey);
  }
 }catch{}
 return true;
}
export const cardReviewScope=route=>route==='listings'?'listing':['car-detail','cdp-panel','home','l1','cargpt'].includes(route)?'contextual':'inventory';

export const BUY_PREFERENCE_CARD_FAMILY='buy-preferences';
const buyCardKey='cars24-buy-card-style';
export function getBuyCardFamily(){
 try{
  if(localStorage.getItem(buyCardKey)===BUY_PREFERENCE_CARD_FAMILY)return BUY_PREFERENCE_CARD_FAMILY;
 }catch{}
 return getCardFamily('listing');
}
export function setBuyCardFamily(family){
 if(family!==BUY_PREFERENCE_CARD_FAMILY&&!setCardFamily('listing',family))return false;
 try{
  if(family===BUY_PREFERENCE_CARD_FAMILY)localStorage.setItem(buyCardKey,family);
  else localStorage.removeItem(buyCardKey);
 }catch{}
 return true;
}
