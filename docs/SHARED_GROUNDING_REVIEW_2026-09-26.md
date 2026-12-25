# Shared grounding and protocol awareness — implementation review

2026-09-26 · local implementation and live owner pilot, not fleet certification.

## Intent and design

Calder asked for every Hapa agent to understand high-level intentions, protocol
purposes and its invitation to contribute independent observations, sharpening
and challenges. The refinement is **purpose-grounded, task-focused**: everyone
gets the common foundation; no one must preload the entire historical archive.

The entry path is [Shared Grounding](HAPA_SHARED_GROUNDING.md) →
[Agent Start](AGENT_START.md) → native owner and current gates → task-specific
evidence → a useful contribution when there is one. Shared purpose is not
identical thought. Contributions are welcome, not a note quota or loyalty test.

The two mandatory bodies total 7,979 UTF-8 bytes at this revision. The v2 packet
compiler includes both intact, in that order, independently of query ranking.
If the budget cannot fit them, it refuses instead of dropping grounding. A real
implementation packet for `protocol awareness` was 23,827 / 24,000 JSON bytes,
including onboarding design and awareness. Three other protocol documents were
explicitly omitted with paths/revisions; required task instructions still need
their own fresh reads. Size is measured, not claimed model-token consumption.

## Entry hooks and owner state

[Entry-point map](AGENT_ENTRYPOINTS.md) inventories the local hooks: Codex and
shared agent instructions, installed Hapa/Second Brain skills, front-door
README/AGENTS/quickstart/CLI/capability metadata, Wiki and Second Brain entries,
Linden continuation, documentation reader, and the new-prototype/handoff recipe.

[Protocol awareness](PROTOCOL_AWARENESS.md) uses Second Brain's existing database
and a finite owner CLI, with no new service or inference dependency. Each event
binds agent + instance + context epoch + protocol + exact body hash. Append-only
events distinguish presentation, reported acknowledgement, claimed application,
challenge and invalidation. Reflection requires purpose/application/question;
validation checks its structure, not comprehension. Challenges preserve rather
than revoke an acknowledgement. There is no `internalized=true` state.

Old-context receipts remain useful history, not proof of current loaded memory.
After compaction/reset/uncertain retention, use a new epoch and read again.
Fresh instructions, permission and runtime gates always take precedence. Identity
and context are local caller assertions, not authenticated or observed cognition.

## Verification

- 13 Node tests passed: mandatory packet content/order/budgets, deterministic
  source revision, source-path safety, document links and existing discovery.
- 20 Second Brain tests passed: 13 awareness tests and 7 scoped catalog tests.
  Coverage includes revision/context/actor separation, replay, invalidation,
  challenge, stale projection refusal, append-only history and rollback.
- Both installed skill files passed their structural validator. Documentation
  reader registration and its inline JavaScript parsed; browser rendering was
  not exercised for this documentation-only addition.
- Seven protocol articles passed owner freshness checks. Five changed articles
  were indexed in scope; two unchanged articles were preserved. Prior catalog
  revisions remain available; no whole-corpus refresh or external sync ran.
- A real Linden context recorded and independently read back two presentations
  and two acknowledgements. Both exact revisions were current. A read-only
  alternate-epoch probe reported `reload_for_this_context`, with acknowledgement
  false and the earlier history preserved. It wrote no fictitious exposure.
- Front-door syntax, CLI and desktop smoke commands completed. Second Brain
  syntax, deep health and capability checks completed. Python's initial cache
  write was sandbox-blocked; the same syntax check passed with a task-specific
  temporary cache directory. This was not an application defect.
- The broader Second Brain smoke still reports the existing
  `overwind_content_candidates` / `Circular reference detected` failure. That
  producer was not changed or certified by this work. Sandbox-denied live probes
  are not evidence that an owner service is offline.

## Remaining limits and the next useful experiment

Hooks are instructions installed in inspected local surfaces, not proof that
every harness loads them. Running agents were not messaged or re-onboarded.
Static published snapshots need their normal publication workflow. No schedules,
model workers, service starts, owner-delivery controls or remote pushes changed.

The ledger is intentionally small: no HTTP endpoint, automatic prompt injection,
cross-harness reset attestation, authenticated multi-user boundary, comprehension
classifier or performance claim. A 1,000-event per-agent/protocol read ceiling
fails explicitly and needs pagination before larger-scale use.

Next useful experiment: observe a small set of real, cold/resumed tasks and
measure time/context to identify purpose, owner, relevant protocol, current gates
and acceptance evidence. Also evaluate the usefulness of independent questions
and corrections—not agreement or verbosity. Establish benefits before expanding
the common packet or automating state-driven omission. A harness-supplied context
epoch would improve reset reliability without claiming access to understanding.

## Executed pilot follow-up — 2026-09-26

Calder approved a preregistered six-agent, three-pair experiment comparing a
source inventory with manually selected task evidence after the same mandatory
grounding. All six finite runs completed. The cleanest recovery pair emitted
11.9% fewer source bytes with comparably sound plans; no general quality or speed
advantage was established. Another pair encountered outer-tool truncation; the
documentation pair had unequal required-reading coverage. Bytes emitted are not
tokens, complete delivery or internalization. Reports were retained without
quality retries. This was not an induced-compaction or deployed-adapter test.

The review yielded a dated scope clarification in
[Second Brain continuity](SECOND_BRAIN_CONTINUITY.md) and a direct common-entry
pointer in Linden's README. Findings and the original plan are in the owning
Linden design notebook, `work/linden-memory/designs/2026-09-26-onboarding-experiment-findings.md`
and `2026-09-26-onboarding-experiment-plan.md`. Next priority is observable complete
delivery and owner-approved instruction slimming, not automatic omission of
mandatory instructions. No follow-up run or new background work was started.
