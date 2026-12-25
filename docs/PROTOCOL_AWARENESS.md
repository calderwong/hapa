# Protocol awareness and the onboarding entry path

Additive omission-policy successor: [onboarding evidence](ONBOARDING_EVIDENCE.md).
V1 events below retain their original self-report meanings; acknowledgement
alone does not qualify for the new optional-reuse gate.

Version 1 · 2026-09-26 · local prototype. Common entry:
[Shared Grounding](HAPA_SHARED_GROUNDING.md) → [Agent Start](AGENT_START.md) →
task owner/current gates → purpose context → useful contribution.

## What the small state solution answers

Second Brain owns an append-only `protocol_awareness_events` ledger. Its key is
**agent + instance + context epoch + protocol ID + exact body SHA-256**.
Use opaque context IDs, not transcripts. Keep the known instance within one
session; use a new context epoch after compaction, reset or uncertain retention.
A different agent, model/session instance or context never inherits current
acknowledgement merely because it can read an older receipt.

States are evidence, not a competence score:

- `presented`: the caller reports supplying the exact document to that context.
  Generation, storage or indexing alone is not presentation or reading.
- `acknowledged`: the agent reports reading it and supplies a short purpose,
  application and uncertainty/question reflection. Code validates structure,
  not understanding, sincerity or agreement.
- `applied`: a claimed application with an artifact/test/review pointer. It is
  not independent verification or proof of general mastery.
- `challenged`: attributed disagreement, not rejection of the agent. Preserve
  the question; reloading text is not required just to force agreement.
- `invalidated`: the caller no longer trusts context retention. Earlier events
  remain; present and acknowledge again before claiming current exposure.

There is deliberately no `internalized=true`. The model's current attention is
not observable here. Identity/context fields and evidence refs are local caller
assertions, not authenticated identity or harness attestation. Future harness
adapters can strengthen evidence without reinterpreting these v1 events.

## Read/reuse rule

On pickup check current source revisions and this context's receipts. Read the
shared grounding and Agent Start in full if new, changed, unacknowledged or
retention is uncertain. Same-revision acknowledgement in the same still-known
context permits reuse, **unless a higher-priority or task protocol requires a
fresh read**. Fresh permission/pause/runtime checks always remain necessary.
History in another context helps discovery, never silently suppresses a read.

The `onboard` v2 CLI always supplies both mandatory documents intact. It does
not silently consult private state or omit grounding. If already retained, an
agent may use a verified receipt and retrieve only the additional task sources
directly. A too-small packet budget refuses rather than dropping grounding.

## Owner path and hooks

Run Second Brain's `python3 -B protocol_awareness.py --help`; its
`docs/PROTOCOL_AWARENESS.md` documents read-only status and dry-run/apply records.
Only that owner writes the ledger, using its existing configured DB. No new
service, database, model, timer, private HTTP route or global sync is required.
If unavailable, read source documents and label awareness persistence pending;
do not claim a saved acknowledgement or bypass an owner gate.

Entry hooks live in front-door README/AGENTS/quickstart/CLI/capabilities, installed
Hapa and Second Brain skills, Hapa-scoped global Codex/shared agent instructions,
Wiki README/AGENTS, Second Brain README/AGENTS/catalog docs, and Linden's harness.
These are instruction/discovery hooks, not automatic injection into already
running workers. Unmodified third-party harnesses and legacy snapshots remain
unverified. New prototype onboarding should link this common path rather than
copying a second version of the grounding text.

## Care and evolution

Record once per meaningful transition, not per tool call. Keep only compact
evidence pointers and reflections; no raw archive, hidden prompt or secret.
Writes are idempotent by scoped event key; conflicting replay refuses. The local
OS/operator is the access boundary, not an arbitrary agent-name parameter.
Authorized deletion/redaction requires the owner; append-only is not a veto.
Measure correct owner choice, retained constraints and useful contributions on
real tasks before claiming improved efficiency or comprehension.
