import { catalog, byId, groups, layers, toolGroups, requestSteps } from './catalog.js';
import { createMap } from './map.js';
import { readState, stateQuery, searchCatalog, escapeHtml as e } from './state.js';

let state = readState(location.search);
let showDiagram = !matchMedia('(max-width: 800px)').matches;
let searchOpen = false;
const $ = selector => document.querySelector(selector);
let map=null;
const badgeClass = item => item.availability === 'Built in' ? 'built-in' : item.availability === 'Your code' ? 'your-code' : '';
const isOptional = item => ['Add on','External'].includes(item.availability);
const badge = item => `<span class="badge ${badgeClass(item)}">${e(item.availability)}</span>`;
const statusBadge = item => item.status !== 'Current' ? `<span class="badge warning">${e(item.status)}</span>` : '';

$('#catalog-count').textContent = catalog.length;
$('#group-filter').insertAdjacentHTML('beforeend', groups.map(group=>`<option>${e(group)}</option>`).join(''));
$('#provider-filter').insertAdjacentHTML('beforeend', [...new Set(catalog.map(item=>item.provider))].sort().map(provider=>`<option>${e(provider)}</option>`).join(''));

function update(change, { replace=false, announce='' }={}) {
  state={...state,...change};
  const url=location.pathname+stateQuery(state);
  if(url!==location.pathname+location.search) history[replace?'replaceState':'pushState'](null,'',url);
  render();
  if(announce) $('#announcement').textContent=announce;
}

function detailMarkup(item, prefix) {
  if(!item) return '<p class="detail-empty">Select a block.</p>';
  const genericNeeds=['Available in Laravel. Use it when your application needs it.','Optional. Add it when you need this capability.','Installed as a dependency; normally managed for you.','Included in the inspected application skeleton; separate from framework code.'];
  return `<div class="detail-title-row"><h2 tabindex="-1" id="${prefix}-title">${e(item.name)}</h2><button type="button" class="close-detail" data-close-detail aria-label="Close ${e(item.name)} details">×</button></div>
    <p class="detail-kind">${e(item.kind)} / ${item.provider==='Laravel'?'<img src="/public/laravel.svg" class="provider-mark" alt="">':''}${e(item.provider)}</p>
    <p class="detail-summary">${e(item.summary)}</p>
    <div class="badges">${badge(item)}${statusBadge(item)}</div>
    ${item.use ? `<div class="detail-use"><h3>Use when</h3><p>${e(item.use)}</p></div>` : ''}
    ${genericNeeds.includes(item.necessity)?'':`<p class="necessity">${e(item.necessity)}</p>`}
    ${item.example ? `<pre class="code-example"><code>${e(item.example)}</code></pre>` : ''}
    ${item.related.length ? `<div class="relationships"><h3>Connections</h3>${item.related.map(({id,label})=>`<div class="relationship"><span>${e(label)}</span><button type="button" data-select="${e(id)}" data-from-detail>${e(byId.get(id)?.name || id)}</button></div>`).join('')}</div>` : ''}
    ${item.note ? `<p class="detail-note">${e(item.note)}</p>` : ''}
    <div class="detail-actions"><a class="docs-link" href="${e(item.sources[0].url)}" target="_blank" rel="noreferrer">Docs <span aria-hidden="true">↗</span></a><button type="button" class="share-button" data-share>Copy link</button></div>`;
}

function renderDiagram() {
  const selected=byId.get(state.term);
  const related=new Set(selected?.related.map(relation=>relation.id));
  const activeStep=state.mode==='request'?requestSteps[state.step].id:null;
  $('#layer-list').innerHTML=layers.map(layer=>`<div class="layer-row"><h3>${e(layer.name)}</h3><div class="layer-buttons">${layer.ids.map(id=>`<button type="button" id="list-${id}" data-select="${id}" class="${isOptional(byId.get(id))?'optional':''}" aria-pressed="${state.term===id}" ${activeStep===id?'aria-current="step"':''}>${e(byId.get(id).name)}</button>`).join('')}</div>`).join('');
  $('#map-canvas').hidden=!showDiagram;
  $('#map-canvas').classList.toggle('force-diagram',showDiagram);
  $('#layer-list').hidden=showDiagram;
  $('#diagram-toggle').textContent=showDiagram?'List view':'3D map';
  $('#diagram-toggle').setAttribute('aria-pressed',showDiagram);
  $('#diagram-toggle').hidden=!map;
  map?.update({term:state.term,related,active:activeStep});
}

function renderWalkthrough() {
  const walkthrough=$('#walkthrough');
  walkthrough.hidden=state.mode!=='request';
  if(walkthrough.hidden) return;
  const step=requestSteps[state.step];
  walkthrough.innerHTML=`<div><p class="eyebrow">A page of posts · ${state.step+1} / ${requestSteps.length}</p><h3>${e(step.title)}</h3><p>${e(step.text)}</p></div>
    <div class="step-controls"><button type="button" id="previous-step" class="button" data-step="${state.step-1}" ${state.step===0?'disabled':''}>Back</button><button type="button" id="next-step" class="button" data-step="${state.step===requestSteps.length-1?0:state.step+1}">${state.step===requestSteps.length-1?'Replay':'Next'}</button></div>
    <div class="step-progress" aria-label="Request steps">${requestSteps.map((s,i)=>`<button type="button" data-step="${i}" aria-label="Step ${i+1}: ${e(s.title)}" ${i===state.step?'aria-current="step"':''}></button>`).join('')}</div>`;
}

function renderSearch() {
  const results=$('#search-results');
  results.hidden=!(searchOpen&&state.q.trim()&&state.view==='map');
  $('#search').setAttribute('aria-expanded',!results.hidden);
  if(results.hidden) return;
  const matches=searchCatalog({...state,group:'',availability:'',provider:''});
  results.innerHTML=matches.length ? matches.slice(0,7).map(item=>`<button type="button" class="search-result" data-select="${e(item.id)}" data-search-result><span>${e(item.name)}</span><small>${e(item.group)}</small></button>`).join('')+`<button type="button" class="search-result-footer" data-all-results>See all ${matches.length} results in the glossary</button>` : `<p class="search-empty">No match. Try “login”, “Docker”, or “ORM”.</p>`;
}

function renderGlossary() {
  const matches=searchCatalog(state);
  $('#result-count').textContent=`${matches.length} results`;
  $('#glossary-rows').innerHTML=matches.map(item=>`<tr class="glossary-row ${state.term===item.id?'selected':''}"><td><button type="button" class="term-button" id="row-${e(item.id)}" data-select="${e(item.id)}" aria-expanded="${state.term===item.id}" aria-controls="glossary-details">${e(item.name)}</button><span class="term-group">${e(item.group)}</span></td><td><p class="result-summary">${e(item.summary)}</p>${statusBadge(item)}</td><td>${badge(item)}</td></tr>`).join('');
  $('#empty-state').hidden=matches.length!==0;
  $('#glossary-rows').closest('table').hidden=matches.length===0;
  $('#group-filter').value=state.group;
  $('#availability-filter').value=state.availability;
  $('#provider-filter').value=state.provider;
}

function render() {
  const focusId=document.activeElement?.id;
  const item=byId.get(state.term);
  $('#map-view').hidden=state.view!=='map';
  $('#glossary-view').hidden=state.view!=='glossary';
  if($('#search').value!==state.q) $('#search').value=state.q;
  document.querySelectorAll('[data-view]').forEach(button=>{
    if(button.closest('.view-switch')) button.setAttribute('aria-pressed',button.dataset.view===state.view);
    else if(button.closest('nav')) {
      if(button.dataset.view===state.view) button.setAttribute('aria-current','page'); else button.removeAttribute('aria-current');
    }
  });
  $('#request-toggle').setAttribute('aria-pressed',state.mode==='request');
  $('#map-details').innerHTML=detailMarkup(item,'map-detail');
  $('#glossary-details').innerHTML=detailMarkup(item,'glossary-detail');
  renderDiagram();
  renderWalkthrough();
  renderGlossary();
  renderSearch();
  $('#tool-groups').innerHTML=toolGroups.map(group=>`<div class="tool-group"><h3>${e(group.name)}</h3><ul role="list">${group.ids.map(id=>`<li><button type="button" id="tool-${id}" data-select="${id}" aria-pressed="${state.term===id}">${e(byId.get(id).name)}</button></li>`).join('')}</ul></div>`).join('');
  document.title=`${item ? item.name+' · ' : ''}Anatomy of Laravel`;
  if(focusId) document.getElementById(focusId)?.focus({preventScroll:true});
}

function focusDetails() {
  const title=$(`#${state.view==='map'?'map':'glossary'}-detail-title`);
  title?.focus({preventScroll:true});
  if(matchMedia('(max-width: 800px)').matches) title?.scrollIntoView({block:'center',behavior:'instant'});
}
function clearFilters(){searchOpen=false;update({q:'',group:'',availability:'',provider:''});$('#search').focus();}

document.addEventListener('click',async event=>{
  const target=event.target.closest('button');
  if(!target) return;
  if(target.hasAttribute('data-select')) {
    const term=target.dataset.select;
    if(!byId.has(term)) return;
    searchOpen=false;
    update({term},{announce:`Selected ${byId.get(term).name}. ${byId.get(term).summary}`});
    if(target.hasAttribute('data-from-detail')||target.hasAttribute('data-search-result')||matchMedia('(max-width: 800px)').matches) focusDetails();
  }
  if(target.hasAttribute('data-view')) {searchOpen=false;update({view:target.dataset.view});}
  if(target.id==='request-toggle') {
    const following=state.mode!=='request';
    update(following?{mode:'request',step:0,term:requestSteps[0].id}:{mode:'explore'});
  }
  if(target.hasAttribute('data-step')) {
    const step=Number(target.dataset.step);
    if(requestSteps[step]) update({step,term:requestSteps[step].id},{announce:requestSteps[step].text});
  }
  if(target.hasAttribute('data-all-results')) {searchOpen=false;update({view:'glossary',group:'',availability:'',provider:''});}
  if(target.hasAttribute('data-close-detail')) {
    update({term:''});
    $('#search').focus();
  }
  if(target.hasAttribute('data-clear')||target.id==='clear-filters') clearFilters();
  if(target.id==='diagram-toggle'){showDiagram=!showDiagram;renderDiagram();}
  if(target.hasAttribute('data-share')) {
    try {await navigator.clipboard.writeText(location.href);target.textContent='Link copied';$('#announcement').textContent='Link copied to clipboard.';}
    catch {target.textContent='Copy address above';$('#announcement').textContent='Copy the page address from your address bar.';}
  }
});

$('#search').addEventListener('input',event=>{searchOpen=true;update({q:event.target.value},{replace:true});});
$('#search').addEventListener('focus',()=>{searchOpen=true;renderSearch();});
$('#search').addEventListener('keydown',event=>{
  if(event.key==='ArrowDown'&&!$('#search-results').hidden){event.preventDefault();$('#search-results button')?.focus();}
  if(event.key==='Enter'&&state.q.trim()){event.preventDefault();searchOpen=false;update({view:'glossary',group:'',availability:'',provider:''});}
});
$('#search-results').addEventListener('keydown',event=>{
  if(!['ArrowDown','ArrowUp'].includes(event.key)) return;
  const buttons=[...$('#search-results').querySelectorAll('button')];
  const index=buttons.indexOf(document.activeElement);
  event.preventDefault();
  if(event.key==='ArrowUp'&&index===0) $('#search').focus();
  else buttons[(index+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length]?.focus();
});
for(const [id,key] of [['group-filter','group'],['availability-filter','availability'],['provider-filter','provider']]) $('#'+id).addEventListener('change',event=>update({[key]:event.target.value}));
document.addEventListener('pointerdown',event=>{if(!event.target.closest('.search-area')){searchOpen=false;renderSearch();}});
document.addEventListener('keydown',event=>{
  if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();$('#search').focus();$('#search').select();}
  if(event.key==='Escape') {
    if(!$('#search-results').hidden){searchOpen=false;renderSearch();$('#search').focus();return;}
    if(state.term){update({term:''});$('#search').focus();}
  }
});
window.addEventListener('popstate',()=>{state=readState(location.search);searchOpen=false;render();});
function mapUnavailable(){
  map?.dispose();map=null;showDiagram=false;
  $('#map-unavailable').hidden=false;renderDiagram();
}
map=createMap({viewport:$('#map-canvas'),host:$('#diagram'),layers,byId,
  onSelect(term){update({term},{announce:`Selected ${byId.get(term).name}. ${byId.get(term).summary}`});if(matchMedia('(max-width: 800px)').matches)focusDetails();},
  onUnavailable:mapUnavailable,
});
if(!map){showDiagram=false;$('#map-unavailable').hidden=false;}
window.addEventListener('pagehide',event=>{if(!event.persisted)map?.dispose();});
render();
