import {mastheadAccountInitial,mastheadLocation,renderMastheadAllL1} from './masthead.js';
const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/** The letter on the account button of someone who is signed in. */
export function accountInitial(profile={}){
 return mastheadAccountInitial(profile);
}
/** "Gurugram", or "Gurugram • Sector 18" for someone who gave more than a city. */
export function homeLocation(profile={}){
 return mastheadLocation(profile);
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
 return renderMastheadAllL1({profile,appearance:variant,authenticated,showNotifications,avatarFilled});
}
