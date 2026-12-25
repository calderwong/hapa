const test=require('node:test'), assert=require('node:assert/strict');
const {delivery,selectFrame,verify,hash,wireBytes}=require('../electron/onboarding-delivery');
test('real sources round-trip at multiple budgets and all purposes',()=>{
  for(const purpose of ['research','implementation','review','handoff']) for(const limit of [2048,6000,12000]) {
    const p=delivery({purpose,query:'🪴 quotes " and backslash \\',maxFrameBytes:limit});
    assert.ok(wireBytes(p.manifest)<2048);
    for(const f of p.frames) assert.ok(wireBytes(f)<=limit);
    const r=verify([...p.frames].reverse(),p.manifest.packet_sha256);
    assert.equal(r.packet_bytes,p.manifest.packet_bytes); assert.equal(r.reading,'not_attested');
    assert.equal(r.awareness_events_written,0);
    assert.equal(p.manifest.evidence_stages.delivered,'not_observed');
    assert.equal(r.evidence_stages.delivered,'captured_bytes_verified');
    assert.equal(r.evidence_stages.reading,'not_reported');
    assert.equal(r.evidence_stages.understanding,'not_assessed');
    assert.equal(hash(p.frames.map(f=>f.payload).join('')),p.manifest.packet_sha256);
  }
});
test('missing, duplicate, altered and mixed frames refuse',()=>{
  const p=delivery(), expected=p.manifest.packet_sha256;
  assert.throws(()=>verify(p.frames.slice(1),expected));
  assert.throws(()=>verify([...p.frames,p.frames[0]],expected));
  for(const field of ['payload','payload_sha256','start_byte','end_byte','end_marker','wire_bytes','packet_sha256']) {
    const frames=structuredClone(p.frames); frames[0][field]='altered';
    assert.throws(()=>verify(frames,expected),field);
  }
  assert.throws(()=>verify(p.frames,'sha256:'+'0'.repeat(64)));
  assert.throws(()=>JSON.parse(JSON.stringify(p.frames).slice(0,-20)));
});
test('source/query/recipe changes cannot mix with pinned packet',()=>{
  const p=delivery(), q=delivery({query:'changed'});
  assert.throws(()=>selectFrame(q,0,p.manifest.packet_sha256),/stale/);
  for(const n of [-1,1.5,p.frames.length,NaN]) assert.throws(()=>selectFrame(p,n,p.manifest.packet_sha256));
  assert.deepEqual(selectFrame(p,0,p.manifest.packet_sha256),p.frames[0]);
});
test('invalid sizes and missing mandatory packet fail closed',()=>{
  for(const n of [0,2047,12001,Infinity]) assert.throws(()=>delivery({maxFrameBytes:n}));
  assert.throws(()=>delivery({maxBytes:6000}),/mandatory/);
  assert.throws(()=>verify([],null));
});
