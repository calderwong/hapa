// Finite source-packet transport. No model, network, subprocess or owner writes.
const crypto = require('node:crypto');
const onboarding = require('./agent-onboarding');
const hash = text => `sha256:${crypto.createHash('sha256').update(text).digest('hex')}`;
const wireBytes = value => Buffer.byteLength(JSON.stringify(value) + '\n');
const CONTRACT = 'hapa.onboarding-delivery/v1';
const MAX_PARTS = 128;

function seal(frame) {
  frame.wire_bytes = 0;
  for (let i = 0; i < 10; i++) {
    const size = wireBytes(frame);
    if (size === frame.wire_bytes) return frame;
    frame.wire_bytes = size;
  }
  throw new Error('frame_size_did_not_converge');
}

function frame(payload, packetHash, part, parts, start, limit) {
  return seal({ contract: CONTRACT, packet_sha256: packetHash, part, parts,
    start_byte: start, end_byte: start + Buffer.byteLength(payload),
    payload_sha256: hash(payload), payload, max_frame_bytes: limit,
    end_marker: `END:${packetHash}:${part}` });
}

function delivery(options = {}) {
  const limit = Number(options.maxFrameBytes ?? 6000);
  if (!Number.isInteger(limit) || limit < 2048 || limit > 12000) throw new Error('invalid_frame_budget');
  const packet = onboarding.packet(options);
  const text = JSON.stringify(packet), packetHash = hash(text), chars = Array.from(text);
  const payloads = [];
  let start = 0, offset = 0;
  while (start < chars.length) {
    let lo = 1, hi = chars.length - start, best = 0;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      const body = chars.slice(start, start + mid).join('');
      // Reserve worst-case index/count width so final frames always fit.
      if (frame(body, packetHash, MAX_PARTS, MAX_PARTS, offset, limit).wire_bytes <= limit) {
        best = mid; lo = mid + 1;
      } else hi = mid - 1;
    }
    if (!best || payloads.length >= MAX_PARTS) throw new Error('frame_budget_insufficient');
    const body = chars.slice(start, start + best).join('');
    payloads.push({ body, offset }); start += best; offset += Buffer.byteLength(body);
  }
  const frames = payloads.map((p,i) => frame(p.body,packetHash,i,payloads.length,p.offset,limit));
  const manifest = { contract: CONTRACT, packet_sha256: packetHash,
    packet_bytes: Buffer.byteLength(text), source_revision: packet.source_revision,
    parts: frames.length, max_frame_bytes: limit, index_base: 0,
    selected_documents: packet.documents.map(d=>d.slug),
    omitted_documents: packet.omissions.map(d=>d.slug),
    state: 'prepared_not_delivered', reading: 'not_attested',
    evidence_stages: { selected:'source_packet_verified', delivered:'not_observed',
      reading:'not_reported', understanding:'not_assessed' },
    instruction: 'Request each part with identical options and expected packet hash. Verify captured frames; complete bytes are not proof of model reading.' };
  return { manifest, frames };
}

function selectFrame(prepared, index, expected) {
  if (expected !== prepared.manifest.packet_sha256) throw new Error('stale_or_wrong_packet: reload manifest; never mix revisions');
  if (!Number.isInteger(index) || index < 0 || index >= prepared.frames.length) throw new Error('invalid_part');
  return prepared.frames[index];
}

function verify(frames, expected) {
  if (!/^sha256:[a-f0-9]{64}$/.test(expected || '') || !Array.isArray(frames)
      || frames.length < 1 || frames.length > MAX_PARTS) throw new Error('invalid_received_frames');
  const sorted = [...frames].sort((a,b)=>a.part-b.part);
  let offset = 0, text = '';
  for (let i=0; i<sorted.length; i++) {
    const f=sorted[i];
    if (f.contract !== CONTRACT || f.packet_sha256 !== expected || f.part !== i
        || f.parts !== sorted.length || typeof f.payload !== 'string'
        || !Number.isInteger(f.max_frame_bytes) || f.max_frame_bytes < 2048 || f.max_frame_bytes > 12000
        || f.wire_bytes !== wireBytes(f) || f.wire_bytes > f.max_frame_bytes
        || f.start_byte !== offset || f.payload_sha256 !== hash(f.payload)
        || f.end_marker !== `END:${expected}:${i}`) throw new Error('incomplete_or_altered_frame');
    offset += Buffer.byteLength(f.payload);
    if (offset > 64000 || f.end_byte !== offset) throw new Error('invalid_frame_span');
    text += f.payload;
  }
  if (hash(text) !== expected) throw new Error('packet_digest_mismatch');
  const p=JSON.parse(text);
  if (p.contract !== 'hapa.agent-onboarding/v2' || p.actual_bytes !== offset
      || !Array.isArray(p.documents) || !Array.isArray(p.omissions)
      || p.documents[0]?.slug !== 'hapa-shared-grounding-v1'
      || p.documents[1]?.slug !== 'hapa-agent-start-v1'
      || p.documents.some(d=>typeof d.body !== 'string' || hash(d.body)!==d.revision)) throw new Error('invalid_reassembled_packet');
  return { ok:true, contract:CONTRACT, state:'bytes_reassembled_verified', packet_sha256:expected,
    packet_bytes:offset, parts:frames.length, source_revision:p.source_revision,
    selected_documents:p.documents.map(d=>({slug:d.slug,revision:d.revision,bytes:Buffer.byteLength(d.body)})),
    omissions:p.omissions, reading:'not_attested', awareness_events_written:0,
    evidence_stages: { selected:'source_packet_verified', delivered:'captured_bytes_verified',
      capture_provenance:'caller_supplied_not_authenticated', reading:'not_reported', understanding:'not_assessed' },
    limit:'Verifies captured bytes, not tool display, model context loading, comprehension or current authority.' };
}
module.exports={delivery,selectFrame,verify,hash,wireBytes};
