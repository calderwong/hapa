# Second Brain as the primary knowledge entry point

Version 1 · 2026-09-26 · scoped protocol indexing, not global refresh authority.

## Primary entry point, distributed truth

Ask Second Brain where to find Hapa knowledge, intent, protocols, people/agents,
work and evidence. Follow its owner pointers for the latest executable truth.
Native owners retain custody: boards own task events, Avatar Builder owns
Avatar/Mind/media, source repos own code/contracts, Wiki owns reviewed canon,
Second Brain owns its private source records/notes and retrieval projections.
The front door is the recoverable bootstrap if retrieval is unavailable.

The system should answer “what do we know, why, as of which revision, what is
contested, what is missing, and where do I act?” It should not answer every
domain from a stale synthesized summary. A primary entry point is not a single
database that overwrites all owners or a claim of complete current knowledge.

## Documentation and knowledge return path

Use this finite in-session path after meaningful authorized changes:

`owner change → source docs/manifest → immutable revision receipt → scoped
Second Brain projection + FTS → exact readback → handoff with freshness/gaps`.

The owner-side `protocol_catalog.py` command indexes an explicit list of approved
local Markdown protocols without invoking imports, workers, model inference,
Overwind or fleet sync. It preserves old article content in a dedicated revision
ledger and updates only the named article/search projections in one DB
transaction. First use dry-run, apply once, then check/readback. Existing
unmanaged slugs are refused rather than taken over. Unchanged input is a no-op.

This does not replace `refresh-article` for already-curated legacy articles or
the established lineage/import stack. Do not run `index-v2`, full chat imports,
map refreshes or mirrors just because a protocol changed. Existing owner-delivery,
sync/export and source permissions continue to govern those operations.

## Freshness and maintenance contract

Every projection needs source owner/ref/revision, indexed revision/time, scope,
last verification and pending status. A change is not “memory updated” until
the owner readback matches. Source changed since indexing means stale, not
current; missing source means unavailable, not permission to delete the record.

- Creation/moved interface/new prototype: update owner docs and discovery route.
- Decision/correction/outcome: append attributed memory with original references.
- Contract or permission change: invalidate dependent packs and review routes.
- Context loss/handoff: retrieve current deltas, not a whole historical notebook.
- No meaningful change: no ceremonial write, heavy refresh or repeated tests.

Agents leave small durable knowledge, not raw chat copies: intent, use case,
decision, evidence, outcome, uncertainty and next step. Respect namespace grants;
permission to remember one's own work does not authorize editing another
identity's memories. Append challenge/supersession links; preserve event and
ingestion times separately. Canon acceptance and privacy erasure remain owner-
controlled exceptions, not automatic effects of indexing.

## Current implementation boundary

The onboarding kernel and four protocol documents can be indexed and searched
through the existing article surface. A census snapshot is discovery metadata,
not certification of launch safety or feature quality. The purpose-shaped pack
compiler currently reads authorized Living Rings notes only; board/Wiki/raw-turn
adapters, automatic change watchers and complete ecosystem freshness are future
work. Do not claim those from successful protocol indexing.

Scope clarification — 2026-09-26, onboarding pilot participants n55/n81,
adopted by Linden after source verification: the earlier five-document account
describes the initial rollout. The reviewed [source manifest](agent-ops-index.json)
selects seven protocols, including Shared Grounding and Protocol Awareness.
Consult that manifest for future scope rather than treating this count as
permanent. This is a source inventory, not a projection-freshness result; use
the scoped owner check and exact readback above. The earlier account and stored
revisions remain preserved.

No new automation is created here. Use event-driven updates while executing a
task; scheduled scans, imports or semantic consolidation require their own
explicit scope. If SB is offline, use required-service recovery when eligible;
otherwise preserve a private pending receipt and report the narrower outcome.

## Priority order for future expansion

First prove onboarding on diverse real tasks. Then add source-specific adapters
with exact evidence and access filters, and revision-based invalidation across
the few most useful owners. Add broader/topic/intention/canon consolidation only
when it preserves disagreement, ownership, reversible source pointers and
visible omissions. Measure comprehension and correct action, not record count.
