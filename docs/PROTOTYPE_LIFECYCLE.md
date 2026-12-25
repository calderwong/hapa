# Discoverable prototypes and Bruce Lee sharpening

Version 1 · 2026-09-26 · local metadata discovery protocol. Complements
NODE_DEVELOPMENT_LIFECYCLE; applies also to CLI-only tools, embedded features,
static experiments and design prototypes that must not pretend to be services.

## Register before a prototype becomes invisible

Every new prototype README/AGENTS or harness handoff should point through
[the shared entry path](AGENT_ENTRYPOINTS.md): shared intentions and protocol
purposes before task-specific context. Link, do not copy a divergent creed;
exposure receipts never replace current instructions or permission checks.

At creation: reuse an existing owner where possible; record a stable owner and
prototype ID, intention, user/use case, non-goals and evidence-linked stage.
Before handoff: add it to discoverable metadata, document how to use/verify it,
and read back the indexed record. A design can be registered as `proposed`;
never invent a launch command, port, service health or production status.

Registry responsibilities remain separate:

- Source `hapa-node.json` / owning README: native identity, contracts and docs.
- Telemetry's local launch registry: reviewed service launch definitions only.
- Hapa Awesome: public repository subset; local registration is not publication.
- Node Space discovery/census: source locations, feature prototypes, gaps and
  route pointers, with explicit scan scope and unprobed runtime state.
- Second Brain: searchable attributed knowledge/routes/revisions; not the
  launch executor or canonical author of all ecosystem facts.
- Avatar/agent registry and Kanban: identities and task truth respectively.

Exact root or owner ID matches may join registrations; name similarity cannot.
Multiple checkouts with one owner ID are instances, not deduplicated proof of
one active service. Preserve conflicts. No bulk launcher enablement in a census.

## Minimum discoverable record

Record these in a source-owned manifest or linked brief. Unknown values must
remain explicit gaps, not plausible generated descriptions:

`id`, `owner_id`, `kind` (node/feature/tool/design), `stage`, `intention`,
`use_cases`, `non_goals`, `source_ref` + revision, `docs`, `interfaces` + activation
state, `dependencies`, `write_owner`, `privacy`, `launch_eligibility`,
`verification` (date/scope/result), `limitations`, `supersedes`, `board_ref`.

Example: purpose-shaped context packs are a **notes-only feature prototype of
Second Brain**. Their tested CLI does not imply a deployed private HTTP route or
fleet-wide retrieval. Linden memory is a local adapter, not a competing server.

README intent/use-case sections explain: who is served; triggering problem;
input → operation → output; one real invocation; expected success/refusal;
permissions/dependencies; known limits and how to recover. Link the native
owner, contract/tests and related prototype. Do not bury this inside a changelog.

## Census and gap treatment

Run the bounded front-door `prototype-census` tool over **explicit local roots**,
plus known Node Map/launch/public-registry records. It reads marker/manifest/doc
metadata only, never runs packages, probes networks, imports archives or
follows directory symlinks. Output is a private immutable discovery snapshot.
Candidate membership is heuristic—not proof every candidate is Hapa-owned.
Explicit Hapa manifests/maps can establish registration; unknown candidates
remain `candidate_needs_review`. Missing intent/docs are visible findings.

Report inspected roots/depth, exclusions, truncation/errors, candidates and
registration dimensions. Never call a bounded scan “every prototype on disk.”
Retain snapshots; compare new/changed/disappeared entries at a later authorized
check. Disappearance is not deletion or permission to prune other registries.

For launchable manifest drift use Telemetry's existing `registry-audit` then a
reviewed scoped owner update. Do not blindly run registry-sync across unrelated
definitions. Non-service artifacts belong in discovery, not a fake port entry.

## Keep docs accurate as part of the change

The agent changing a behavior owns the accompanying documentation delta:

1. Update intent/use cases only if changed; update exact API/CLI/UI and limitations.
2. Record implementation revision and verification scope. Separate declared,
   tested, deployed, healthy and accepted. Clear stale claims rather than erase
   the record of a previous test.
3. Update native manifest and dependent discovery routes for moved/new features.
4. Re-index only changed approved documents in Second Brain; verify source hash
   and exact article retrieval. Leave `index_pending` if the owner is unavailable.
5. Handoff unresolved registration/coverage gaps. No background scan/schedule is
   installed by this protocol; future explicit audits may use the same command.

## Bruce Lee sharpening — preserve history, simplify the working form

Adapted from the existing **Continuous Sharpening Loop**, not a rival protocol:
absorb what helps the objective, discard noise from the working view, add
Hapa-specific utility and source links. “Discard” does not mean delete evidence.

Trigger on actual use, failed assumptions, repeated friction, changed contracts
or meaningful outcome—not every lookup. Name the intention and what the prior
docs led you to expect. Compare with observed behavior. Choose one useful change
(clearer routing, smaller pack, missing use case, safer launch check, corrected
claim). Preserve original evidence; append a correction/lesson. Verify the
changed path once at proportionate scope, update docs/index, then return to the
task. No recursive polishing or automatic semantic reprocessing.

When the existing `/api/context` creates a sharpening run, close that exact run
through `/api/sharpening/feedback` after downstream use: useful evidence,
discarded noise, added insight, outcome, continuing benefit and improvement.
Read-only `context-pack` does not create such a run; use an attributed note or
owner change receipt, not a fabricated feedback ID. Future agents can challenge
the lesson. Neither popularity nor repeated model agreement establishes canon.
