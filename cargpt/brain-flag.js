export const GPT_BRAIN_DEFAULT = true;

export function gptBrainEnabled(location = globalThis.location) {
 return Boolean(location) && GPT_BRAIN_DEFAULT && new URLSearchParams(location.search).get('gptBrain') !== 'off';
}
