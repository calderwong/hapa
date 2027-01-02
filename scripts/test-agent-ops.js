const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {packet}=require('../electron/agent-onboarding');
const {census,save}=require('../bin/prototype-census');
const listed=JSON.parse(fs.readFileSync(path.join(__dirname,'..','docs/agent-ops-index.json'),'utf8')).documents.length;
test('all purpose envelopes respect full UTF8 budget and retain mandatory kernel',()=>{
  for(const purpose of ['research','implementation','review','handoff']) {
    for(const maxBytes of [64000,96000,128000]) {
      const p=packet({purpose,query:'service 🪴 memory',maxBytes});
      assert.equal(Buffer.byteLength(JSON.stringify(p)),p.actual_bytes);
      assert.ok(p.actual_bytes<=maxBytes);
      assert.ok(p.documents.some(d=>d.slug==='hapa-agent-start-v1'));
      assert.ok(p.documents.some(d=>d.slug==='hapa-shared-grounding-v1'));
      assert.deepEqual(p.documents.slice(0,2).map(d=>d.slug),['hapa-shared-grounding-v1','hapa-agent-start-v1']);
      assert.equal(p.contract,'hapa.agent-onboarding/v2');
      assert.equal(p.documents.length+p.omissions.length,listed);
      assert.equal(p.readiness,'not_evaluated');
    }
  }
});
test('invalid purposes/budgets refuse',()=>{
  for(const opts of [{purpose:'deploy'},{maxBytes:100},{maxBytes:Infinity},{query:'x'.repeat(2049)}])
    assert.throws(()=>packet(opts));
});
test('orientation source revisions are deterministic',()=>{
  const a=packet({purpose:'research'}),b=packet({purpose:'research'});
  assert.equal(a.source_revision,b.source_revision); assert.deepEqual(a,b);
  assert.equal(a.source_revision,packet({purpose:'review',query:'prototype'}).source_revision);
  for(const d of a.documents) assert.match(d.revision,/^sha256:[a-f0-9]{64}$/);
});
test('small budgets cannot silently remove shared grounding',()=>{
  assert.throws(()=>packet({maxBytes:6000}),/budget_insufficient/);
  const p=packet({query:'recovery '.repeat(200)});
  assert.equal(p.documents.filter(d=>d.required).length,2);
  for(const d of p.documents) assert.equal(d.body,fs.readFileSync(path.join(__dirname,'..',d.path),'utf8'));
});
// The door opens for the longest question it allows, and still has room for one more paper. Whoever adds to the start text makes something in it shorter.
test('the start text leaves room in the packet',()=>{
  const full=packet({}), core=packet({query:'x'.repeat(2048),maxBytes:56000});
  assert.equal(core.documents.filter(d=>d.required).length,2); assert.ok(full.documents.length>=3,'the default has room for one paper beside the two');
});
test('protocol entry links resolve and source reader refuses symlink escapes',()=>{
  const project=path.resolve(__dirname,'..');
  for(const file of ['HAPA_SHARED_GROUNDING.md','AGENT_START.md','AGENT_ONBOARDING.md','PROTOCOL_AWARENESS.md','AGENT_ENTRYPOINTS.md']) {
    const body=fs.readFileSync(path.join(project,'docs',file),'utf8');
    for(const match of body.matchAll(/\]\((?!https?:)([^)]+\.md)\)/g))
      assert.ok(fs.statSync(path.resolve(project,'docs',match[1])).isFile(),match[1]);
  }
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'hapa-onboard-test-'));
  try {
    fs.symlinkSync(path.join(project,'docs'),path.join(root,'docs'));
    assert.throws(()=>packet({root}),/Unsafe/);
  } finally {fs.rmSync(root,{recursive:true,force:true});}
});
test('census detects markers, leaves unknowns, skips symlink recursion and preserves snapshots',()=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'hapa-census-test-'));
  try {
    fs.chmodSync(root,0o700); fs.mkdirSync(path.join(root,'tool'));
    fs.writeFileSync(path.join(root,'tool','package.json'),'{}');
    fs.symlinkSync(path.join(root,'tool'),path.join(root,'alias'));
    fs.mkdirSync(path.join(root,'node_modules'));
    fs.writeFileSync(path.join(root,'node_modules','package.json'),'{}');
    const r=census({roots:[root],depth:1});
    const found=r.rows.filter(x=>x.root.startsWith(root));
    assert.equal(found.length,1); assert.equal(found[0].classification,'candidate_needs_review');
    assert.equal(found[0].runtime,'not_probed');
    const file=path.join(root,'snapshot.json'); save(r,file);
    assert.equal(fs.statSync(file).mode&0o777,0o600);
    assert.throws(()=>save(r,file),/EEXIST/);
  } finally {fs.rmSync(root,{recursive:true,force:true});}
});
test('census refuses broad roots and declares truncation',()=>{
  assert.throws(()=>census({roots:['/']}),/Broad/);
  const r=census({roots:[path.resolve(__dirname,'..')],maxDirs:1});
  assert.equal(r.scope.bound_hit,true); assert.equal(r.scope.complete_inventory,false);
});
