export const SERVICE_SEARCH_PLACEHOLDER='Search';
export const SEARCH_BAR_PLACEHOLDER='Search for cars or ask anything';
const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export function searchBarAttributes(variant='compact',className=''){
 const size=variant==='expanded'?'expanded':'compact';
 return {className:['search-bar',`search-bar--${size}`,className].filter(Boolean).join(' '),'data-ui-component':'SearchBar','data-search-bar-variant':size};
}
/** Compact navigation adapter; editable inputs use the React SearchBar adapter. */
export function renderSearchBarEntry({className='',ariaLabel='Search cars or services',placeholder=SEARCH_BAR_PLACEHOLDER,action='search',value=''}={}){
 const attributes=searchBarAttributes('compact',className);
 return `<button type="button" class="${escape(attributes.className)}" data-ui-component="SearchBar" data-search-bar-variant="compact" data-action="${escape(action)}"${value?` data-value="${escape(value)}"`:''} aria-label="${escape(ariaLabel)}"><i class="magnifying-glass-outline" aria-hidden="true"></i><span class="search-bar-placeholder${className.split(/\s+/).includes('home-search')?' home-search-prompt':''}" aria-hidden="true">${escape(placeholder)}</span></button>`;
}
