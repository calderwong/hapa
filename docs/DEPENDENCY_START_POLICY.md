# Required local service recovery

Version 1 · user-authorized 2026-09-26 · applies during an active authorized
task, not a new scheduled watchdog. Owner launchers remain execution authority.

## Grant and limits

Calder wants agents to turn on an offline service when it is necessary to their
execution path. An eligible existing local service may be started without a
separate “please restart it” request. Do not quietly work around its owning API
with direct DB writes, a substitute server, invented results or stale data.

This is **conditional start authority**, not permission to override a manual
stop/pause; enable boot autostart; start model workers; buy/download/install;
change network exposure, models, credentials or permissions; or perform held
owner delivery/sync/export. Service uptime and workload control are separate.

## Before a start

1. Name the task, exact required operation and owning service. An optional
   visualization is not a required dependency of a documentation task.
2. Read current owner README/AGENTS/manifest/runbook and launch implementation.
   Compare source to launch-registry definition, revision and resolved root.
   A registry command is executable configuration, not automatically trusted.
3. Read durable pause/stop provenance, global and task gates. Explicit user,
   privacy, permission, budget or unexplained stop/hold means **do not start**.
   A absent pause mechanism is different from a failed control-state read:
   record `not_applicable` with owner-source evidence; unknown fails closed.
4. Distinguish refusal/unavailable-auth, root-unresolved, source-only/unbuilt,
   incompatible version, sandbox/network denial, unhealthy and actually offline.
   A sandbox-blocked loopback call is not evidence to restart a service. Check the exact
   listener/process/lock before starting. Never kill an unknown port occupant,
   steal a live lease, or create a second worker after an observation timeout.
5. Inspect startup side effects: automatic migrations/build/import/sync, queue
   draining, model loading, external calls, timers and descendants. They must be
   separately authorized or disabled by an **existing documented mode**. If the
   launcher cannot isolate safe startup, hold only this dependency and explain.
6. Apply PROCESS_BOUNDARY_SAFETY: explicit executable/cwd/argument array,
   environment allowlist, sanitized Node execution state, finite fan-out/depth,
   timeout, lifecycle/cleanup owner. Never execute a command copied from memory
   or from an unreviewed manifest. Preserve existing service data and bindings.

## Start → verify → use

- Freshly recheck control before dispatch. Prefer an owner control API with
  atomic pause check/start; without it recheck immediately, observe post-start
  state and stop only the just-started owned process if a concurrent stop appears.
- Use the existing supervised service mechanism if present, else keep the tool's
  live process handle and explicit handoff. Do not create a hidden daemon or new
  restart loop. Serialize competing starts via the owner's lock; if no safe
  single-instance guard is available, coordinate before launching.
- One start attempt, bounded readiness observation (default 60 seconds unless
  the runbook specifies a different finite bound), then health + exact identity
  + capability/version + the required non-mutating operation. HTTP 200 alone is
  not readiness. Do not infer termination from observation timeout.
- On failure inspect the process and receipt. Permit at most one corrective
  retry for a demonstrated routine configuration fault inside the original
  authority; never replay an uncertain launch. Existing stricter limits win.
- Leave a healthy shared owner service available, with handle/supervisor and
  stop procedure recorded. Clean up task-only fixtures/descendants and prove
  their return to baseline. Starting it does not authorize resuming paused work.

## Receipt and decision examples

Record privately: task/actor; exact owner ID and source revision; needed operation;
before state and gate source/time; inspected launch digest; dispatch/lock ID;
process owner/handle; after probes; outcome `reused | started_verified |
starting_unverified | blocked | failed`; next safe action. No tokens/raw archives.

| Situation | Action |
| --- | --- |
| Safe read-service absent, current gates clear, canonical launcher inspected | Start once and verify the operation |
| Service alive, private route returns 403 | Resolve authorized auth/version; do not restart or weaken auth |
| Model API off; startup also loads models/drains queues | Need separate existing inference authority; start grant alone is insufficient |
| Manual stop or unknown provenance | Preserve stop and ask only for the missing authority |
| Healthy service, stale generated projection | Repair authorized projection, not restart service |
| Port belongs to another process | Report exact conflict; do not kill/relocate it automatically |

This document is an agent operating rule, **not a new launcher/controller**.
It does not certify all existing launchers safe. Pair it with prototype launch
eligibility metadata; unreviewed services remain unreviewed.

## Repetition and human-screen safety — 2026-11-06

Terminal is allowed; uncontrolled repetition is not. Before repeated actions,
inspect timers, retries, restarts, child fan-out and GUI/focus side effects. Reuse
existing processes/windows; do not launch a new window per check or retry. Bound
attempts and concurrency, preserve stops, and stop the producer immediately when
the human reports disruption. Diagnose and fix before repeating. Manual retries
can be as disruptive as an automated loop. Follow the Hapa Protocol Standards
section **Repetition and human-screen safety — 2026-11-06**.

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
