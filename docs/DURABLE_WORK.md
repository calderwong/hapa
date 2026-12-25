# Durable work design gate

Protocol: hapa-durable-work-v1 · adopted October 23, 2026.
Canonical requirements: $HAPA_WIKI_ROOT/Operations/Durable and Resumable Work.md.
This is the app-facing review gate, not a second independent protocol.

Read the canonical requirements before designing, launching, resuming after an
incident, or materially changing inputs for any Hapa process/pipeline. Assume
Codex/token loss, process death, sleep/reboot, service loss and drive removal.

Before launch, the owner must record:

1. The entire intended corpus and growth, every expensive stage, representative
   measured timing range and full-task forecast, including verification/copy/
   cleanup/recovery overhead and contention.
2. Separate overall authorization deadline, execution lease, per-unit/transport
   timeout, no-progress watchdog and commit/cleanup reserve. No admitted
   indivisible unit may be expected to exceed its available execution window.
3. Stable job/unit/source/config identities; durable output, journal and cursor
   commit order; bounded in-flight replay cost; idempotent repeated recovery.
   Completed accepted results must not be recomputed or lost after interruption.
4. One logical corpus with incremental payload reuse, required independent
   recovery locations and explicit finite snapshot retention. Preserve logical
   repetitions/provenance/history; no unapproved cleanup or redundant full corpus
   on every retry.
5. Real committed and protected coverage, protection gap/oldest unprotected unit,
   measured rates/ETA, retry consumption and finite escalation thresholds that
   do not reset with each attempt.
6. Proportionate interruption/resume and restore proof before scale, including a
   second interruption, insufficient lease admission, frozen copy inventory,
   ambiguous acknowledgment and an active worker with no protection advancement.
7. An incident owner and corrective action: preserve work, contain futile retries
   within authority, keep unrelated productive work running, repair when already
   authorized, otherwise surface the exact access/scope blocker immediately.

Estimates guide admission; durable recovery handles estimation error. A finite
process lifetime is not permission to discard its accumulated work. A successful
canary and fresh heartbeat do not qualify full-corpus recovery.

Use [process boundary safety](PROCESS_BOUNDARY_SAFETY.md) for spawn/child cleanup
and [authorization continuity](AGENT_ONBOARDING.md#task-scope-and-authorization-continuity--2026-10-05)
for current write authority. Do not extend user deadlines, reset retries, resume
a pause or change a monitoring-only worker through this document.

Native owners must implement and verify this contract. Documentation alone
does not retrofit existing services. Raw Library's external-copy repair remains
open until durable copy progress, repeated resumption and a newer verified
external recovery point are proven.

Teaching deck: the ten-card **Work That Survives** set is available at
$HAPA_WIKI_ROOT/Cards/Protocol Cards/Durable Work/Index.md, with GPT Image art,
play rules, guardrails, proof requirements and source provenance. Its placement
does not prove runtime adoption or repair the unresolved copier.

## Storage placement and bounded working sets — 2026-10-29

Durability does not mean duplicating inputs in every stage or keeping a second
full corpus locally. Read [Storage Placement](STORAGE_PLACEMENT.md) and its
canonical requirements alongside this gate. Name location, shared byte limits,
payload reuse, independent recovery domains and selective restoration before
launch. Existing runtime adoption remains separately measured.

## Durable task authorization — 2026-11-08

Reuse the existing authorization for the same task. When permission is
actually needed, request a durable session/project grant or narrow reusable
command prefix, bundle related access, and keep executable/helper paths stable.
Do not ask again for each poll, batch, restart or context continuation. Preserve
the grant's confirmed scope/duration and original authorization in the existing
handoff without secrets. New scope, revocation, actual expiry and mandatory
action-time controls remain distinct reasons to ask; explain the exact reason.
Do not claim persistence that the platform has not confirmed or weaken controls
to suppress prompts. See Hapa Protocol Standards, **Durable task authorization —
2026-11-08**. This adds no new approval gate or recurring audit.
