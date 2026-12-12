import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog, byId, layers, toolGroups, requestSteps } from '../src/catalog.js';
import { defaults, searchCatalog, readState, stateQuery, escapeHtml } from '../src/state.js';

test('all glossary entries and graph links have valid identities and sources',()=>{
  assert.ok(catalog.length>=190);
  assert.equal(byId.size,catalog.length,'IDs must be unique');
  for(const item of catalog){
    assert.ok(item.id&&item.name&&item.summary&&item.availability,item.name);
    for(const source of item.sources) assert.equal(new URL(source.url).protocol,'https:');
    for(const relation of item.related) assert.ok(byId.has(relation.id),`${item.name} links to missing ${relation.id}`);
  }
  for(const {ids} of [...layers,...toolGroups]) for(const id of ids) assert.ok(byId.has(id),`Missing map entry ${id}`);
  for(const step of requestSteps) assert.ok(byId.has(step.id));
});
test('every official sidebar package is included',()=>{
  assert.equal(catalog.filter(item=>item.group==='Official packages').length,24);
});
test('search finds beginner task language and aliases',()=>{
  for(const [q,id] of [['ORM','eloquent'],['upload photos','storage'],['upload photos','media-library'],['cron','scheduler'],['Docker','sail'],['login','fortify']]) {
    assert.ok(searchCatalog({...defaults,q}).some(item=>item.id===id),`${q} should find ${id}`);
  }
  assert.equal(searchCatalog({...defaults,q:'Horizon'})[0].id,'horizon');
});
test('filters combine and empty searches recover',()=>{
  const matches=searchCatalog({...defaults,group:'Official packages',availability:'Add on'});
  assert.ok(matches.length>10);
  assert.ok(matches.every(item=>item.group==='Official packages'&&item.availability==='Add on'));
  assert.deepEqual(searchCatalog({...defaults,q:'not-a-real-concept-123'}),[]);
  assert.equal(searchCatalog(defaults).length,catalog.length);
});
test('URLs preserve filters and selection and reject invalid values',()=>{
  const state={...defaults,view:'glossary',q:'upload photos',term:'storage',group:'Capabilities',availability:'Built in',provider:'Laravel'};
  assert.deepEqual(readState(stateQuery(state)),state);
  assert.deepEqual(readState('?view=bad&mode=bad&term=missing&step=-1&group=bad&availability=wrong'),defaults);
  const request=readState('?mode=request&step=5');
  assert.equal(request.term,'database');
});
test('presentation escapes arbitrary query or catalog text',()=>{
  assert.equal(escapeHtml('<script>"&'), '&lt;script&gt;&quot;&amp;');
});
test('request walkthrough URLs preserve independent inspection and old map links remain valid',()=>{
  for(const term of ['eloquent','storage','']) {
    const state={...defaults,mode:'request',step:5,term};
    assert.deepEqual(readState(stateQuery(state)),state);
  }
  assert.equal(readState('?mode=start&term=facades').mode,'explore');
  assert.equal(readState('?mode=start&term=facades').term,'facades');
});
