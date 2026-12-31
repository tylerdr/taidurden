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

test('a second PeakedLabs task keeps the clinic kit separate from the peptide workbook',()=>{
  assert.deepEqual(Object.keys(paths).filter(k=>paths[k].alternative),['peakedlabs']);
  const guide=paths.peakedlabs;
  const kit=guide.alternative;
  assert.equal(guide.url,'https://peakedlabs.com/guides/peptide-therapy#free-sample');
  assert.equal(guide.offer.url,'https://peakedlabs.com/guides/peptide-therapy#guide-offer');
  assert.equal(kit.url,'https://peakedlabs.com/guides/trt-clinic-decision-kit#renewal-example');
  assert.equal(kit.offer.url,'https://peakedlabs.com/guides/trt-clinic-decision-kit');
  assert.match(kit.offer.label,/\$29 decision kit/);
});

test('service scope is distinct from the five products with digital offers',()=>{
  assert.deepEqual(Object.keys(paths).filter(k=>paths[k].service),['ogfixer']);
  assert.equal(paths.ogfixer.service.url,'https://ogfixer.com/release-review');
  assert.match(paths.ogfixer.service.label,/\$99 launch review/);
  assert.equal(paths.ogfixer.offer,undefined);
});

test('the product question is an unsent, product-specific draft using only the public name',async()=>{
  const {productQuestion}=await import('../lib/product-question.ts');
  const subjects=new Set();
  for(const {name} of read('portfolio').entries){
    const dest=new URL(productQuestion(name));
    assert.equal(dest.protocol,'mailto:');
    assert.equal(dest.pathname,'tai@sprinterconsulting.com');
    assert.deepEqual([...dest.searchParams.keys()],['subject','body']);
    const subject=dest.searchParams.get('subject');
    assert.equal(subject,name+' product question');
    assert.ok(dest.searchParams.get('body').includes(name));
    subjects.add(subject);
  }
  assert.equal(subjects.size,Object.keys(paths).length);
});
