import { catalog, byId, groups, requestSteps } from './catalog.js';
import { layers, nodeById, placementNotes, codeLocations } from './workshop/layout.js';
import { createMap } from './workshop/map.js';
import { readState, stateQuery, searchCatalog, escapeHtml as e } from './state.js';

let state = readState(location.search);
const $ = selector => document.querySelector(selector);
let map=null;
const badgeClass = item => item.availability === 'Built in' ? 'built-in' : item.availability === 'Your code' ? 'your-code' : '';
const isOptional = item => ['Add on','External'].includes(item.availability);
const badge = item => `<span class="badge ${badgeClass(item)}">${e(item.availability)}</span>`;
const statusBadge = item => item.status !== 'Current' ? `<span class="badge warning">${e(item.status)}</span>` : '';

$('#group-filter').insertAdjacentHTML('beforeend', groups.map(group=>`<option>${e(group)}</option>`).join(''));
$('#provider-filter').insertAdjacentHTML('beforeend', [...new Set(catalog.map(item=>item.provider))].sort().map(provider=>`<option>${e(provider)}</option>`).join(''));

function update(change, { replace=false, announce='' }={}) {
  state={...state,...change};
  // Keep an intentional Eloquent selection distinct from the initial map default.
  const explicitTerm='term' in change || new URLSearchParams(location.search).get('term')===state.term;
  const url=location.pathname+stateQuery(state,explicitTerm);
  if(url!==location.pathname+location.search) history[replace?'replaceState':'pushState'](null,'',url);
  render();
  if(announce) $('#announcement').textContent=announce;
}

const genericNeeds=['Available in Laravel. Use it when your application needs it.','Optional. Add it when you need this capability.','Installed as a dependency; normally managed for you.','Included in the inspected application skeleton; separate from framework code.'];
function docsLink(item, source, label='Docs') {
  return `<a class="docs-link" href="${e(source.url)}" target="_blank" rel="noreferrer" aria-label="${e(label)} for ${e(item.name)}">${e(label)} <span aria-hidden="true">↗</span></a>`;
}

function detailMarkup(item) {
  if(!item) return '';
  return `<div class="detail-title-row"><h2 tabindex="-1" id="map-detail-title">${e(item.name)}</h2><button type="button" class="close-detail" data-close-detail aria-label="Close ${e(item.name)} details">×</button></div>
    <p class="detail-kind">${e(item.kind)} / ${item.provider==='Laravel'?'<img src="/public/laravel.svg" class="provider-mark" alt="">':''}${e(item.provider)}</p>
    <p class="detail-summary">${e(item.summary)}</p>
    <div class="badges">${badge(item)}${statusBadge(item)}</div>
    ${codeLocations[item.id]?`<p class="code-location"><code>${e(codeLocations[item.id])}</code></p>`:''}
    ${item.use ? `<div class="detail-use"><h3>Use when</h3><p>${e(item.use)}</p></div>` : ''}
    ${genericNeeds.includes(item.necessity)?'':`<p class="necessity">${e(item.necessity)}</p>`}
    ${item.example ? `<pre class="code-example"><code>${e(item.example)}</code></pre>` : ''}
    ${item.related.length ? `<div class="relationships"><h3>Connections</h3>${item.related.map(({id,label})=>`<div class="relationship"><span>${e(label)}</span><button type="button" data-select="${e(id)}" data-from-detail>${e(byId.get(id)?.name || id)}</button></div>`).join('')}</div>` : ''}
    ${item.note ? `<p class="detail-note">${e(item.note)}</p>` : ''}
    ${placementNotes[item.id]?`<p class="placement-note">${e(placementNotes[item.id])}</p>`:''}
    ${!nodeById.has(item.id)?'<p class="placement-note">In the glossary; not drawn in this scene.</p>':''}
    <div class="detail-actions">${docsLink(item,item.sources[0])}<button type="button" class="share-button" data-share>Copy link</button></div>`;
}

function renderDiagram() {
  const showDiagram=Boolean(map);
  const selected=byId.get(state.term);
  const related=new Set(selected?.related.map(relation=>relation.id));
  const activeStep=state.mode==='request'?requestSteps[state.step].id:null;
  $('#layer-list').innerHTML=layers.map(layer=>`<div class="layer-row"><h3>${e(layer.name)}</h3><div class="layer-buttons">${layer.ids.map(id=>`<button type="button" id="list-${id}" data-select="${id}" class="${isOptional(byId.get(id))?'optional':''}" aria-pressed="${state.term===id}" ${activeStep===id?'aria-current="step"':''}>${e(byId.get(id).name)}</button>`).join('')}</div>`).join('');
  $('#map-canvas').hidden=!showDiagram;
  $('#map-canvas').classList.toggle('force-diagram',showDiagram);
  $('#layer-list').hidden=showDiagram;
  const routes=[['public-index-php','bootstrap-app-php','middleware'],['middleware','routes'],['routes','middleware'],['middleware','controllers'],['controllers','models','eloquent'],['eloquent','database'],['database','controllers','blade'],['blade','response','middleware']];
  map?.update({term:state.term,related,active:activeStep,route:state.mode==='request'?routes[state.step]:[]});
}

function renderWalkthrough() {
  const walkthrough=$('#walkthrough');
  walkthrough.hidden=state.mode!=='request';
  if(walkthrough.hidden) return;
  const step=requestSteps[state.step];
  walkthrough.innerHTML=`<div><h3>${e(step.title)}</h3><p>${e(step.text)}</p></div>
    <div class="step-controls"><span class="step-count" aria-label="Step ${state.step+1} of ${requestSteps.length}">${state.step+1} / ${requestSteps.length}</span><button type="button" id="previous-step" class="button" data-step="${state.step-1}" ${state.step===0?'disabled':''}>Back</button><button type="button" id="next-step" class="button" data-step="${state.step===requestSteps.length-1?0:state.step+1}">${state.step===requestSteps.length-1?'Replay':'Next'}</button></div>
    <div class="step-progress" aria-label="Request steps">${requestSteps.map((s,i)=>`<button type="button" data-step="${i}" aria-label="Step ${i+1}: ${e(s.title)}" ${i===state.step?'aria-current="step"':''}></button>`).join('')}</div>`;
}

function glossaryRow(item) {
  const links=item.sources.map(source=>docsLink(item,source,item.sources.length>1?source.label:'Docs'));
  const connections=item.related.map(({id,label})=>`${e(label)} ${e(byId.get(id).name)}`);
  return `<tr class="glossary-row" id="row-${e(item.id)}">
    <th scope="row">${e(item.name)}<span class="term-meta">${e(item.group)}</span></th>
    <td class="definition">
      <p>${e(item.summary)}</p>
      ${item.use?`<p>${e(item.use)}</p>`:''}
      ${genericNeeds.includes(item.necessity)?'':`<p>${e(item.necessity)}</p>`}
      ${item.note?`<p>${e(item.note)}</p>`:''}
      ${item.example?`<code>${e(item.example)}</code>`:''}
      ${connections.length?`<p class="term-meta">${connections.join(' • ')}</p>`:''}
    </td>
    <td>${e(item.provider)}<span class="term-meta">${e(item.kind)}</span></td>
    <td><div class="badges">${badge(item)}${statusBadge(item)}</div></td>
    <td class="sources">${links.join(' ')}</td>
  </tr>`;
}

let lastFilters;
function renderGlossary() {
  const filters=[state.q,state.group,state.availability,state.provider];
  if(lastFilters && filters.every((value,i)=>value===lastFilters[i])) return;
  lastFilters=filters;
  const matches=searchCatalog(state);
  $('#glossary-rows').innerHTML=matches.map(glossaryRow).join('');
  $('#empty-state').hidden=matches.length!==0;
  $('#glossary-rows').closest('table').hidden=matches.length===0;
  $('#group-filter').value=state.group;
  $('#availability-filter').value=state.availability;
  $('#provider-filter').value=state.provider;
}

function render() {
  const focusId=document.activeElement?.id;
  const item=byId.get(state.term);
  if($('#search').value!==state.q) $('#search').value=state.q;
  $('#request-toggle').setAttribute('aria-pressed',state.mode==='request');
  $('#map-details').innerHTML=detailMarkup(item);
  renderDiagram();
  renderWalkthrough();
  renderGlossary();
  const term=byId.get(new URLSearchParams(location.search).get('term'));
  document.title=term ? `${term.name} | Laravel Lexicon` : 'Laravel Lexicon';
  if(focusId) document.getElementById(focusId)?.focus({preventScroll:true});
}

function focusDetails() {
  const title=$('#map-detail-title');
  title?.focus({preventScroll:true});
  if(matchMedia('(max-width: 800px)').matches) title?.scrollIntoView({block:'center',behavior:'instant'});
}
function clearFilters(){update({q:'',group:'',availability:'',provider:''});$('#search').focus();}

document.addEventListener('click',async event=>{
  const target=event.target.closest('button');
  if(!target) return;
  if(target.hasAttribute('data-select')) {
    const term=target.dataset.select;
    if(!byId.has(term)) return;
    update({term},{announce:`Selected ${byId.get(term).name}. ${byId.get(term).summary}`});
    if(target.hasAttribute('data-from-detail')||matchMedia('(max-width: 800px)').matches) focusDetails();
  }
  if(target.id==='request-toggle') {
    const following=state.mode!=='request';
    update(following?{mode:'request',step:0,term:requestSteps[0].id}:{mode:'explore'});
  }
  if(target.hasAttribute('data-step')) {
    const step=Number(target.dataset.step);
    if(requestSteps[step]) update({step,term:requestSteps[step].id},{announce:requestSteps[step].text});
  }
  if(target.hasAttribute('data-close-detail')) {
    update({term:''});
    $('#search').focus();
  }
  if(target.hasAttribute('data-clear')) clearFilters();
  if(target.hasAttribute('data-share')) {
    try {await navigator.clipboard.writeText(location.href);target.textContent='Link copied';$('#announcement').textContent='Link copied to clipboard.';}
    catch {target.textContent='Copy address above';$('#announcement').textContent='Copy the page address from your address bar.';}
  }
});

$('#search').addEventListener('input',event=>update({q:event.target.value},{replace:true}));
for(const [id,key] of [['group-filter','group'],['availability-filter','availability'],['provider-filter','provider']]) $('#'+id).addEventListener('change',event=>update({[key]:event.target.value}));
document.addEventListener('keydown',event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();$('#search').focus();$('#search').select();}
  if(event.key==='Escape') {
    if(state.term){update({term:''});$('#search').focus();}
  }
});
window.addEventListener('popstate',()=>{state=readState(location.search);render();});
function mapUnavailable(){
  map?.dispose();map=null;
  $('#map-unavailable').hidden=false;renderDiagram();
}
map=createMap({viewport:$('#map-canvas'),host:$('#diagram'),layers,byId,
  onSelect(term){update({term},{announce:`Selected ${byId.get(term).name}. ${byId.get(term).summary}`});if(matchMedia('(max-width: 800px)').matches)focusDetails();},
  onUnavailable:mapUnavailable,
});
if(!map) $('#map-unavailable').hidden=false;
window.addEventListener('pagehide',event=>{if(!event.persisted)map?.dispose();});
render();
