const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const backIcon='<i class="masthead-icon masthead-icon-back" aria-hidden="true"></i>';

export function mastheadLocation(profile={}){
 const city=profile.city||'Gurugram';
 const locality=[profile.locality,profile.address].find(value=>typeof value==='string'&&value.trim());
 return locality?`${city} • ${locality}`:city;
}

export function mastheadAccountInitial(profile={}){
 const name=typeof profile.name==='string'?profile.name.trim().normalize('NFC'):'';
 return ([...name].find(character=>/\p{L}/u.test(character))||'Y').toLocaleUpperCase();
}

export function renderMastheadAllL1({
 profile={},authenticated=false,appearance='brand',avatarFilled=false,showAccountInitial=true,
 className='home-masthead',rowClassName='home-brand-row',
 logoClassName='home-brand-logo',locationClassName='home-location',accountClassName='home-header-icon',
 logoSrc='./assets/l1-header/brand-logo.png',locationIconMarkup,locationTrailingIconMarkup,accountIconMarkup,
 showNotifications=false,
}={}){
 const light=appearance==='light',theme=light?'light':'brand';
 const glyph=(name,cls='home-masthead-glyph')=>`<img class="${cls}" src="./assets/header-9156/${theme}-${name}.svg" alt="">`;
 const locationIcon=locationIconMarkup??glyph('icon');
 const locationTrailingIcon=locationTrailingIconMarkup??glyph('chevron-down-small-outline');
 const accountIcon=accountIconMarkup??glyph('people-circle-user-circle-avatar-profile-outline','home-header-avatar home-masthead-glyph');
 const initial=mastheadAccountInitial(profile),showInitial=avatarFilled||(authenticated&&showAccountInitial);
 return `<header class="${escape(className)}${light?' home-masthead--light':''}" data-masthead-version="all-l1"><div class="${escape(rowClassName)}"><span class="home-brand-mark"><img class="${escape(logoClassName)}" src="${escape(logoSrc)}" alt="Cars24" loading="eager" decoding="async"></span><div class="home-header-actions"><div class="home-location-row"><button class="${escape(locationClassName)}" type="button" data-action="city" aria-label="Choose city"><span class="home-location-pin">${locationIcon}</span><span class="home-location-name">${escape(mastheadLocation(profile))}</span><span class="home-location-glyph">${locationTrailingIcon}</span></button></div>${showNotifications?`<button type="button" class="home-header-icon" data-action="home-notifications" aria-label="Notifications">${glyph('bell-outline')}</button>`:''}<button type="button" class="${escape(accountClassName)}${showInitial?' account-authenticated':''}" data-action="account" data-account-auth="${authenticated?'logged-in':'logged-out'}" aria-label="Your preferences and account">${showInitial?`<span class="home-header-initial" aria-hidden="true">${escape(initial)}</span>`:accountIcon}</button></div></div></header>`;
}

export function renderMastheadL2({
 title='',subtitle='',leadingAction='back',leadingIcon=backIcon,leadingLabel='Back',
 titleAction='',titleAriaLabel='Choose page',titleTrailingIcon='',
 actions=[],trailingContent='',className='masthead-l2',leadingClassName='',showLeadingAction=true,
 sticky=true,appearance='light',state='rest',trackScroll=false,
}={}){
 const actionMarkup=actions.map((item,index)=>{
  const action=escape(item.action||'');
  const dataAttributes=Object.entries(item.dataAttributes||{})
   .filter(([key])=>/^[a-z][a-z0-9-]*$/i.test(key)&&!['action','value'].includes(key.toLowerCase()))
   .map(([key,value])=>` data-${key.replace(/[A-Z]/g,letter=>`-${letter.toLowerCase()}`)}="${escape(value)}"`).join('');
  const value=item.value===undefined?'':` data-value="${escape(item.value)}"`;
  const text=item.text==null?'':`<span class="masthead-l2-action-text">${escape(item.text)}</span>`;
  const content=item.content??`${item.icon??''}${text}${item.trailingIcon??''}`;
  const classes=['masthead-l2-action',item.text!=null&&'masthead-l2-action--pill',item.className].filter(Boolean).join(' ');
  const label=item.ariaLabel||item.label||item.text||`Action ${index+1}`;
  return `<button type="button" class="${escape(classes)}"${action?` data-action="${action}"`:''}${dataAttributes}${value}${item.ariaPressed===undefined?'':` aria-pressed="${!!item.ariaPressed}"`} aria-label="${escape(label)}">${content}</button>`;
 }).join('');
 const rootClasses=[...new Set(`${className} masthead-l2`.trim().split(/\s+/))].map(escape).join(' ');
 return `<header class="${rootClasses}${sticky?' is-sticky':' is-flow'}" data-masthead-version="l2" data-masthead-placement="${sticky?'sticky':'flow'}" data-masthead-appearance="${escape(appearance)}" data-masthead-state="${state==='scrolled'?'scrolled':'rest'}"${trackScroll?' data-masthead-track-scroll':''}><div class="masthead-l2-leading ${escape(leadingClassName)}">${showLeadingAction?`<button type="button" class="masthead-l2-back" data-action="${escape(leadingAction)}" aria-label="${escape(leadingLabel)}">${leadingIcon}</button>`:''}<div class="masthead-l2-copy">${titleAction?`<button type="button" class="masthead-l2-title-action" data-action="${escape(titleAction)}" aria-label="${escape(titleAriaLabel)}"><span class="masthead-l2-title-line"><span class="masthead-l2-heading" role="heading" aria-level="1">${escape(title)}</span>${titleTrailingIcon}</span>${subtitle?`<span class="masthead-l2-subtitle">${escape(subtitle)}</span>`:''}</button>`:`<h1>${escape(title)}</h1>${subtitle?`<p>${escape(subtitle)}</p>`:''}`}</div></div><div class="masthead-l2-actions">${trailingContent}${actionMarkup}</div></header>`;
}

export function mountMastheadL2Scroll(root,scrollElement=null){
 const header=root.querySelector('[data-masthead-track-scroll]');
 const scroll=scrollElement||header?.closest('#page-scroll')||root.querySelector('#page-scroll');
 if(!header||!scroll)return ()=>{};
 const update=()=>{
  const state=scroll.scrollTop>0?'scrolled':'rest';
  if(header.dataset.mastheadState!==state)header.dataset.mastheadState=state;
 };
 scroll.addEventListener('scroll',update,{passive:true});
 update();
 return ()=>scroll.removeEventListener('scroll',update);
}
