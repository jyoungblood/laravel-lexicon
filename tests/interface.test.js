import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { parseHTML } from 'linkedom';
import { catalog } from '../src/catalog.js';
import { nodes } from '../src/workshop/layout.js';

test('map, search, filters, request steps, history, and details work together',async()=>{
  const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
  const {window,document}=parseHTML(html);
  document.querySelector('#map-canvas').getBoundingClientRect=()=>({left:0,top:0,width:800,height:600});
  // LinkeDOM supplies DOM behavior, not a browser or layout engine.
  let active=document.body;
  Object.defineProperty(document,'activeElement',{get:()=>active});
  window.HTMLElement.prototype.focus=function(){active=this;};
  window.HTMLElement.prototype.scrollIntoView=function(){};
  window.HTMLInputElement.prototype.select=function(){};
  Object.defineProperty(window.HTMLSelectElement.prototype,'value',{
    get(){return this.querySelector('option[selected]')?.getAttribute('value') ?? this.querySelector('option[selected]')?.textContent ?? '';},
    set(value){for(const option of this.querySelectorAll('option')){if((option.getAttribute('value')??option.textContent)===value)option.setAttribute('selected','');else option.removeAttribute('selected');}},
  });
  const location=new URL('http://localhost:5173/');
  const history={pushState(_a,_b,path){location.href=new URL(path,location).href;},replaceState(_a,_b,path){location.href=new URL(path,location).href;}};
  Object.assign(globalThis,{document,window,location,history,matchMedia:()=>({matches:false})});
  await import('../src/app.js');
  const $=selector=>document.querySelector(selector);
  const click=selector=>{
    const element=$(selector);assert.ok(element,`Missing ${selector}`);
    element.dispatchEvent(new window.Event('click',{bubbles:true}));
  };
  assert.equal(document.querySelectorAll('#layer-list [data-select]').length,nodes.length);
  assert.equal(document.querySelectorAll('[data-mode]').length,0);
  assert.equal(document.querySelectorAll('[role="tooltip"]').length,0);
  assert.match($('#map-details').textContent,/Eloquent/);
  assert.equal(document.title,'Laravel Lexicon');
  assert.equal($('.wordmark').textContent,'Laravel Lexicon');
  assert.ok($('.site-header #request-toggle'));
  assert.equal($('.site-header a:not(.wordmark), .map-toolbar, .visualizer-switch, #glossary-details'),null);
  assert.equal($('#glossary-rows button'),null);
  for(const item of catalog) {
    const row=document.getElementById('row-'+item.id);
    assert.ok(row.textContent.includes(item.summary),item.name);
    assert.deepEqual([...row.querySelectorAll('a')].map(link=>link.getAttribute('href')),item.sources.map(s=>s.url));
  }
  for(const search of ['?q=test','?term=','?term=unknown','?mode=request&step=3','']) {
    location.search=search;
    window.dispatchEvent(new window.Event('popstate'));
    assert.equal(document.title,'Laravel Lexicon',search);
  }
  click('#list-eloquent');
  assert.equal(document.title,'Eloquent | Laravel Lexicon');
  $('#search').value='storage';
  $('#search').dispatchEvent(new window.Event('input',{bubbles:true}));
  assert.equal(location.searchParams.get('term'),'eloquent');
  click('#list-storage');
  assert.equal(document.title,'Storage | Laravel Lexicon');
  assert.match($('#map-details').textContent,/Read and write files/);
  assert.match(location.search,/term=storage/);
  assert.equal($('#list-storage').getAttribute('aria-pressed'),'true');
  assert.equal(document.querySelectorAll('#layer-list [data-select]').length,nodes.length);
  click('#map-details [data-select="media-library"]');
  assert.match($('#map-details').textContent,/Media Library/);
  $('#search').value='cron';
  $('#search').dispatchEvent(new window.Event('input',{bubbles:true}));
  assert.equal($('#search-results'),null);
  assert.equal($('#search').closest('#glossary-view'),$('#glossary-view'));
  assert.match($('#glossary-rows').textContent,/Scheduler/);
  click('#row-scheduler');
  assert.match($('#map-details').textContent,/Media Library/);
  assert.equal($('.view-switch'),null);
  assert.equal($('#map-view').hidden,false);
  assert.equal($('#glossary-view').hidden,false);
  assert.equal(document.querySelectorAll('.glossary-row').length,1);
  $('#search').value='';
  $('#search').dispatchEvent(new window.Event('input',{bubbles:true}));
  assert.ok(document.querySelectorAll('.glossary-row').length>=190);
  $('#group-filter').value='Official packages';
  $('#group-filter').dispatchEvent(new window.Event('change',{bubbles:true}));
  assert.equal(document.querySelectorAll('.glossary-row').length,24);
  assert.match($('#row-horizon').textContent,/Requires Redis-backed/);
  $('#search').value='zzzz-no-such-thing';
  $('#search').dispatchEvent(new window.Event('input',{bubbles:true}));
  assert.equal($('#empty-state').hidden,false);
  click('[data-clear]');
  click('#request-toggle');
  assert.equal($('#request-toggle').getAttribute('aria-pressed'),'true');
  assert.match($('#walkthrough').textContent,/A request comes in/);
  click('#next-step');
  assert.match($('#walkthrough').textContent,/Find the matching route/);
  assert.equal($('#list-routes').getAttribute('aria-pressed'),'true');
  click('#list-storage');
  assert.equal($('#request-toggle').getAttribute('aria-pressed'),'true');
  assert.equal($('#list-routes').getAttribute('aria-current'),'step');
  assert.equal($('#list-storage').getAttribute('aria-pressed'),'true');
  click('#request-toggle');
  assert.equal($('#walkthrough').hidden,true);
  assert.equal(document.querySelectorAll('#layer-list [data-select]').length,nodes.length);
  click('#map-details [data-close-detail]');
  assert.equal($('#map-details').textContent,'');
  assert.equal(document.title,'Laravel Lexicon');
  location.search='?view=glossary&term=horizon&q=Horizon';
  window.dispatchEvent(new window.Event('popstate'));
  assert.equal($('#glossary-view').hidden,false);
  assert.equal($('#map-view').hidden,false);
  assert.equal(document.title,'Horizon | Laravel Lexicon');
  assert.match($('#map-details').textContent,/Horizon/);
  assert.equal($('#search').value,'Horizon');
  assert.equal($('#map-canvas').hidden,true,'WebGL-unavailable devices use the accessible layer list');
  assert.equal($('#layer-list').hidden,false);
  assert.equal($('#map-unavailable').hidden,false);
  assert.equal($('#diagram-toggle'),null);
  assert.equal($('#explode-toggle'),null);
  assert.equal($('#labels-toggle'),null);
  assert.ok([...document.querySelectorAll('button')].every(button=>button.getAttribute('type')==='button'));
});
