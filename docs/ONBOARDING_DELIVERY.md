# Bounded onboarding delivery

Delivery verification reports four distinct `evidence_stages`. For the durable
selection/delivery/read/assessment chain and explicit conservative reuse, see
[onboarding evidence](ONBOARDING_EVIDENCE.md). Exact bytes do not attest reading.

Version 1 · 2026-09-26 · source-only CLI/module prototype.

Purpose: prevent a valid source-byte budget from being mistaken for complete
tool delivery. The six-agent pilot encountered outer-tool truncation below its
inner helper limit. This transport wraps the unchanged v2 orientation packet;
it does not replace required reading, retrieve private notes or prove cognition.

Discovery ID: `hapa-onboarding-delivery-v1`; owner `hapa-front-door`; kind
`feature`; stage `source-built CLI prototype`. Use case: a human or agent needs
complete protocol bytes through a size-limited tool channel. Dependencies: the
existing Node runtime, source manifest and v2 packet compiler. Write owner: none
for retrieval/verification; the receiver owns any explicitly saved local frames.
Privacy: source protocol text only, no private memory retrieval. Launch
eligibility: finite CLI invocation, no daemon/worker. Source is this repository;
Git and manifest packet/body digests identify revisions. Indexed through
`docs/onboarding-delivery-index.json`; the seven-document orientation selection
manifest is unchanged. No predecessor transport is replaced and no new board
completion is claimed; this remains within priorities 1–2 review work.

## Operator/agent path

```sh
node bin/hapa-node-space.js onboard --purpose review --delivery
node bin/hapa-node-space.js onboard --purpose review --part 0 --expected-packet 'sha256:VALUE_FROM_MANIFEST'
# Request every remaining zero-based part with the SAME purpose/query/budgets/hash.
node bin/hapa-node-space.js onboard --received /absolute/path/received-frames.json --expected-packet 'sha256:VALUE_FROM_MANIFEST'
```

`--max-bytes` bounds the entire selected v2 packet (default 32,000 since 2026-12-26).
`--max-frame-bytes` bounds each compact frame including its final newline
(default 6,000; allowed 2,048–12,000). The manifest is returned alone; each part
is a separate read. Splits preserve Unicode code points, byte spans and exact
reassembly; document boundaries may cross frames, so retrieve ALL parts before
claiming full instruction reading. Each frame has part/count, exact packet and
payload hashes, byte spans, wire size and a final marker. Metadata repeats on
purpose and increases transport cost. Required documents are never discarded.

The receiver captures actual delivered frames into a JSON array, then verifies
against the manifest's independently retained packet hash. Verification rejects
missing, duplicated, altered, mixed-revision or malformed frames. Reordering is
permitted. It returns selected-document revisions/omissions without redumping
the corpus. Changes to packet contents/recipe/query/packet budget change its
digest. A frame-budget change repartitions the same bytes and need not change
the packet digest; still reload the manifest and retrieve a complete frame set.
Never mix plans or stale parts. Identical part retrieval is
read-only; it is not a semantic retry or a new exposure event.

## Honest states and limits

- `prepared_not_delivered`: source packet and frames prepared, no receipt.
- `bytes_reassembled_verified`: submitted receiver bytes reconstruct the pinned
  packet. This is not proof that a tool displayed all text or a model read it.
- `reading: not_attested`: no automatic acknowledgement, application claim or
  protocol-awareness mutation. A human/agent may separately report actual reading
  under the awareness protocol after complete delivery and current-context checks.

The harness must set an adequate **outer** tool output budget. No byte ceiling
can guarantee how an arbitrary harness truncates or tokenizes output. If a frame
is cut, do not mark it received: reduce frame size, reload the manifest and recover
the full packet. Do not fabricate receipts from a pristine sender copy and call
that transport proof. Hashes detect inconsistent bytes, not forged evidence or
trusted authorship. No access/permission grant derives from a hash.

Implementation: `electron/onboarding-delivery.js`; CLI `onboard` flags; focused
test `node --test --test-isolation=none scripts/test-onboarding-delivery.js`.
No new API, UI, worker, model call, schedule or owner store was added. Existing
single-envelope callers remain compatible. API/UI integration and actual
cross-harness delivery attestation remain future work, not claimed parity.
