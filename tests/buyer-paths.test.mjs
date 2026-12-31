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
    for(const href of [p.url,p.offer?.url,p.service?.url,p.alternative?.url,p.alternative?.offer?.url].filter(Boolean)){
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

test('public examples match the price and scope of the next decision',()=>{
  const {spotbundle,protocolrank,creditlatch}=paths;
  assert.equal(spotbundle.url,'https://spotbundle.com/placement-plan/index.html?sample=1&case=cash-ceiling');
  assert.equal(spotbundle.offer.url,'https://spotbundle.com/#channel-map');
  assert.match(spotbundle.detail,/three dated publisher prices/i);
  assert.doesNotMatch(spotbundle.action,/fictional/i);
  assert.match(spotbundle.offer.label,/\$49/);
  assert.equal(protocolrank.url,'https://protocolrank.com/compare/whoop-vs-oura-for-recovery-tracking#weekly-cost');
  assert.match(protocolrank.offer.label,/\$19 protocol guide/);
  assert.equal(creditlatch.url,'https://creditlatch.vercel.app/app?demo=1');
});

test('service links go to public scope pages, separate from digital offers',()=>{
  const scopes={
    'ai-readiness-audit':['/consulting-scope.html','$2,500'],
    'brighter-postpartum':['/partners','partner'],
    buildownsell:['/buyer-research-desk.html#desk','$2,000/month'],
    everymcp:['/sponsor','from $500'],
    ogfixer:['/release-review','$99 launch review'],
    portcoaudit:['/pricing','$999'],
    potentialpools:['/#first-month-coverage','$149'],
    roofingreels:['/#pricing','$299/month'],
    roofrainmaker:['/websites','$1,995'],
    specsprint:['/start/','pilot'],
    winemakeros:['/cellar-sprint','$297'],
  };
  assert.deepEqual(Object.keys(paths).filter(k=>paths[k].service).sort(),Object.keys(scopes).sort());
  for(const [slug,[path,label]] of Object.entries(scopes)){
    const {url,service,offer}=paths[slug];
    assert.equal(service.url,new URL(path,url).href,slug);
    assert.notEqual(service.url,url,slug);
    assert.ok(service.label.includes(label),slug);
    assert.equal(offer,undefined,slug);
  }
  assert.equal(paths.roofrainmaker.url,'https://www.roofrainmaker.com/showcase');
  assert.match(paths.roofingreels.service.detail,/RoofRainmaker/);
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
