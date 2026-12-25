# Evidence-aware onboarding and conservative reuse

Prototype `hapa-onboarding-evidence-v1` · local CLI/module · 2026-09-26.
Front door owns selection/delivery; Second Brain owns evidence and reuse planning.
Use for onboarding/resumption, truncated reads, protocol review and optional reuse.

**Selected text, delivered text, reported reading and demonstrated understanding
are different things.** A manifest proves selection. Complete captured bytes
verify transport integrity, not reading. Reflection reports reading, not mastery.
A reviewed task response supports scoped understanding, not permanent retention.

## Implemented route

1. `onboard` selects whole source documents; `--delivery` prepares bounded frames.
2. Capture receiver text and verify frames with `--received`. A sender file is
   not receiver evidence; truncated tool text is not complete delivery.
3. Second Brain `onboarding_evidence.py record` verifies selection/captured bytes,
   then records separate reading reports and rubric/response-linked assessments.
   Append-only evidence binds agent, instance, context, revision, purpose and scope.
4. Owner `status` shows separate stages and reasons; `plan --packet …` preserves
   text by default. Explicit `--omit-reviewed` needs fresh reported retention,
   trusted different reviewer and passing current chain. Missing evidence,
   self-review, stale source, uncertainty or invalidation retains text.

Read owner guide `$HAPA_SECOND_BRAIN_ROOT/docs/ONBOARDING_EVIDENCE.md`, indexed
as `hapa-onboarding-evidence-owner-v1`, for exact event/CLI contracts. Shared
Grounding + Agent Start always remain included. Owner README/AGENTS, applicable
fresh reads and current gates remain required. Reset/compaction/uncertain
retention requires a new epoch and reread. Challenge is compatible with
understanding; assessment is not an agreement score. Receipts grant no authority.

## Truth boundaries and registration

Kind: cross-owner feature. Dependencies: source manifest + existing Second Brain
DB/catalog. Write owner: Second Brain. Privacy: local/private events/artifacts.
Launch eligibility: none. Board: existing Linden priorities 1–2. Source discovery:
`docs/onboarding-evidence-index.json` and matching owner manifest. Existing
articles UI/API expose source-safe guides; private event status remains CLI-only.

No automatic prompt suppression, authenticated capture/reviewer identity, model
residency attestation, private event HTTP/UI or fleet adoption is implemented.
OS access is the boundary; provenance and retention remain caller assertions.
Trust is an explicit authorized operator choice, not inferred from actor labels.
Self-assessments cannot unlock omission. No measured token/quality gain claimed.

The plan contract `hapa.onboarding-context/v1` is distinct from unchanged source
v2 packets/frames. It includes decision reasons, evidence IDs, omitted revisions
and full-envelope byte cost. Overflow refuses. Plans are snapshots: recompute
before use after changes. Front-door generation gains no private DB access.
No inference, schedules, import, held owner export or mirror is invoked.

Lineage: [awareness v1](PROTOCOL_AWARENESS.md), [delivery](ONBOARDING_DELIVERY.md),
[onboarding](AGENT_ONBOARDING.md). Old events retain their meanings, never promote
to stronger evidence. Verification: synthetic policy tests + existing regressions;
real current-subject readback separately labeled. A fixture is not independent
comprehension evidence. Sharpen from downstream outcomes before fleet activation.
