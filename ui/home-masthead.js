const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/** The letter on the account button of someone who is signed in. */
export function accountInitial(profile={}){
 const name=typeof profile.name==='string'?profile.name.trim().normalize('NFC'):'';
 return ([...name].find(character=>/\p{L}/u.test(character))||'Y').toLocaleUpperCase();
}
/** "Gurugram", or "Gurugram • Sector 18" for someone who gave more than a city. */
export function homeLocation(profile={}){
 const city=profile.city||'Gurugram';
 const locality=[profile.locality,profile.address].find(value=>typeof value==='string'&&value.trim());
 return locality?city+' • '+locality:city;
}

export function renderAccountButton({profile={},authenticated=false,className='home-header-icon',glyph='',filled=false}={}){
 const initial=accountInitial(profile);
 const showInitial=authenticated||filled;
 return `<button type="button" class="${escape(className)}${authenticated||filled?' account-authenticated':''}" data-action="account" data-account-auth="${authenticated?'logged-in':'logged-out'}" aria-label="Your preferences and account">${showInitial?`<span class="home-header-initial" aria-hidden="true">${escape(initial)}</span>`:glyph}</button>`;
}

/** Shared Home masthead; native status chrome remains the responsibility of the screen shell.
 * The notification action is hidden by default on every shell (no shell currently needs it);
 * avatarFilled lets a shell match its own Header/L1 Figma variant (the "new" shell's instance
 * (375:21260) uses a filled Image-style avatar, not the generic outline icon other shells show). */
export function renderHomeMasthead({profile={},variant='brand',authenticated=false,showNotifications=false,avatarFilled=false}={}){
 const location=homeLocation(profile);
 const light=variant==='light',theme=light?'light':'brand';
 const sourceGlyph=(name,cls='home-masthead-glyph')=>`<img class="${cls}" src="./assets/header-9156/${theme}-${name}.svg" alt="">`;
 return `<header class="home-masthead${variant==='light'?' home-masthead--light':''}"><div class="home-brand-row"><span class="home-brand-mark"><img class="home-brand-logo" src="./assets/l1-header/brand-logo.png" alt="Cars24" loading="eager" decoding="async"></span><div class="home-header-actions"><div class="home-location-row"><button class="home-location" type="button" data-action="city" aria-label="Choose city"><span class="home-location-pin">${sourceGlyph('icon')}</span><span class="home-location-name">${escape(location)}</span><span class="home-location-glyph">${sourceGlyph('chevron-down-small-outline')}</span></button></div>${showNotifications?`<button type="button" class="home-header-icon" data-action="home-notifications" aria-label="Notifications">${sourceGlyph('bell-outline')}</button>`:''}${renderAccountButton({profile,authenticated,filled:avatarFilled,glyph:sourceGlyph('people-circle-user-circle-avatar-profile-outline','home-header-avatar home-masthead-glyph')})}</div></div></header>`;
}
