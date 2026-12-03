/** Public broker address only. A permanent Google key must never reach this module. */
export function normalizeGeminiApiBase(value=''){
 const text=String(value||'').trim();if(!text)return '';
 const url=new URL(text);
 const local=['localhost','127.0.0.1','[::1]'].includes(url.hostname);
 if((url.protocol!=='https:'&&!(local&&url.protocol==='http:'))||url.username||url.password||url.search||url.hash)throw Error('Use an HTTPS Gemini broker URL, or HTTP localhost.');
 return url.href.replace(/\/+$/,'');
}
const paths=new Set(['/api/cargpt/config','/api/cargpt/session','/api/search/transcribe']);
export function geminiApiUrl(path,scope=globalThis){
 if(!paths.has(path))throw Error('Unknown Gemini endpoint');
 return normalizeGeminiApiBase(scope.CARGPT_GEMINI_API_BASE)+path;
}
