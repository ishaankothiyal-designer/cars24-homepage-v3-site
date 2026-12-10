/** Dashboard-only presentation preferences. Vehicle data and journey state stay with callers. */
export const CAR_CARD_FAMILIES=['india-mobile','india-mobile-v2','list'];
export const CARD_LAYOUT_LABELS={'india-mobile':'India Mobile Card','india-mobile-v2':'India Mobile Card V2',list:'List cards'};
export const cardFamilyKey=scope=>scope==='contextual'?'cars24-contextual-card-family-v1':'cars24-clp-card-family-v2';
export function getCardFamily(scope='listing'){
 try{const value=localStorage.getItem(cardFamilyKey(scope));if(CAR_CARD_FAMILIES.includes(value))return value;}catch{}
 return 'india-mobile';
}
export function setCardFamily(scope,family){if(!CAR_CARD_FAMILIES.includes(family))return false;try{localStorage.setItem(cardFamilyKey(scope),family);}catch{}return true;}
export const cardReviewScope=route=>['car-detail','cdp-panel','home','l1','cargpt'].includes(route)?'contextual':'listing';
