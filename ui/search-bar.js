export const SERVICE_SEARCH_PLACEHOLDER='Search';
export const SEARCH_BAR_PLACEHOLDER='Search for cars or ask anything';
const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const markupAttributes=attrs=>Object.entries(attrs).map(([name,value])=>` ${name==='className'?'class':name}="${escape(value)}"`).join('');

export function searchBarContainerAttributes({className='',placement='sticky',surface}={}){
 return {
  className:`search-bar-container ${className}`.trim(),
  'data-ui-component':'SearchBarContainer',
  'data-search-placement':placement==='flow'?'flow':'sticky',
  ...(surface&&{'data-search-surface':surface}),
 };
}

export function searchBarWishlistAttributes(className='',action='saved'){
 return {
  className:`search-bar-wishlist ${className}`.trim(),
  'data-action':action,
  'aria-label':'Saved cars',
 };
}
export function searchBarAttributes(variant='compact',className=''){
 const size=variant==='expanded'?'expanded':'compact';
 return {className:['search-bar',`search-bar--${size}`,className].filter(Boolean).join(' '),'data-ui-component':'SearchBar','data-search-bar-variant':size};
}
/** Compact navigation adapter; editable inputs use the React SearchBar adapter. */
export function renderSearchBarEntry({className='',ariaLabel='Search cars or services',placeholder=SEARCH_BAR_PLACEHOLDER,action='search',value='',promptMarkup=''}={}){
 const attributes=searchBarAttributes('compact',className);
 const promptClass=className.split(/\s+/).includes('home-search')?' home-search-prompt':'';
 return `<button type="button"${markupAttributes({...attributes,'data-action':action,...(value&&{'data-value':value}),'aria-label':ariaLabel})}><i class="magnifying-glass-outline" aria-hidden="true"></i>${promptMarkup||`<span class="search-bar-placeholder${promptClass}" aria-hidden="true">${escape(placeholder)}</span>`}</button>`;
}

const wishlistIcon=(className='')=>`<i class="search-bar-wishlist-icon${className}" aria-hidden="true"></i>`;
const wishlistCounter='<span class="listing-wishlist-count" data-wishlist-counter hidden aria-hidden="true"></span>';

/** Slot markup comes from the host template. DOM data attributes are escaped. */
export function renderSearchBarWishlist({className='',action='saved',dataAttributes={},trailingMarkup=''}={}){
 const data=Object.fromEntries(Object.entries(dataAttributes).filter(([name])=>/^data-[a-z][a-z0-9-]*$/.test(name)&&name!=='data-action'));
 const tracksCount=Object.hasOwn(data,'data-listing-wishlist');
 const icons=tracksCount?wishlistIcon(' search-bar-wishlist-outline')+wishlistIcon(' listing-wishlist-filled'):wishlistIcon();
 return `<button type="button"${markupAttributes({...data,...searchBarWishlistAttributes(className,action)})}>${icons}${trailingMarkup||(tracksCount?wishlistCounter:'')}</button>`;
}

export function renderSearchBarContainer({className='',rowClassName='',placement='sticky',surface,entry,actionsClassName='',wishlist}={}){
 const saved=wishlist?renderSearchBarWishlist(wishlist):'';
 const actions=actionsClassName?`<div class="search-bar-actions ${escape(actionsClassName)}">${saved}</div>`:saved;
 return `<div${markupAttributes(searchBarContainerAttributes({className,placement,surface}))}><div class="${escape(`search-bar-row ${rowClassName}`.trim())}">${renderSearchBarEntry(entry)}${actions}</div></div>`;
}
