import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = name => JSON.parse(readFileSync('data/'+name+'.json','utf8'));
const paths=read('buyer-paths');
test('one specific first task for each public venture',()=>{
  assert.deepEqual(Object.keys(paths).sort(),read('portfolio').entries.map(x=>x.slug).sort());
  assert.equal(new Set(Object.values(paths).map(p=>p.question)).size,Object.keys(paths).length);
  for(const p of Object.values(paths)){
    assert.ok(p.question.endsWith('?') && p.detail.length>40 && p.action);
    for(const href of [p.url,p.offer?.url].filter(Boolean)){
      const u = new URL(href);
      assert.equal(u.protocol,'https:');
      assert.ok(!u.username && !u.password && !/checkout|\/api\/|stripe\.com/.test(href));
    }
  }
});
test('only link listed offers on the same product, without starting checkout',()=>{
  assert.deepEqual(Object.keys(paths).filter(k=>paths[k].offer).sort(),
    ['alivelongevity','peakedlabs','protocolrank','shreddify','spotbundle']);
  for(const {url,offer} of Object.values(paths).filter(p=>p.offer)){
    assert.equal(new URL(url).hostname,new URL(offer.url).hostname);
    assert.match(offer.label,/^View the \$[0-9]+ /);
    assert.notEqual(offer.url,url);
  }
});
