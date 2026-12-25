# Agent onboarding, recovery and memory — implementation review

Date: 2026-09-26. Author: Linden, instance genesis-01. Status: local protocol and
tooling delivered for review; catalog completion and fleet-wide adoption are
not certified. No new scheduled jobs, workers or service starts were performed.

## Main recommendation

Onboard to **a task and an owner**, not to an entire archive. Use a small kernel,
task brief, purpose packet, exact evidence on demand and a useful handoff delta.
Second Brain should be the primary knowledge entry point, with clear links back
to the owners of current code, runtime, boards, identity and canon. Retrieval
does not transfer ownership or renew historical authority.

The old bootstrap mixed three jobs: orientation, historical learning and fleet
startup. Separating them avoids loading unrelated history or starting services
before a task needs them. The installed Hapa protocol skill and the front-door,
Second Brain and Linden entry docs now point to the new path. Other harnesses
must actually load those instructions; no automatic fleet deployment is claimed.

## Delivered surfaces

- [Agent start kernel](AGENT_START.md): 3,426 UTF-8 bytes at this review.
- [Deep onboarding design](AGENT_ONBOARDING.md): five layers, four recipes,
  source/authority separation, omission rules, handoffs and evaluation measures.
- [Required-service recovery](DEPENDENCY_START_POLICY.md): in-session authority
  to start eligible existing local dependencies, bounded by owner launch review,
  pause provenance, side effects, process safety and verified operation.
- [Prototype lifecycle](PROTOTYPE_LIFECYCLE.md): registration, intention/use-case
  documentation, source ownership, truthful stage and Bruce Lee sharpening.
- [Second Brain continuity](SECOND_BRAIN_CONTINUITY.md): event-driven scoped
  indexing with revisions/readback, not automatic full imports or mirrors.
- `onboard` CLI/local compiler: complete protocol documents, source hashes,
  explicit omissions and exact full-envelope UTF-8 byte budgeting. It does not
  read private memory or prove a task is ready to execute.
- `prototype-census`: bounded private metadata snapshots and filtered lookup.
- Second Brain `protocol_catalog.py`: dry-run/apply/check, exact source binding,
  immutable stored revisions, scoped article/FTS updates and drift detection.

The onboarding compiler is a protocol-orientation tool. The earlier notes-only
purpose-shaped context compiler remains separate; raw-turn/Wiki/board adapters
and complete authorization-aware cross-owner context are still future work.

## Prototype census result

The final v2 pass inspected 11,312 directories under Desktop and Documents/Codex,
to depth 5, plus exact mapped/registered roots. It excluded dependencies, raw
data, assets, model weights, runtime stores and directory symlinks. No packages
were executed, services probed or launch entries activated by the census.

| Observation | Count / meaning |
| --- | --- |
| Catalogued candidate locations | 404, now searchable in the private Second Brain article |
| Existing source/route registration | 154 locations; not 154 distinct apps |
| Candidates needing classification | 250; may be upstream references, components or independent prototypes |
| Explicit native IDs | 78 unique across 141 manifest-bearing locations |
| Nested candidates | 105; containment is not proof of shared authority |
| IDs in multiple checkouts | 11; preserved, not automatically deduplicated |
| Exact launch-registry root matches | 31; launch safety not reviewed by this scan |
| Node Map roots unresolved | 10; not declared missing/offline |
| Source read errors | 0 in v2; v1's wrong public-catalog path was corrected |
| Skipped/bounded locations | 2,381; no complete-filesystem claim |

87 candidates lack a root README and 170 lack root AGENTS. 402 lack structured
`use_cases` in their manifest, **not proof their prose lacks use cases**. The
50-entry local public repository registry has repository names rather than the
explicit node IDs used here; name similarity was not promoted to an identity
join. The public registry was not refreshed against the network.

All 404 candidates are recorded in the discovery snapshot; this does not mean
all are registered launchable Hapa services. Native/launch registration remains
an owner-specific operation. The useful next census pass is classification of
the 250 unresolved candidates, canonical-checkout binding, and prioritized docs
repair—not generating hundreds of confident descriptions from filenames.

Private retrieval slug: `hapa-prototype-census-20260926-v2`. The ignored
`runtime/agent-ops/` JSON preserves exact locations, revisions, errors and scope;
the indexed Markdown table preserves discoverability. Do not publish it.

## Verification and honest limits

- 11 Node checks passed (5 new onboarding/census + 6 existing discovery checks).
- 7 new owner indexing tests passed, including rollback, conflicts, history,
  no-op replay, path bounds and detection/repair of scoped FTS drift.
- Front-door syntax, CLI and desktop-feature smoke commands exited successfully.
  Sandbox-denied network probes inside that smoke are **not fleet outage proof**.
- Second Brain syntax, deep health and capabilities passed. Full smoke returned
  `ok:false`: `overwind_content_candidates` still produces `Circular reference
  detected`. The reporter exposes that failure without crashing. This work does
  not repair/certify the external producer or the whole retrieval stack.
- Installed Hapa skill validated. Required instruction routes and doc links were
  reviewed. The original large Pi notebook is preserved, not rewritten or loaded
  as another identity's mandatory memory.
- Five protocol articles and the census were indexed with fresh-process checks;
  the onboarding article was also read from the existing live HTTP owner.
  No Second Brain service restart or private context-pack HTTP activation occurred.
- Byte budgets were tested for four purposes at 6/12/24 KB. Whole documents and
  mandatory kernel survive; omitted documents retain source/revision/reason.
  This is serialization/selection proof, not measured comprehension or speedup.

The deep-health snapshot reported 104 historical sharpening runs, 101 still
open, and 3 feedback records. That is evidence for closing meaningful retrieval
loops, not authorization to fabricate outcomes or bulk-close other agents'
history. New read-only packs do not create more ceremonial feedback debt.

## Process and privacy review

New tools: tool-owned shell → one Node or Python CLI → bounded filesystem reads
or the named owner DB transaction. No child processes, threads, network, package
execution or autonomous retries inside these new modules. Tests use ephemeral
fixture roots and clean only their own generated paths. Existing owner/API reads
remain loopback and scoped; initial sandbox connection failure was verified
with a permitted read before deciding the service was offline—it was online.

Existing corpus controls, model selection, paused work, schedules, owner delivery
hold, GitHub freeze and unrelated dirty changes are preserved. No public push.
Protocols permit useful autonomy without treating unavailable auth or an unknown
pause as permission to route around the owner.

## Next review questions

1. Which 5–10 real tasks should benchmark cold/resumed onboarding and wrong-owner
   prevention? Do that before claiming token savings or corpus comprehension.
2. Which unresolved candidates are active Hapa work versus components/references?
3. Which source adapters most improve context next: board task state, Wiki
   decisions, or exact turn evidence? Preserve source permissions and disputes.
4. Repair the independent smoke producer under its owner, without conflating it
   with the verified scoped protocol index.
