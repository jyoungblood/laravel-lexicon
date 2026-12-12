import { catalog, byId, groups, requestSteps } from './catalog.js';
export const defaults = { view:'map', mode:'explore', term:'eloquent', q:'', group:'', availability:'', provider:'', step:0 };
const normalize = value => value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'');
export function searchCatalog(state) {
  const words = normalize(state.q.trim()).split(/\s+/).filter(Boolean);
  return catalog.filter(item => (!state.group || item.group === state.group)
    && (!state.availability || item.availability === state.availability)
    && (!state.provider || item.provider === state.provider))
    .map(item => {
      const name = normalize(item.name);
      const searchable = normalize([item.name,item.aliases,item.summary,item.use,item.group,item.provider].filter(Boolean).join(' '));
      return { item, match:words.every(word=>searchable.includes(word)), score: words.length ? (name === normalize(state.q) ? 100 : name.startsWith(normalize(state.q)) ? 50 : 0) + words.filter(word=>name.includes(word)).length * 10 : 0 };
    }).filter(result=>result.match).sort((a,b)=>b.score-a.score || a.item.name.localeCompare(b.item.name)).map(result=>result.item);
}
export function readState(search) {
  const params = new URLSearchParams(search);
  const state = { ...defaults };
  if (['map','glossary'].includes(params.get('view'))) state.view=params.get('view');
  if (params.get('mode')==='request') state.mode='request';
  if (byId.has(params.get('term'))) state.term=params.get('term');
  if (params.has('term') && params.get('term')==='') state.term='';
  state.q=(params.get('q')||'').slice(0,200);
  if (groups.includes(params.get('group'))) state.group=params.get('group');
  if (catalog.some(item=>item.availability===params.get('availability'))) state.availability=params.get('availability');
  if (catalog.some(item=>item.provider===params.get('provider'))) state.provider=params.get('provider');
  const step=Number(params.get('step'));
  if (Number.isInteger(step)&&step>=0&&step<requestSteps.length) state.step=step;
  if(state.mode==='request'&&!params.has('term')) state.term=requestSteps[state.step].id;
  return state;
}
export function stateQuery(state) {
  const params = new URLSearchParams();
  for (const key of Object.keys(defaults)) if (state[key] !== defaults[key]) params.set(key,state[key]);
  if(state.mode==='request') params.set('term',state.term);
  return params.toString() ? `?${params}` : '';
}
export function escapeHtml(value='') {
  return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
