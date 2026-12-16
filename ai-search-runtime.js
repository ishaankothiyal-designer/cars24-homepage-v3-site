import { loadDemoInventory } from './demo-inventory.bundle.js';
import { openFilters } from './search-model.js';

let enginePromise, telemetry, modelCapability;
export function aiSearchEnabled() {
  return typeof location !== 'undefined' && new URLSearchParams(location.search).get('aiSearch') !== 'off';
}

export function loadSearchEngine() {
  if (!aiSearchEnabled()) return Promise.resolve(null);
  enginePromise ??= loadDemoInventory().then(() => import('./ai-search.bundle.js')).then(engine=>{
    telemetry=engine.createSearchTelemetry({storage:optionalStorage()});
    window.__aiSearchLog=()=>telemetry.export();
    return engine;
  }).catch(error => {
    enginePromise = null;
    throw error;
  });
  return enginePromise;
}

async function requestModel(_prompt,{query,city}) {
  if (!['localhost','127.0.0.1'].includes(location.hostname)) return null;
  modelCapability ??= fetch('./api/search/interpret',{credentials:'same-origin',signal:AbortSignal.timeout(1000)})
    .then(response=>response.ok ? response.json() : null).then(status=>status?.configured===true)
    .catch(()=>false);
  if (!await modelCapability) return null;
  const response = await fetch('./api/search/interpret',{
    method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({query,city}),signal:AbortSignal.timeout(4000),
  });
  return response.ok ? response.json() : null;
}
function optionalStorage() { try { return globalThis.localStorage; } catch { return undefined; } }

export function logSearchAction(id,action,value) {
  if(aiSearchEnabled())telemetry?.action(id,action,value);
}
export async function runSearchEngine(input) {
  if (!aiSearchEnabled()) return null;
  const {onRefined,telemetryId,telemetryQuery,...query}=input;
  const start=performance.now();
  const record=(result,phase)=>telemetry?.search(telemetryId,telemetryQuery||query.query,result,performance.now()-start,phase);
  const useModel=Boolean(onRefined)&&!query.selectedModel&&!query.removedChips?.length&&new URLSearchParams(location.search).get('aiModel')!=='off';
  let timer, cancelled=false;
  try {
    return await Promise.race([
      loadSearchEngine().then(engine=>{
        if(cancelled||!engine)return null;
        clearTimeout(timer);
        if(!useModel)return engine.aiSearch({mode:'rules',...query}).then(result=>{
          record(result,query.removedChips?.length?'chips':'rules');
          return result;
        });
        return new Promise(resolve=>{
          let initial;
          const onDraft=draft=>{initial=draft;record(draft,'rules');resolve(draft);};
          engine.aiSearch({...query,mode:'model',callModel:requestModel,modelStorage:optionalStorage(),onDraft})
            .then(result=>{
              if(!initial){record(result,result.timings.modelApplied?'model':'rules');resolve(result);}
              else if(!cancelled&&result.timings.modelApplied)setTimeout(()=>{
                if(onRefined(result)!==false)record(result,'model');
              },0);
            }).catch(()=>resolve(null));
        });
      }),
      new Promise(resolve => { timer = setTimeout(() => {cancelled=true;resolve(null);}, 1500); }),
    ]);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function legacySearchFilters(filters, city) {
  const result = {
    ...openFilters(city),
    min: filters.min ?? 0, max: filters.max ?? Number.MAX_SAFE_INTEGER,
    city: filters.city === 'any' || filters.city === 'NCR' ? city : filters.city ?? city,
  };
  for (const [key, values] of Object.entries(filters.include)) {
    if (values.length) result[key] = values.length === 1 ? values[0] : values;
  }
  if (filters.seatsMin !== null) result.seats = filters.seatsMin;
  if (filters.kmMax !== null) result.maxKm = filters.kmMax;
  if (filters.yearMin !== null && filters.yearMin === filters.yearMax) result.year = filters.yearMin;
  if (filters.ownersMax === 1) result.ownerCount = 1;
  return result;
}

// Accept the typed filters already held by the listing and CarGPT bridges.
export function engineSearchBase(filters) {
  const values = value => (Array.isArray(value) ? value : [value]).filter(item => item && item !== 'Any');
  const fields = ['body', 'fuel', 'transmission', 'make', 'model'];
  return {
    min: filters.min > 0 ? filters.min : null, max: filters.max < 60 ? filters.max : null,
    emiMax: null, seatsMin: Number(filters.seats) || null, kmMax: filters.maxKm ?? null,
    yearMin: filters.year ?? null, yearMax: filters.year ?? null, ownersMax: filters.ownerCount ?? null,
    include: Object.fromEntries(fields.map(field => [field, values(filters[field])])),
    exclude: Object.fromEntries(fields.map(field => [field, []])),
    features: (filters.requiredFeatures||[]).map(feature => ({reverseCamera:'rearcam',parkingSensors:'rearcam',cruiseControl:'cruise'})[feature]||feature),
    unstockedMakes: [], colours: [], excludedColours: [], needs: [], city: filters.city === 'Any' ? 'any' : filters.city, sort: filters.cheapest ? 'price' : 'relevance',
    intent: 'search', assumptions: [], notes: [], confidence: 0, unknown: [],
  };
}
