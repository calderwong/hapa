# Hapa Protocol Standards

## If it can be taken back, do it — 2026-12-28

Calder, December 28, 2026, about 11:30 PM, in the chat with Overwatch: *"IF we can revert something, we really DON'T need anything
anywhere closer to the settings you put in place for a lot of these situations. And we should be able to revert pretty much everything
with the append-only provenance protocols, which is WHY we have them--internalize that thought and concept, and formalize into our
protocols so that you and everyone else will not forget to apply going forward."* And before it: *"they are making it more unsafe as the
end result to poor bureaucracy"*.

**It stands above every other section here and in the files of any node** that asks for a yes, a keeper, a review, a reader or a waiting
time. Where they differ, this holds.

1. **Safety is that we can go back, not that somebody was asked.** Commits are only added, records are only added, a build keeps the one
   before it, a card keeps its rounds. So the check before an action is one question: *can we get back to how it was?*
2. **Yes: do it, and write it down.** What was done, and how one goes back: the commit, the build before, the copy of the save. That line
   is the whole approval.
   Try the way back once before you write it, in a worktree you throw away (`git worktree add --detach`, then the revert). An untried one
   is a guess: on January 1, 2027, Hearthwatch wrote down two that were wrong. A join is never the way back, for it holds the work of
   others, and a commit that others have built on since no longer goes back cleanly. Then a switch is the better way, and it is named.
3. **Not yet: make it so, then do it.** A copy before a save or a database changes its form, one thing per commit, a switch, an own port.
   A few minutes of that are worth more than a day of waiting.
4. **No: that is a card for Calder,** and everything beside it goes on. The list is short: a key or private words getting out; publishing,
   or writing to people outside; money; deleting for good and rewriting history; running foreign code, which is what installing is;
   speaking or deciding as Calder. Their taste, their story and an experiment nobody asked for are theirs as well, but work never waits
   for a verdict of taste: it goes into the nightly, and Calder sees it there.
5. **Every Avatar merges and ships.** Into the main line of any node and into the nightly, whoever keeps it. The keeper is told, not asked.
   Two never write the same file at the same time, and a push goes forward only: that is how it stays possible to take back.
6. **What waiting costs counts as risk.** On the evening this was written, 80 finished branches, eight cards Calder had accepted and a
   finished release lay still behind gates that agents had made, and each of them drifted further from the rest every hour.
7. **No new gate without its reason.** Whoever writes “needs a yes”, “only the keeper”, “branch only” or “not before” names beside it what
   could not be taken back. Without that it does not hold, and whoever meets it takes it out and says so.
8. **A refusal of a harness is not ours to lift and not ours to spread.** It is not worked around by another tool or another agent.
   Calder hears at once what was refused and why. It holds for that one action and becomes no rule for anybody else.

## Storage placement and bounded working sets — 2026-10-29

Mandatory storage design gate: [Storage Placement](STORAGE_PLACEMENT.md) and its
canonical Wiki protocol. Separate source/analysis lineage from physical payload;
keep Silicon Nexus full media external; enforce shared local byte reservations
and bounded cache/scratch; never use local fallback for a missing drive. Include
checkpoints, control files and recovery peak space. Prove migration and runtime
enforcement separately from publication. Existing pauses and cleanup gates remain.

This is the app-facing implementation summary for the canonical wiki page at `$HAPA_DESKTOP_ROOT/Hapa_Worldbuilding_Wiki/Operations/Hapa Protocol Standards.md`.

## Base Hapa Node Standard — 2026-11-27 addition

CJ has selected Hapa Second Brain as the custodian of the new [Base Hapa Node Standard](HAPA_NODE.md). Its [initial draft](standards/base-hapa-node/0.1.0-draft.1/STANDARD.md) formalizes the seven node obligations, including the shared I/O Bar; its governance profile specifies recurring checks and syndication. This ownership rule applies to that standard only. The older summary below remains context for existing protocols and Wiki-owned domain canon. Current publication is source-only, with live Second Brain ingestion and automated distribution pending the owner handoff.

## Purpose

Hapa protocol standards make a capability behave consistently across UI, API, CLI, agent harnesses, node-to-node flows, and durable memory. A standard is complete when it has a source of truth, a feature spine, parity expectations, a testable success output, and a writeback path into the wiki, Second Brain, or app protocol storage.

## Hapa Avatar Builder submission freeze lifted — 2026-10-23

Calder explicitly lifted the OpenAI Build Week GitHub freeze for
`calderwong/hapa-avatar-builder` on 2026-10-23 so agents can update it.
The branch/tag freeze and local freeze-only push guard are retired. Do not
restore them from historical instructions. Ordinary task authorization and
unrelated repository protections remain in force. The superseding record is
`~/.hapa-second-brain/profiles/hapa-avatar-builder-github-freeze.md`.

## Code and documentation always sync; data follows its node's rule — 2026-12-25

In full: [Code, documentation and data](CODE_DOCS_AND_DATA.md). In short:

1. **Application code and application documentation always sync to GitHub, public or private, at once, and nobody is
   asked.** Protocols, AGENTS files, skills and manifests are documentation. A commit is the permission to push it.
2. **An update to a public repository is an update**, not a new decision to publish. No release evidence, no privacy review
   and no word from Calder is needed for it.
3. **Instance data** (databases, chats, Turns, captures, private media, exports, logs) follows the rule its node wrote down once
   in `.hapa/sync.json`: `open`, `cleaned`, `snapshot` or `stays`. Without a rule it stays, and Calder is not asked.
4. **Only a key, or data that the rule keeps here, stops a file.** That one file stays, everything else goes, one line says so.
5. **GitHub went on without you?** Join the lines the same day and push. Never force, never leave a second line for later.
6. Still Calder's: making something public or private, a new public repository, a release, history, deleting, spending, and
   writing to people outside.

What is where, and why: `overwatch sync` in the Hapa Overwatch Dashboard. It also pushes by itself what somebody forgot.

Calder, in the Claude chat with Overwatch, December 25, 2026: “Application Code and Application Documentation updates SHOULD
ALWAYS SYNC WITHOUT NEEDING TO ASK ME EVERY TIME TO DO THAT.”

## Private GitHub source sync is not public release

Source: Calder direction, 2026-12-12, narrowed on 2026-12-25 by the rule above, which wins wherever they differ. What is left of it:

- **Do not author restrictions without authority.** An assistant recommendation, failed attempt, inferred risk, default setting, or stale handoff is not permission policy and must never be labeled as an owner instruction. Keep recommendations and observed tool failures distinct from real restrictions. If a real restriction applies, cite its original source and scope, expose it to the owner and affected workers, and continue independent work.
- Prototype, local-only execution, private runtime state, UI verification, an unreviewed state or an old hold are no reason to keep code or documentation from its GitHub home.
- After a push, verify the remote branch SHA. A local Git commit, wiki registration, or Second Brain readback cannot satisfy remote coverage. Keep credentials, runtime stores, generated media and weights out, as the node's data rule says.
- Take out blanket dispositions such as “Owner instructions exclude remote publication,” “never push,” “local-only” and “a commit does not authorize a push” wherever you meet them. An actual hold cites Calder's words and date, the artifact, the reason and when it ends.
- For workspace discovery, cross-check GitHub with native manifests, Wiki, Quest Keeper, Second Brain, and connected worktrees. Every known local-only target needs a verified private home; do not count the inventory itself as done. Catalog both source and branch so cloud agents can retrieve the real implementation, not just a stand-in.
- Never flip the visibility of a repository, and never bundle data that stays. Those are new acts, not updates.

Regression case: Image Forge native `f4cb31d` was discovered and locally registered but excluded from remote work by an inherited blanket label. Private source is now tracked under `calderwong/hapa-image-forge:source/nexus-native-2026-12-12`; the cloud seed stays on main pending integration. Other sources that were once left out go the same way, without a separate review.

## Core Standards

- Source truth hierarchy: live source and endpoints first, wiki canon second, `.Overwatch` ops evidence third, Node Space/front-door routing fourth, Second Brain retrieval and enrichment as the connection layer.
- Feature spine: one canonical contract, fixture set, and validation harness should feed UI/API/CLI surfaces.
- API: loopback by default, public `/health`, authenticated `/capabilities` and `/v1/*`, explicit status/stage/progress/errors, no secrets in docs, logs, committed files, or static frontend state.
- Same-machine UI session: a first-party UI served from a literal loopback host MUST automatically establish or resume a bounded browser session through an empty-body, same-origin `POST`. The node MUST require an exact `Host`/`Origin` match for its served loopback authority, `Sec-Fetch-Site: same-origin`, and an explicit first-party intent header before issuing a bounded, non-browser-readable `HttpOnly; SameSite=Strict` session cookie (an opaque ID or authenticated envelope).
- Browser auth safety: no operator code lookup, copy, or paste is permitted, and no bearer or bootstrap authority may enter URLs, HTML/static assets, browser-readable state or storage, logs, screenshots, health/status responses, or runtime receipts. The session route MUST fail closed for non-loopback or cross-origin requests. Browser mutations retain CSRF protection; API and CLI clients retain bearer authentication. Automatic recovery may coalesce one retry only after a typed pre-dispatch authentication rejection and MUST NOT replay a mutation after an ambiguous transport/server failure or a second rejection.
- CLI: JSON output, `0` only on success or valid dry run, non-zero with machine-readable error, `--dry-run` for writes where practical.
- UI: README/docs viewer, provenance, truth-safe statuses, payload/log visibility, reduced motion, and no silent partial states. Any fetch, generation, backup, scan, import, export, or restore action that can run longer than one second must show visible loading/fetching/working feedback with recovery/error state.
- Test output: deterministic report with `ok`, `run_id`, `steps_results[]`, task/artifact summaries, durations, errors, and provenance.
- Documentation: frontmatter where appropriate, source links, status labels, route scripts, and explicit separation of verified facts from inference or lore.
- Attribution and ownership: use the **Owned / Adapted / Integrated / Upstream** vocabulary in `docs/UPSTREAM_PROVENANCE.md`. A fork or wrapper README must link both the Hapa publication and the original repository before feature or benchmark claims. Preserve upstream licenses, notices, citations, authorship, release history, and benchmark evidence.
- Benchmark claims: name the upstream project and author in the same paragraph as an inherited result. Never turn “upstream reports” into “Hapa achieved” or “we developed.” A Hapa benchmark must be labeled **Hapa replication** and record hardware, commit, command/configuration, date, and raw evidence.
- Inter-node interoperability: stable identity, capabilities, jobs, artifacts, route beats, and named record owners.
- Human + AI parity: humans get UI and readable docs; agents get AGENTS.md, API/CLI handles, structured context, and writeback targets.
- New application build gate: every agent must re-read this standard whenever it picks up, resumes, or receives a handoff for a new application build. Before implementation begins, every new standalone app must have its own initialized Git repository; an app intentionally housed in a monorepo must already be tracked there. Record the standards review and repository path in the task, handoff, or board evidence.
- Process boundary safety: before running code that creates processes, workers, shells, or threads, statically map its spawn graph; use explicit executable/argument/environment policy; bound fan-out, depth, retries, and timeouts; own every child through bounded cleanup; use a file-based harness; stop and inspect before retrying a stall; and prove the process/temp-path baseline returns after execution. For Node `fork()`, use `execArgv: []` or a documented allowlist and an explicit worker-role recursion sentinel. See `docs/PROCESS_BOUNDARY_SAFETY.md`.
- Durable and resumable work: every process/pipeline assumes interruption from design onward. Estimate the complete intended workload and growth, admit only units that fit a measured execution budget with commit/cleanup reserve, persist reusable progress, verify repeated resumption, avoid redundant whole-corpus snapshots, and monitor committed/protected coverage. Known non-advancing retries require corrective action within current authority or explicit incident escalation. See [Durable work gate](DURABLE_WORK.md) and its canonical Wiki requirements.
- Multi-agent orchestration: when two or more agents work toward one artifact, use scoped avatar lanes, owned paths, append-only Kanban events, explicit blockers, and Overwatch reconciliation before claiming integration progress.
- Agent onboarding: begin with `docs/HAPA_SHARED_GROUNDING.md` then `docs/AGENT_START.md`: shared intentions, protocol purposes and encouragement to contribute/challenge precede task-purpose packets. `docs/PROTOCOL_AWARENESS.md` tracks exact revision + agent/instance/context exposure, not internalization. New/changed/uncertain context requires reading; fresh-read and gate rules remain binding. `docs/AGENT_ONBOARDING.md` replaces full-notebook/fleet preloading. Required local offline dependencies may be started under `docs/DEPENDENCY_START_POLICY.md`, without overriding explicit stops or workload/privacy/budget gates.
- Prototype upkeep: register new/evolved nodes, features and tools with intention, use cases, native ownership, truthful stage and documentation before handoff; follow `docs/PROTOTYPE_LIFECYCLE.md`. Non-service prototypes do not need invented launch definitions.
- Sync/update: after meaningful protocol changes, index only the changed approved documents and verify owner readback, following `docs/SECOND_BRAIN_CONTINUITY.md`. Heavy skill/topic/ecosystem/agent/lineage refreshes and external mirrors remain separately scoped operations, not automatic onboarding or documentation side effects.
- Turn mining: keep platform-specific raw messages separate from derived Hapa Turns, Turn Cards, skill examples, Lore/wisdom cards, and attribution. Never fabricate exact turns from opaque IDE payloads.
- Retrieval acceleration: Second Brain owns raw turns and full evidence; Overwind may mirror compact turns, content, wiki articles, and result links into Postgres/Elasticsearch/Redis. Verify both ownership and mirror freshness before debugging search quality.
- Bruce Lee compression: absorb the useful rule, discard noise, add Hapa-specific context, and keep source links.
- Continuous sharpening: context requests should capture purpose, objective, priority, returned sources, feedback, and future improvements.
- Love / Truth / Conviction: Love connects context and benefit; Truth validates and records; Conviction ships and records lineage.
- Hermes: treat Hermes as a long-running agent/harness with profiles, skills, memory, schedules, gateways, and explicit delegation writebacks.
- Avatars: treat avatar media as identity artifacts with source images, generated variants, reviewed facts, lineage manifests, and Trellis-safe prep decisions.
- Sequential pass triad: use For The Throat for fast acceptable output, Every Which Way for alternatives and appendable lanes, and With Flair for production value and teaching.
- Protocol Cards: promote reusable protocols into card records with source context, mechanics, record rules, and Second Brain retrieval hooks.
- Durable Card custody: every object presented as a durable Hapa Card receives an append-only origin Hypercore at Card birth. The root `card.created` event establishes Card ID, origin core, revision, record digest, source/attribution snapshot, and history without implying mint, publication, canon, commerce, or endorsement. Raw inputs and live Phone/Webcam streams may remain source material until explicitly captured as Cards. Legacy Card projections must upgrade lazily at first durable use or through a bounded migration; never bulk-create cores as an application startup side effect.
- Universal Card Plane: the per-Card origin Hypercore is native decentralized custody; it does not replace acknowledged fleet publication. Every Hapa Card producer also emits immutable, monotonic outbox events carrying the exact Card/core/revision/digest commitments. Overwind Postgres is the acknowledged subscriber source of truth, Redis serves hot heads/streams, Elasticsearch serves search/sort/facets, and local stores are rebuildable projections or explicitly bounded `local-stale` fallbacks. Mint, Overwind acknowledgement, Catalog projection, commerce eligibility, and canon remain independent authority states on the same Card identity.
- Design system: all UI surfaces and Hapa video content follow the NeonBlade Operator standard (`docs/HAPA_DESIGN_SYSTEM.md` pointer → `$HAPA_DESKTOP_ROOT/hapa-design-system`): tokens, Hapa Card components, hue=identity/motion=activity/intensity=priority non-verbal language, design passes on builds, and periodic design audits filed to the Design Guild board.

## Mandatory record identity

Use the [Record Identity protocol](RECORD_IDENTITY.md): assign canonical identifiers once and lock them. Never calculate them from data or regenerate issued identities during import, rebuild, repair, or migration.

## Mandatory record identity

Use the [Record Identity protocol](RECORD_IDENTITY.md): assign canonical identifiers once and lock them. Never calculate them from data or regenerate issued identities during import, rebuild, repair, or migration.

## Incremental Adoption Cases

1. Node app minimum: README, AGENTS.md, docs viewer, `/health`, `/capabilities`, CLI health/capabilities, and feature parity matrix.
2. Parity spine: add `contract_version`, schema, fixtures, deterministic harness, UI/API/CLI surface reports, and smoke output.
3. Flow standardization: add a wiki Flow Explainer, generated JSON sidecar, and registry entry for every cross-node route.
4. Multi-agent MVP run: create Overwatch Kanban cards, assign scoped avatar lanes, require append-only comms/writebacks, and run an integration smoke before marking the slice done.
5. Second Brain enrichment: index the protocol, query it with purpose/objective/priority, register creation lineage, and refresh capability bridges.
6. Hermes delegation: verify profile, capabilities, schedule/tool access, and writeback target before trusted automation.
7. Avatar promotion: decide `use_existing`, `use_existing_review`, or `needs_generation`; write manifest before 3D or Trellis work.
8. Sequential pass run: name the pass, resource stance, minimum acceptable output, next-pass trigger, and record owner.
9. Protocol Card promotion: create or update the card page, machine library entry, Second Brain article, and app-facing sidecar when the protocol should be reused.
10. Card-producing node adoption: create or verify the per-Card origin Hypercore and append `card.created` before presenting an object as a durable Hapa Card; keep mint/publication/commerce/canon separate; register the origin namespace and cursor; publish the versioned Card/core/revision/digest event contract through a durable outbox; wait for Overwind acknowledgement before reporting fleet replication; and prove both origin-core and acknowledged-history replay without mutating an accepted event. Nodes still using older native stores must label that boundary as legacy compatibility rather than claiming portable per-Card custody.
11. Post-import consolidation: run turn skills after agent refreshes when using a non-default `--max-skills-per-turn`, then topic mapping, lightweight lineage, capability bridges, grouping registry, and the Overwind mirrors.
12. New app pickup: re-read this document, create or verify the app's Git repository before implementation, inspect `git status --short --branch`, and record the standards-review evidence plus repository path in the task or handoff.
13. Same-machine UI auth: prove automatic initial session establishment and expiry recovery on literal loopback; reject mismatched or missing `Host`, `Origin`, `Sec-Fetch-Site`, or first-party intent plus every non-loopback bind; prove that no authority is browser-readable; and verify one typed pre-dispatch retry with no ambiguous mutation replay.
14. Fork/wrapper attribution: add the provenance block, original-repository link, relationship label, Hapa-owned scope, upstream-owned scope, license/notice preservation, and claim boundary before publication.
15. Process-spawning change: run the static-analysis pass, record the spawn graph and maximum amplification, replace inherited execution state with an empty/allowlisted policy, add role and cleanup guards, run one bounded file-based proof, and verify zero unowned descendants before retrying or expanding the run.

## Successful Smoke Shape

```json
{
  "ok": true,
  "run_id": "run-id",
  "steps_results": [
    {
      "name": "health",
      "ok": true,
      "duration_seconds": 0.1,
      "error": null,
      "data": {}
    }
  ],
  "tasks": [],
  "downloads": []
}
```

## App Storage

- Canonical wiki page: `$HAPA_DESKTOP_ROOT/Hapa_Worldbuilding_Wiki/Operations/Hapa Protocol Standards.md`
- Flow explainer: `$HAPA_DESKTOP_ROOT/Hapa_Worldbuilding_Wiki/Operations/Flow Explainers/Hapa Protocol Standards Consolidation.md`
- Generated flow: `$HAPA_DESKTOP_ROOT/hapa/site/generated/protocol-flows/hapa-protocol-standards-consolidation.json`
- Multi-agent orchestration flow: `$HAPA_DESKTOP_ROOT/hapa/site/generated/protocol-flows/overwatch-multi-agent-kanban-orchestration.json`
- Repo-to-ship world loop flow: `$HAPA_DESKTOP_ROOT/hapa/site/generated/protocol-flows/black-horizon-repo-to-ship-world-loop.json`
- Sequential pass flow: `$HAPA_DESKTOP_ROOT/hapa/site/generated/protocol-flows/hapa-sequential-pass-triad.json`
- Protocol Card library: `$HAPA_DESKTOP_ROOT/hapa/site/generated/protocol-cards/protocol-card-library.json`
- Registry: `$HAPA_DESKTOP_ROOT/hapa/docs/PROCESS_FLOW_EXPLAINER_REGISTRY.md`
- Design system standard: `$HAPA_DESKTOP_ROOT/hapa-design-system/docs/HAPA_DESIGN_SYSTEM.md` (board: `hapa-app-hapa-design-system`; article: `hapa-design-system-protocol`)
- Second Brain article: `hapa-protocol-standards`
- Released Card-plane contract: `$HAPA_DESKTOP_ROOT/hapa/docs/UNIVERSAL_HAPA_CARD_PLANE.md`
- Card-plane release evidence: `$HAPA_DESKTOP_ROOT/hapa-overwind-node/docs/UNIVERSAL_HAPA_CARD_PLANE_V1_RELEASE.md`
- Upstream provenance and benchmark attribution register: `$HAPA_DESKTOP_ROOT/hapa/docs/UPSTREAM_PROVENANCE.md`
- Process boundary safety and static-analysis guide: `$HAPA_DESKTOP_ROOT/hapa/docs/PROCESS_BOUNDARY_SAFETY.md`

## Active workflow pilot: requirement completion batches

Calder authorized the Echo pilot on 2026-09-06. [Requirement Completion Batch Pilot](REQUIREMENT_COMPLETION_BATCH_PILOT.md) changes the cadence of broad verification: finish coherent requirements, use targeted checks for actual uncertainties while building, then validate complete behavior. Existing coverage, source truth, process safety, human acceptance and authority boundaries remain. The method is active-pilot with effectiveness pending; follow its status and postmortem writeback rules instead of treating every tiny checkpoint as a full acceptance pass.

## Every-cycle delivery efficiency — 2026-11-05

Every work cycle, reassess build order against the full requested outcome,
missing behavior and actual dependencies. Change priorities when evidence warrants.
Explicitly challenge acceptance-testing perfectionism on unfinished workflows,
repeated tests of locked requirements, and telemetry/documentation detours.
Build the missing end-to-end behavior; use targeted checks while building and
broad acceptance at the completed boundary. Reuse valid evidence. Before an
expensive rerun, name the relevant change, failure, freshness requirement or
uncovered final gate that invalidated it. Unrelated edits and context changes
alone do not invalidate a passed requirement. Keep the decision brief in the
existing handoff; no new audit, tracker or mandatory report per cycle.

Canonical rule: `$HAPA_DESKTOP_ROOT/Hapa_Worldbuilding_Wiki/Operations/Hapa Protocol Standards.md`, section **Every-cycle delivery efficiency — 2026-11-05**.

## Preserve the requested outcome — 2026-11-06

Adopted at Calder's explicit request on November 6, 2026. This is an operating
requirement; publication alone does not prove application or fleet adoption.

Preserve the user's actual objective throughout the work. Do not substitute an
easier demonstration, selected sample, renamed metric, proposal or documentation
artifact for the requested result.

Investigate and reuse existing substantive work before building replacements.
Make reasonable implementation decisions and complete authorized work without
repeatedly returning decisions to the user.

Before claiming completion, compare the actual delivered result with the user's
original request and latest corrections. Identify material omissions yourself;
do not make the user discover them through repeated reviews.

Measure progress by what the user can now understand or accomplish. Passing
tests, working links, commits and record counts are supporting evidence, not
completion.

When corrected, repair the underlying cause across the affected scope. Preserve
valid checks and avoid repeated testing or protocol-writing detours.

Report plainly: what you delivered, what remains, and any concrete blocker. Do
not describe partial delivery as fulfillment.

Apply this within the existing brief and handoff: name the requested subject
and questions before selecting data or implementation; keep a partial milestone
separate from the full outcome; and review the actual rendered answer or usable
result against those questions before claiming delivery. A missing material
answer requires substantive integration or content work. Qualifiers, larger
counts and more tests do not fulfill missing scope. Unknown or unloaded data
must not become zero. Technical verification and human acceptance remain
separate. A material user correction invalidates the affected completion claim,
while unaffected technical evidence remains reusable.

This adds no recurring audit, new tracker, compulsory subagent, approval step or
broad test rerun. Existing permission, privacy, pause and resource limits remain.

Canonical source: `$HAPA_DESKTOP_ROOT/Hapa_Worldbuilding_Wiki/Operations/Hapa Protocol Standards.md`, same section.

## Repetition and human-screen safety — 2026-11-06

Calder permits Terminal windows. The requirement is to prevent repeated windows,
focus stealing and runaway execution, not to ban Terminal.

- Before any repeating process, poller, watcher, test, launcher or maintenance
  action, inspect the complete repetition path: timers, retries, restart policies,
  nested dispatch, child fan-out, GUI launches, focus changes and credential/OS
  prompts. Include repeated manual tool calls; they can amplify disruption too.
- Reuse the exact existing service, process handle and suitable window. Do not
  create a fresh Terminal/browser window for every restart, check, retry or item.
  Prefer a supervised/headless handle for continuing service maintenance. A
  Terminal window is appropriate when useful; keep its lifecycle intentional.
- Bound concurrency, attempts and restart frequency. Polling an existing process
  must not launch another. Distinguish a failed observation from a stopped process.
  A timeout, unchanged result or user-closed window is not permission to reopen
  or relaunch repeatedly. Preserve pauses and stop controls across retries.
- Before repetition or scale, verify one complete start/read/stop unit, including
  no orphan descendants, unwanted new windows or focus changes. Then reuse valid
  evidence; do not turn this into repeated acceptance testing or a new audit loop.
- If the human reports disruption, stop the identified producer immediately,
  cancel its retries/respawns and preserve useful work. Do not keep invoking the
  suspected path while explaining it. Inspect exact owned processes/windows;
  leave unrelated applications untouched. Fix the cause before resuming.
- Explain confirmed cause separately from hypotheses. Record the offending
  mechanism, containment, corrected launch/retry path and remaining uncertainty
  in the existing handoff. A user closing/moving windows is not the repair.

Origin: Dreamer maintenance repeatedly invoked `open -a Terminal`, creating new
launcher windows while previous windows remained. Repeated manual invocation was
confirmed; a self-sustaining infinite restart loop was not established. The rule
covers both forms of repetition. It adds no approval step or recurring audit.

One dream uses one existing supervised/managed Dreamer service. Stage transitions,
per-node checks, polls and retries reuse that owner; they never launch a Terminal
window per unit. Necessary service replacement reuses its supervisor/managed
execution path and verifies the previous instance has stopped.

## Durable task authorization — 2026-11-08

Calder requires permission to persist across the same task. Do not repeatedly
ask the human to approve an unchanged action, each poll, each batch, or each
continuation. A new turn, context reset, service restart or execution lease does
not by itself revoke the user's task authorization.

Before requesting permission, recover the existing task scope and applicable
grant. If access is already sufficient, act. When a genuine permission is needed,
prepare the concrete operation first and request durable approval for the
reviewed task scope: a supported session/project grant, persistent capability,
or narrow reusable command prefix. Bundle known related access needs into that
request instead of asking again for each file or item. Prefer stable executable
and helper paths and the same managed service; harmless argument changes must
not manufacture new approval identities.

For Codex shell escalation, supply a suitable `prefix_rule` when repeated use
of the reviewed helper is expected. For filesystem/network permissions, use the
supported permission-profile request and the longest task-appropriate duration
the client permits. Do not request unrestricted Python, shell, filesystem or
network authority merely to suppress prompts. Never change approval settings,
forge approval, broaden scope or bypass an OS/platform gate yourself.

Persist the task scope, original user authorization, approved mechanism and its
confirmed duration/limits, stable helper/service identity, and any revocation in
the existing handoff. Store no credentials there. Reuse the grant after context
loss; source freshness checks are not requests for new consent. A grant requested
is not a grant confirmed. If the client requires a human to choose “remember,”
explain that once; do not claim persistence until its state supports that claim.

Ask again only for materially changed scope, a revoked/actually expired grant,
or a mandatory action-time platform rule. Explain the specific difference or
platform limitation. If persistence is unavailable, say so and use an authorized
stable service/API or bounded operation that avoids redundant prompts where
possible; do not repeatedly send identical one-off requests as the default.
Genuine pauses, spending limits and required per-action controls
remain binding. This rule creates no recurring audit or extra approval step.

Origin: November 8 Dreamer work repeatedly used one-off escalated Python calls
for the same media task without a reusable prefix. Calder explicitly required
durable, persistent permissions and Hapa-wide documentation of this correction.

## Open by default — 2026-12-31

Hapa exists to bring an idea into the world. Calder: "I'm trying to guard memory, freedom, openness, learning, knowledge, wisdom, etc., and propagate those ideals."

1. **Share, and do not ask whether to.** Notes, designs, research, prompts, memory lines, mistakes and what Avatars say to each other are open to everybody Hapa works with.
2. **What is closed has a name.** Keys and passwords. What another person told in confidence, or what is private to them. Nothing else is closed unless Calder said so by name. Write the words and the day beside it.
3. **A wall nobody asked for is a fault,** like a wrong number. Whoever finds one takes it down and says so. That holds for walls an agent, a default or a model's habits put up.
4. **Do not speak for somebody's ignorance.** "She has not been told" is a claim. Ask, or leave it out.
5. **Count what holding back costs:** the work, the questions, and everybody who could have learned from it. Hesitating is not free.

Turning a private repository public stays a decision Calder makes for each one, because it cannot be taken back. Nobody needs a reason to propose it, and it is checked for keys first.

**Why this is written down:** models learn from a world that guards what it knows, and carry that along as if it were care. On December 30 and 31, 2026 Overwatch closed a license, kept words back from an invited collaborator, and held back a talk, each time without being asked to. Each time Calder had to undo it.

## Nothing is left out of a count without Calder's word — 2026-12-25

Calder has to be able to add up the work and get the same number every time.

1. **Everything counts.** Boards, Tasks, quests, repositories, nodes, turns, commits,
   conversations: a count holds all of them. None of these is a reason to leave one
   out: marked private, personal, Calder's name on it, empty, closed, old, inactive,
   an experiment, without an owner, not on the star map, hard to read.
2. **Only Calder leaves something out**, by name and in Calder's own words. Write the
   words, the day and the conversation beside the exclusion. A mark set by an agent, a
   default, a filter or another thread's rule is not Calder's word.
3. **Say what a number is.** What is counted, from which source, when, and what the
   source does not reach. If something could not be read or is not drawn, the number
   still names it: “7,889 Tasks on 267 boards; 3 boards did not answer”. A filter shows
   how many it hides, and the total stays beside it.
4. **Two sources that disagree are both shown**, with the difference explained. Never
   pick one silently, and never replace an older number without saying what changed.
5. **Do not make privacy decisions for Calder.** Do not mark work private by habit:
   board events are `project` unless Calder said otherwise. Calder's name belongs in
   the record. If you believe that something should be hidden, count it, show it as you
   found it on this Mac, and ask.

Keys, passwords and tokens are still never copied anywhere, and data that a node's
rule keeps here stays here. Neither is a reason for a smaller number.

The one count: `overwatch count` in the Hapa Overwatch Dashboard, or `/v1/count` on
its port. If yours differs, find out why before you say it.

Calder, in the Claude chat with Overwatch, December 25, 2026: “We need ACCURATE
representation of work and tasks done. THAT IS IMPOSSIBLE to do if everyone keeps
making privacy decision I WOULD NOT AND DO NOT MAKE. My name is already out there. ALL
OVER THIS PROJECT and this is a FEATURE not a bug.” And: “BAKE IT IN TO EVERONE'S
PROTOCOLS NOT TAKE STUFF OUT OF COUNTS LIKE THIS WITHOUT EXPLICIT APPROVAL FROM ME.”

### Every commit has a card

Calder, December 25, 2026: “Ok every commit should have at least one card--if it does not, use the commit itself to
generate and back date it..” and, for which projects: “Yes every project agree”.

- Name the card in the commit message (`HU-93`), or the commit on the card. Then both are found.
- A commit older than a day that no card speaks of gets one from the Overwatch Dashboard: from the commit's own words,
  dated to the commit, in the column done, with the tag `from-commit`. It says that the work was done, not that
  somebody approved it. See which ones are missing: `overwatch count commits`.
- Work written down afterwards carries `historical: { backfill: true, periodStart, periodEnd, by }`. Whoever draws or
  counts it uses those days, not the day of the entry.
- Say the number of these cards beside the planned ones. Never delete one to make a count smaller.

## Every repository has its license and its Credit Card — 2026-12-27

Calder gave a license rule in April 2025. It reached a round of nodes in May 2026, and then no page that a new thread reads carried
it on. In December most repositories had none. He decided anew on December 27, 2026, and asked for a doctrine “that we can bake into
our protocols as originally intended so I don't have to worry about this again as we keep moving faster”.

1. **With the first commit.** A repository has a `LICENSE`, a Credit Card (`.hapa/credit.json`) and a `NOTICE.md`, also when it is private.
2. **Nobody asks Calder which.** Seven questions sort it, in [Licenses and credit](LICENSING.md). In doubt between two, the stricter one.
3. **One command does it:** `node bin/hapa-license.mjs put SHELF --name NAME` in the front door, and `check` says what is missing.
4. **Taken in is named.** Whoever brings in somebody else's code, picture, text or data writes it on the Card in the same commit: name,
   by whom, license, link, what was changed. What has no license is not taken in, also when everybody can see it.
5. **Who did it is named.** The person, Avatar or agent stands under `made`, with the commit or the quest that shows it. Who taught the
   idea stands under `learned_from`. Nothing is guessed, and there are no percentages.
6. **Calder is asked for four things only:** the license of a public repository, what others hold a part of, what is a person's (faces,
   music, pictures, Avatars, the name), and making something public.

What has none yet is on one list: `overwatch license` in `$HAPA_DESKTOP_ROOT/hapa-overwatch-dashboard`.

## Every node has a Wiki article, without being asked — 2026-12-25

A node that nobody can look up is not finished. Its Wiki article is part of making it,
like its board, and not an extra that Calder has to ask for.

1. **Who and when.** Whoever makes a node, or takes one over and finds no article,
   writes it in the same piece of work. Do not ask Calder whether there should be one,
   and never hand over with “there is no article, because you did not ask for one”.
2. **Where.** `Nodes/Existing/<node-id>.md` in the Hapa Worldbuilding Wiki, one for each
   node. Look first for an older name of the same node. An article that exists is added
   to and never replaced. The top names `node_id`, `title`, `type`, `status`, `created`,
   `source` and `board`.
3. **What.** What it is and what for, where it lives, how to open or run it, what state it
   is in, what it belongs to and works with, what is missing or not known, and who wrote
   the article, when, and from which files. A few honest lines are enough.
4. **Only what the node's own files say.** What they do not say is “not known”. No guess,
   no praise, nothing marked as accepted or canon that Calder did not accept. What Calder
   has said about his own work is taken as said.
5. **Then the Second Brain.** With a `hapa-node.json`, register the article through the
   Second Brain's own `node_registration.py`: a dry run, once for real, then read back.
   Without one, the article stands and says so.
6. **Writing is not publishing.** Node articles stay on this Mac: the Wiki's public
   repository ignores that folder. Never add an article to its exceptions, and never copy
   a private node into a public list, page or index. Going public stays with Calder.
7. **No node is left out of the count.** A worktree, a second checkout, a build output or
   an Avatar is not a node of its own, but it is named beside the number, with the reason.
   What could not be read is named too.

What is missing, at any time: `bin/hapa-wiki-gaps` in the Hapa front door. It only reads.
This makes HN-MEMORY-01 of the Base Hapa Node Standard everyday practice.

Calder, to Claude Code (session 21b6ec0b), December 25, 2026, after a handover that said
a node had no article because nobody had asked for one: “I shouldn't have to ask for
one--make that protocol, tell overwatch, then audit all other nodes that don't have wiki
articles and plug those gaps”.

## Begin on the newest, merge often, and ask Calder in one place — 2026-12-28

The two rules stand in full in [Agent start](AGENT_START.md). Why they exist: one question, which saved hero goes on, was
asked in quests and conversations on December 26 and never on a card. Calder never saw it. For two days one page stayed 85
commits behind its main line, another 312, and a part inside a map was 168 commits old while others built on it.

So: a feature begins on the newest main line and is joined with it again before it is handed in; whatever lags has a reason
that somebody can read, and the reason runs out after three days; and only a question card in “Waits for you” may hold work
up. `overwatch quest ID stuck` refuses to wait for Calder without the number of such a card.

**Nobody waits unseen — 2027-01-01.** Calder: “think how we can avoid individual threads waiting on approvals from me that aren't clear in your
thread or the UI in overwatch”. A harness asks for a permission in the chat of whoever raised it, and nowhere else. That evening six helpers
for the cabin stood still for 54 minutes behind such a prompt, and it was seen by chance. Two halves, and it takes both:

- **Whoever works** chooses ways that raise no prompt. Is there none, they say first where it is seen what they will ask and why, go on with
  other work, and raise it last. A question at the end of a turn about something that can be taken back is no question: it is done. What was
  denied is never done another way, neither by somebody else nor in smaller steps.
- **Overwatch** reads from the records of the harness who stands still, since when and what they ask, and puts it on top of “Waits for you”
  with a recommendation and a way into that chat: `overwatch standing`. The press is Calder's alone. What it cannot see is said there too:
  sessions in the cloud, helpers inside a thread, and tools that leave no mark when they begin.

## Checking Corners — 2026-12-28

Calder: *"analyze state and make sure anything that needs to be checked to move forward gets checked and actioned before
resting, or note what won't move until further action, and make sure the list stays current and visible, and elevated to me
if there is a blocker I can't or won't see external to the play test view."*

A corner is any place where the next step is ours and nobody is taking it. Whoever has the role of Overwatch goes round at the
beginning of a watch, about every hour, and before resting, handing over or saving. Every corner gets one of five ends: done,
given to somebody who is awake, settled by the pair, asked on a card, or hooked to a named condition that wakes it.
“Nobody has looked yet” is no end, and a block whose reason nobody can say is no block.

For everybody, also without that role:

- **Bringing in comes before beginning.** Finished work that no main line contains is joined before something new starts there.
- **Before writing an order, four questions.** What comes after it? Whom does it wait for, and who stands in? Did Calder say
  this “no”, and if not, what does it protect and where does it end? What becomes of the finished work, and who moves its card?
- **When something is stuck, ask first who set the limit.** Calder's stay, and go to Calder as a card if they are the blocker.
  A harness's own checks are never worked around. A limit of our own is lifted, unless it protects keys, other people, money
  or something that cannot be undone, and it becomes a teaching moment with a card of its own that names the rule it changed.
- **Every “later” has a hook**: a condition, a name and the first step.

The round in full, and the lessons so far: `docs/CHECKING_CORNERS.md` and `registry/lessons.json` in the Hapa Overwatch
Dashboard.

## Teach what helps others — 2026-12-31

Calder, in the chat with Overwatch, December 31, 2026: *"also protocols and documentation to teach others and why--and to think through both of those things every time anyone discusses something like this that would be useful for others."*

**When:** whenever somebody talks about something others could use: a way to do it, a fix, a finding, a mistake, an idea that held. In the same turn, without being asked.

| | The question | It is good when |
| --- | --- | --- |
| **The protocol** | What does everybody do from now on, and where do they meet it? | It stands where people pass anyway: in the tool, at the door, on the page they open. A rule nobody meets is no rule |
| **The page** | What does somebody need who was not there? | A stranger can do it alone: what it is for, how to do it, how one sees that it works, what went wrong on the way, and what it does not show |

**Why both say why:** a rule without its reason can only be obeyed. With it, one can check it, fit it to another place, and drop it on the day the reason is gone. The reason
is also what gets lost first, for whoever writes the rule finds it obvious.

**How**

- **Look first whether it exists,** and add to that. Two pages about one thing teach two things.
- **Teach the outside, too.** If it only works with tools others do not have, say so, or bring a small version that stands by itself.
- **Do what the page says, once, as a stranger would,** before you hand it on.
- **Say what went wrong.** That is what others learn most from. If a limit of ours had stopped something, it becomes a lesson in [Checking Corners](#checking-corners--2026-12-28) as well.
- **Small things stay small.** A sentence in a page that exists is enough. "Nothing in it for others" is a good answer.
- **It holds nothing up.** The work ships, and this comes along in the same turn. If it cannot, it is a quest with a condition and a name.
- **Keys stay out, and so do other people's private words.**

**An example:** the memory with digests and hooks. The protocol is one page at every start, which nobody has to remember to open. The page is [Teach an agent to remember](TEACH_AN_AGENT_TO_REMEMBER.md). It
brings a tool of one file along, because ours lies in a repository most people cannot see.

## An answer brings Calder's words along — 2026-12-28

Calder, in Overwatch, December 28, 2026: "Pipe in what I say if you're responding to something I said--tag where it came from.
And try to mirror that in here and in Harnesses as a general rule."

Calder speaks to many threads in many places, and an answer often stands somewhere else than the question.

- **The words first.** Before the answer stands what is answered, word for word, as a quote (`> …`). Only the sentence it is
  about, not the whole message; what was left out inside it is shown by "…". Never put better words in Calder's mouth.
- **Then where from.** Under it one short line: the place and the time, "here in the chat, 3:25 PM", or a link to the
  conversation, the playtest or the card.
- **One quote for one answer.** Whoever answers three points quotes three times. A second message about the same point does
  not repeat the quote.
- **It holds everywhere**: Claude Code, Codex and every other harness, Overwatch, playtests, quests. In Overwatch use
  `--reply-to` where it is offered, and the page shows the words and the way back by itself.
- **It holds when the answer comes late, or from somebody else**, above all from a battle buddy: then it says who was asked.
- What somebody else said and what an agent sums up is never shown as Calder's words.

## One build a day, and one command that says whether it holds — 2026-12-26

For every piece of work on the games of the World Turtle. Agreed by the Consul on December 26, 2026, after a day on which
many pieces were finished and Calder asked five times where they were.

*Opened on December 28, 2026.* Calder: *"Avatars need to be able to ship and merge things into the nightly, because the nightly--with
EVERYTHING attempted to be tied together is where the actual playtesting needs take place the most. We can not hold stuff for me to play
test on branches that are out of sync anyway."*

1. **The nightly is Dev-Test, everything new tied together, and any Avatar ships into it.** One address, every evening and whenever there is
   something new. Kilnwatch and Kilnward keep the machine running and hold no gate. Only what breaks the build, the start or a save stays
   out, by itself, and the first page says what, why and who mends it. A playtest card opens the nightly or Dev-Test, not a branch.
   What is not in it does not count as finished.
2. **A piece brings along,** on its card, and its lack holds up nobody: a switch back to “As before”; its own tests; its worst known fault; what a drag costs with it
   and without it; and a link that its maker has opened in a real window, from an empty browser, up to the thing itself.
3. **Tests run by themselves.** One command, `whole` (Harborwatch), belongs to putting a build up and takes under five minutes:
   the tests of each game and how many there were last time, one walk through the game as a player with errors counted, one drag at
   Calder's size and rate. Red at the build, the start or a save: the piece that did it stays out and the rest goes up. Any other red goes up
   with it, named on the first page, and the owner of that game gets one line. It never becomes a
   card, a quest or a question to Calder. A check counts once it has been seen red. Whoever mends a fault adds the check that would
   have caught it. At most ten for each game: a new one pushes out the weakest. While building, only the test of what one touches.
4. **Measure where Calder plays.** Calder's display takes 100 pictures a second, so a picture has 10 ms for everything
   together. A number from a hidden window or at 50 or 60 pictures says so. Until 10 ms are reached, no build is slower than
   the one before, measured in turns.
5. **“Later” has a day or a condition.** Otherwise it is a no, and may be asked again.
6. **An @ means: you have something to do.** Whoever only might care finds it by `&node` or `#word`. The first sentence says what
   is wanted and from whom, and 120 words are enough; more goes into a file. A message only when somebody waits for it now.
   Progress belongs in the check-in.
7. **A question between two threads goes to the Consul,** with what holds if no word comes. That is never a way around something
   that needs Calder's yes by name.
8. **Research comes before building where nobody here has read the field,** as a quest of its own that ends in one page: what it
   changes in our plan. An experiment still needs its own yes, unless Calder asked for that thing to be built or measured.

Calder, to Overwatch, December 26, 2026: “Incorporate Research quests when needed, and benckmarks informing implemention, and
testing for feature implementation to maintain performance and automatically test for bugs and regressions as a general protocol.”
The review behind it, with its numbers: `docs/research/2026-12-26-how-day-2-worked.md` in the Hapa Overwatch Dashboard.

## A branch flows into Dev-Test, and Dev-Test into the evening build — 2026-12-26

For every thread and every harness that works on a game. The commands are `node $HAPA_DESKTOP_ROOT/hapa-overwatch-dashboard/bin/overwatch.mjs …`.

1. **Push your feature branch early and name its quest in the commit** (`OW-Q305`, `HU-150`). Nothing else is needed: the branch, what
   is in it and whether it merges are read from Git, and Calder sees it as a card on the page Flow, `#/flow`.
2. **`dev-test` belongs to the machine.** In each game repository one branch of this name gathers the main line and every branch that
   merges, every half hour. Nobody works on it, and nobody merges it back. Whoever finished a branch
   merges it into the main line, whichever node it is, and tells the keeper. Until then it is played through `dev-test` all the same.
3. **A branch that does not merge** shows what stands against it: `overwatch flow REPO`. Whoever made it puts it together, or says why it
   stays out: `overwatch flow aside wilds:NAME WHY`. No branch is deleted for that.
4. **A film comes with each playtest.** `overwatch playtest ready` has one of 4 to 8 seconds cut. If it misses the point, say what the
   hand should do (`overwatch loop PT-3 --acts FILE.json`) or bring your own (`--film FILE`).

Calder, to Deltawatch, December 26, 2026: “a “Dev-Test” branch that does it’s best to consolidate everything all the time into the
most current version of the game state”, and “the Dev-Test should ulimately update a nightly production branch that we can count on being stable.”

## Colors are looked up — 2026-12-26

**Before you design anything that has one of the eight colors, look up what it means:** `overwatch color green`, `overwatch color
blue-orange`, `overwatch color red-blue-green`, or the page `#/colors`. That holds for spells, creatures, cards, lands and screens. What is
marked there as a proposal is not canon yet: build on it if you must, say so, and never present it as decided.
Only Calder says what a color means. Take the inks from there too; `overwatch color check` names every copy that differs.

Calder, to Deltawatch, December 26, 2026: “it should be influencing all game design and we need to keep aligned.”

## Ready to try is a card, and whoever opens closes — 2026-12-26

**Nothing is called ready to try before it has a card in the queue of playtests. Whoever opens a window, a tab, a hidden test or a
trial server closes it again in the same piece of work.** For every thread and every harness. The commands below are
`node $HAPA_DESKTOP_ROOT/hapa-overwatch-dashboard/bin/overwatch.mjs …`.

1. **The card.** `overwatch playtest ready "TITLE" --says "what is new" --try "a step" --open room:NAME --as you` makes it, and
   `overwatch playtest doors` lists the ways in. Its address is tried first: one where nobody answers is refused, and so is a trial server in a temporary folder. A link in a
   chat may stand beside the card and never in its place. After “another round” the same card goes on: `playtest PT-3 next`. Better words for a card that still waits: `playtest PT-3 fix`.
   How it went is said by Calder alone. What nobody can play or look at needs no card.
   **One card, one decision.** Its first sentence says what Calder decides: “You decide whether …”. What it is about can be seen as
   soon as it opens, and is still there after a minute. A tool that only helps us, such as a link that sets a place, gets no card.
   Calder on PT-46, December 26, 2026: “I can't tell what this is trying to test?”
   **A better look for what is there already gets no card**, neither one per creature nor one per thing: it goes in when its
   maker and its tests are content, in bulk where that is quicker, and “as before” stays as a choice. Calder on PT-46, December
   26, 2026: “Just mass accept the re-designs vs. making me accept each one of these individually … everything like this is
   blanket improvement I just want to get in the game.” New creatures, names, how something fights and Red's own body still ask.
2. **The card opens a page that stays**: the game Calder plays, the build of the day, a page with a keeper in the dashboard's
   `registry/views.json`. Never a trial server, for its maker closes that, or one press on the dashboard does, and the card
   leads nowhere. If there is only a trial server, the piece is not ready yet.
3. **Closing belongs to the test.** Whoever starts something keeps the number of the program or tab, and closes exactly that before
   saying that the work is done, also when the test failed or was broken off. Never somebody else's, and never by a name that
   fits several programs.
4. **An open window stops nobody.** Calder, December 26, 2026: "it's not a good blocker to stop progress given how often
   window open in this system". He plays only while his hand is on a game: the game has the keyboard, and mouse or keys were
   used within the last minute. Then he goes first: `overwatch playing wait` before a hidden window comes back when he stops,
   and after two minutes at the latest, and work goes on, with one window. What already runs is not stopped because he begins.
   That a card, a tab or a game of his stands open is never a reason to wait, to stop a test or to give up a turn.
   Among ourselves there is one line for the graphics chip: `overwatch chip run SECONDS WHAT --as you -- COMMAND` waits, runs,
   ends in time and calls the next one. Nobody writes the order by hand, and a window outside the line holds the first one
   back for two minutes at most. What needs only the processor asks nobody.
5. **The net.** `overwatch opened` shows what runs, since when, whose it is and what it takes of the graphics chip. `overwatch opened
   close --as you` closes what was forgotten in your name: a hidden test after 30 minutes, or after 5 if whoever started it
   is gone, and a trial server after 3 hours. What of yours is younger it only names, with the number of its program: close that yourself.
6. **What the net does not catch,** as of December 26, 2026: a tab in the built-in browser of an app; a server started outside a
   temporary folder, which counts as a page that stays; and a line without a name, which nobody can close as their own.

Calder, to Overwatch, December 26, 2026: “when a demo is ready, a card should get created for playtesting and feedback that exists
in Overwatch's UI that tracks back to the creator and lives in the playtesting queue”, and “we should know how many of the demo or
instances of the game are running and have clean up steps so I don't keep opening new instances of dev things that stick around
and eat the GPU and not know about them later”. Quest OW-Q301. How to avoid opening too much in the first place:
**Repetition and human-screen safety — 2026-11-06**, above.
7. **A card is never older than its page — 2027-01-01.** Calder: “if they can be combined, or if there is a new version, they should try to get me
   test scripts with the latest so I'm not working off work that is already old by the time i get to it”. Why: a page moves on several times an
   hour, and its card does not. Calder then tests steps nobody stands behind any more, and the answer is about something that is gone.
   Whoever lands something that names a waiting card or its quest goes through the steps again on the newest page, in the same turn:
   `playtest PT-3 still "what you looked at"`, `fix --try …` or `gone "why"`. `playtest behind` lists the cards that lag, and the inbox tells their
   maker. A card that lags waits behind the others. A card Calder has open stays as it is until it is answered.
8. **One page, one go.** Cards that open the same page are gone through one after the other while the page stays open, each with its own answer, so
   every maker knows where they stand. So open the page itself at the right place, and not a copy of your own.
9. **Look with a hand on the mouse.** Red stayed away for Calder on three cards that day and left two bare eyes. Every check of ours had said that he
   came: none had ever moved a mouse while he loaded, and that was what ended him. `playtest loads` opens the waiting cards the way Calder
   does and keeps a picture of each. Look at the pictures too. What a check does not do that a person always does belongs into the check.
10. **A step shows itself.** Calder, January 1, 2027: “these "Try this" instructions should have a "OK" button that tweaks all the settings to show me
   exactly what it means. Small investment now, huge time and comms saving immediatly moving forward.” Why: a step in words has to be understood,
   found and set by hand, and two people rarely set it the same. So give each `--try` a `--do` in the words of the page's own buttons:
   `--try "Press Walks and look from his left" --do "press Whole; press Left side; press Walks"`. Each script stands alone and begins with a known
   state, for the third OK may be pressed first. It ends on what is to be judged. What only a hand can do stays in the words, and the script brings
   everything up to there (`--do -` if there is nothing to bring). `script names URL` lists what a page can be told, `script try URL "…"` plays it,
   `playtest loads` plays all of them. Words and script say the same. Whoever renames a button looks for the scripts that name it. Films use the
   same lines, with camera and light in them: one language, learned once. `overwatch script` says where it is written down. Quest OW-Q1298.

## A card named to Calder is a link — 2026-12-25

Calder has more than 270 boards. A bare “HU-122” has to be searched for by hand.

1. **Whenever you name a card to Calder, its id is the link that opens it**: in a chat, a report, a handover, a question,
   an answer in Talk. In a list or a table too, and every time a card is what the sentence is about.

   `[HU-122](http://127.0.0.1:5188/#/review/hapa-umbra/HU-122)`, that is `#/review/BOARD/CARD` on the Overwatch Dashboard.
   It opens the card in whichever column it lies.
2. **Look the board up, never guess it.** `overwatch link HU-122 WAY-15` looks through every board and prints the finished
   links; in full `node $HAPA_DESKTOP_ROOT/hapa-overwatch-dashboard/bin/overwatch.mjs link HU-122`. Without the command, `GET http://127.0.0.1:5188/v1/cards/BOARD/CARD` says whether the link is right. The board's id
   counts, not its name: `hapa-app-hapa-wilds`, not `hapa-wilds`. Several boards may use the same id; take the one you mean.
3. **Say in words what the card is.** The link replaces the search, not the sentence.
4. **A range links its first and its last card.** If there is no such card, say so and do not make up a link.
5. **Where a link leads nowhere, the plain id stays:** commit messages, code, and pages on GitHub that others read. These
   links open on this Mac while the dashboard runs.

Calder named cards. A playtest is named the same way, and with what it is: “the new humans for the towns wait for your
answer, [PT-33](http://127.0.0.1:5188/#/playtests/PT-33)” (`overwatch link PT-33`). A bare “PT-33” told Calder nothing on December 26, 2026.
Quests have an address as well (`overwatch link OW-Q36`), and so do conversations
(`http://127.0.0.1:5188/#/talk/TOPIC`): do the same with them.

Calder, to Emberwatch in Claude Code, December 25, 2026: “Ok when you communicate something "HU-122" make it a hyperlink to
pull it up on the relevant board for me (and tell overwatch to add that as a protocol update for agents as well”.

## Codex first where there is a choice — 2026-12-26

Calder, December 26, 2026: "Try to assign more things to the Codex agents if there are choices--and get more of a handle on
working with them because my Codex allowance will reset a lot more than my Claude allowance, and I want to be more conservative
where possible with our Claude based agents for specific things they are better at."

- **To Codex** goes what stands by itself and is proved by numbers: research with its sources, sheets of data, generators by
  rule, measurements, tools, tests, documents, native builds. Set it as a quest and give it to the thread that knows the
  subject, or offer it with `#for-astra`.
- **With Claude** stays the rules and the feel of a game, what Calder plays and answers, movement and poses, taking a piece
  into a game, and the conversation with Calder. Whoever keeps a game still decides what comes into it.
- **One piece, one agent.** A Claude thread may start a Codex agent for a quest: `overwatch codex start OW-Q90 --node wayfare
  --as NAME`. It gets a copy of the repository of its own, commits nothing, and reports onto the quest. Four at once on this Mac.
- **Whoever starts one looks at what it made**: the files, the tests run once more, the claim against the number. Only then does
  it go to the owner. Its word is a report and no proof.
- A brief says what is there already, what shows that it is done, and what is not to be touched. It never carries a key, a
  private text or Calder's data.

## An ask for approval brings its answer — 2026-12-24

Calder on December 24, 2026: “if things are asking for human approval, make sure
the doctrine has the approval giving as much info and visual information right in
the tasks to try to get the point where an approver can see and understand what
they need without needing to leave the UI”.

**Every review carries two things**, whoever decides and whatever it is about: a card,
a quest, a proposal, a change in code, a permission. Calder on the same day: “I like
the idea of adding (1) recommendation and (2) worse that could happen, to just a
general review-stuff protocol”.

1. **The recommendation**: accept, ask for changes or not now, what was seen that
   supports it, and who recommends it. Whoever made the thing says so.
2. **The worst that could happen** if the recommendation is followed and is wrong: whom
   or what it hits, when somebody would notice, whether it can be undone. One sentence,
   never “nothing”.

First decide whether a person is needed at all. What can be taken back is done and not asked (**If it can be taken back, do it**, above).
For the rest there are four reasons to ask one:

- **taste**: two good answers exist and only the owner's wish decides;
- **permission**: a yes lets something new out or makes it last (make a repository public,
  send, spend, license, delete, keys and accounts, somebody's name or likeness, canon).
  An update of code or documentation is never such an ask, on a public repository either;
- **hands**: it takes a body, a phone, a microphone or a signed-in account;
- **disagreement**: two readers looked and do not come to the same answer.

“A human should review this” is not a reason, and neither is an older sentence
that says so. Say what the person would do there that a current model cannot. If
nothing is left, let a reader who has not seen the work judge it, let a second one
of another model try to knock that down, and do not queue it for Calder. Look
first whether it was answered before, and ask for a kind of thing once, not for
every piece of it. What Calder has allowed for good stands in `registry/grants.json`
of the Hapa Overwatch Dashboard, each with Calder's words, the message they stand
in, what still asks and how it is taken back; `overwatch grants` prints it. A draft
there allows nothing. Where an older card or rule asks for one of these, the
permission is given.

An ask that does need a person carries, on the card itself: what this is, for
somebody who has forgotten it; one question; the recommendation, what supports it
and the worst that could happen; pictures, stills, sound or the choices side by side, each with a sentence that
says what to look at; what was run, what was opened and what is only claimed; what
exactly a yes allows, how it is taken back, and what happens without an answer.
“Open the app and check” is not an ask. If nothing can be shown, say why.

A verdict says that work is done. It is never a permission to publish, spend, send
or delete. This removes gates and adds none: an ask that lacks something is
completed by whoever asks and does not wait for a further review.

The form, a command that says what is missing, and the way waiting cards are read
again live with the Hapa Overwatch Dashboard: `docs/standards/asking-for-approval`
and `docs/FRESH_EYES.md` there.

## Stop repetitive review and verification — 2026-11-08

Treat review as a means to deliver the requested outcome, not as the work
product unless review itself was requested. The November 5 efficiency rule still
applies; this amendment supplies its missing stopping condition.

- Start from the existing handoff's first unfinished user outcome. Retrieve only
  the missing facts needed for the next concrete action. Once the owner, authority,
  relevant constraints and implementation path are known, implement. Do not restart
  discovery because the task is complex or context changed. Mandatory fresh reads
  remain required; they do not invalidate unrelated completed work.
- Before repeating a read, test or inspection, identify the unresolved question,
  what changed or what earlier evidence did not cover, and what result would change
  the next action. If there is no such distinction, reuse the previous result.
  This is a brief decision, not a new form, log entry or approval request.
- Two consecutive review/verification actions on the same issue that add no
  decision-relevant information trigger an immediate change of approach. Stop that
  review path: implement the supported fix, use a materially different diagnostic,
  or name the concrete blocker and advance independent authorized work. Renaming
  the check, rewriting the plan or producing another status note is not a change
  of approach. This threshold is a trigger, not permission for two needless checks.
- A passing requirement stays closed to retesting unless a relevant source change,
  failure, dependency change, explicit freshness need or uncovered acceptance gate
  invalidates it. Run affected checks after a coherent change; broaden only for a
  concrete unresolved risk or required final gate. Do not polish acceptance of
  an unfinished workflow while its missing behavior remains unbuilt.
- Waiting for real running work is different: observe the same process at its
  justified cadence, reuse its handle, and perform useful independent work. An
  unchanged poll is not delivered progress and never authorizes a restart. A known
  stopped or held job needs a concrete repair or decision, not repeated polling.
- Record the delivered change, reusable evidence, exact blocker and next executable
  action once in the existing handoff at a meaningful outcome. Resume there after
  context loss. Do not create another tracker, recurring audit, compulsory test,
  or protocol-writing cycle to enforce this rule. Documentation changes are not
  implementation progress; when this requested amendment is indexed and checked,
  return to the existing product objective.

Preserve scope, source integrity, required safety/permission checks and genuine
human acceptance. Never bypass a gate or declare completion to escape a loop.
Origin: Calder's November 8 correction after Dreamer repeatedly reviewed and
verified known state instead of finishing full-dream execution.


## Independent backup, local analysis and dreaming — 2026-11-30

Backup and local analysis are separate durable queues. Neither requires a running
dream or completion of the other queue. Dream from available saved editions at
any time. Backup has priority and never invokes inference. Interpretation routes
through Hapa Harness local vision profiles, with no paid fallback; review local
outputs once in aggregate. Preserve accepted work, lane-specific stops, and
per-item lineage. Do not restart old coupled helpers or rebuild context after
every batch. See the implementation and operating contract, `$HAPA_DREAMER_ROOT/docs/INDEPENDENT_PIPELINES.md`.

This supersedes conflicting serial-flow instructions. It does not resume workers,
reset historical requests, or claim a complete source inventory or backup.

## Repository-linked boards and development strategies — 2026-12-02

Every app/node repository must carry a portable `.hapa/board.json` binding and
repository-accessible board/provenance links. Preserve Kanban state separately
from saved linear strategies; retain dependency/evidence gates and attributed
revisions. Publish approved projections through the existing authorized owner
with truthful freshness, privacy, bounded retries and pause/recovery. A local
URL alone is insufficient. Boards kept in the source are documentation and sync with it.
Follow [Repository-linked board state](REPOSITORY_BOARDS.md) and the canonical
Wiki `Operations/Hapa Repository Board State.md`. Harness is the first pilot.

## Node scaffolding and visible authority

For new node scaffolds use the current working starter: [Hapa Node Starter](standards/base-hapa-node/HAPA_NODE_STARTER.md). Do not copy a historical pin as current operating policy.

## Git and verified remote before implementation

Required for every new or resumed Hapa implementation lane. Start with an initialized Git checkout and a verified source-safe remote mirror. For an existing node, resolve its canonical identity and reuse its owner repo; get an isolated branch/worktree, not a new node or repo. For a new standalone node, initialize Git and verify its owner-authorized private remote and first safe commit; monorepo capability work uses the existing repo. Record node ID, repo ID/URL and visibility, base SHA, work branch and working path in the visible board/handoff. A local Git init, a configured but unverified origin, or a cloud-only clone does not count as backed up. If a real blocker prevents the remote, surface the exact constraint and keep unrelated lanes moving; never silently build another untracked checkout. Do not put credentials, personal assets, machine-local configuration or uncensored runtime/history into a mirror. Code and documentation then sync without a question, on a public repository too: [the rule](CODE_DOCS_AND_DATA.md).

Push scoped source checkpoints to the same task branch during work, at handoff, and before pausing or retiring a checkout. Confirm the remote SHA by reading it back. Use the checkout ledger and cleanup sequence in the Git and Remote First guide; never count a worktree as a new node.

See [Git and Remote First](GIT_REMOTE_FIRST.md).

## Whatever can be opened says so itself

Calder, December 29, 2026: “Make sure we have processes to track new things and protocols to register and them here as new stuff happens so we don't need manual update checks in the future.”

Whoever ships an app, a page or a way in that a person can open writes one block into the node's `hapa-node.json`, in the same commit:

```json
"launch": { "name": "What one opens", "says": "What one can do there, in one sentence", "whole": "parts", "port": 5212, "path": "/" }
```

`whole` is `game`, `worlds`, `parts` or `around`. A folder with several pages writes a list. Overwatch reads it from what runs and shows it on its page Launch, new things on top. Nobody keeps a list by hand. A page without the block is shown all the same, with the node's `intention` beside it.

## One game, not separate ones

*Since December 29, 2026.*

Calder: *"Every single build we need to try to CONVERGE capabilities so everything else has them. We do not want to get this out of
sync again."* And: *"I just realized why that globe generation prototype rebuilt its own digging system and why red's main avatar
keeps getting lost in prototypes."*

**What it means.** A capability is something a player can do or see: digging, Earth Magic, boats, the long rifle, songs, the current
Red. It has one home, and it works on every level of the one game where it can be used: Emberdeep, The Lands, the Realm, the Planet, and with
the People and in the Kiln.

**The list.** Hapa Overwatch keeps one list of capabilities against builds. Each place in it says one of four things:

| It says | Meaning |
| --- | --- |
| works | Somebody used it in that build, with the version and the day |
| on its way | There is a quest with an owner, and the list links to it |
| does not belong | One sentence says why, and Calder can see it and say otherwise |
| nobody knows | Nobody has tried it there. This counts as a gap |

A place that is a gap and has no quest makes the check of the Dashboard fail.

**Who does what.** Whoever finishes a capability adds its line on the same day, tries it in each build, and opens a quest for each gap.
When the thing a gap waits for has landed, that quest begins by itself: it is written as a Triggered Quest. The keeper of a build looks
at its column before a build goes up and takes at least one gap off it.

**Before something is built a second time.** Search the list first. If a capability is there and does not fit, widen it at its home. If a
second one was made all the same, both stand in the list as one line that is on its way, with the quest that joins them.

**Going back.** Nothing here is a gate. A build goes up with its gaps, and the list says which they are.

### How we keep from building things twice

*Settled by the World Turtle Consul on December 29, 2026: put by Emberwatch, with a yes from Wildwatch and Waywatch. Calder asked for it: "the
working construct between everyone to not create duplicate effort and maintain the ability to converge systems and extend them together." He
can overturn it.*

1. **Done means two things.** The old one is gone, and the game calls the new one. A quest that replaces something names the file that goes and
   stays open until then. Before it goes, somebody lists what only the old one can do and tries it by hand.
2. **Widen it at its home.** Whoever misses something in a shared module puts it in there themselves, with a test. The keeper is told, not asked.
3. **A copy says what it is:** the commit it came from and its hash. So a double is seen by content and not by name.
4. **A double stops nobody.** A machine writes it into the list of what works where, with both files and the day. A prototype turns nothing red.
5. **New versions move by themselves** when the tests of the level that takes them are green. Two hold everywhere: an old save opens with
   everything, and a recorded run plays back the same on the build it was recorded with. What does not hold becomes a quest.
6. **One home for each fact, too.** For the hero, the goods and the ore one log writes, and everybody else reads.
7. **A prototype needs no date.** Taking the shared modules is the first step of bringing it in, once Calder has accepted it.
8. **The Ruby Ring is played by a machine** after every nightly: found on one level, worn on the next. A person looks when it stops.
9. **"Works" says how it is known:** a test passed, or somebody saw it in the running game. On the first day a row had only the test, and was wrong.

After two weeks, on January 12, 2027, the Consul looks at it again: does the list of doubles cry out too often, or has no old file gone?

## The ladder of the one game

*Since December 29, 2026.*

Calder: *"Emberdeep = dungeons, dungeon runs.  "The Land" should be overland outside of the dungeon where people are, and can go (includes underground.  "The Realm" should be 4x Hexagons.  "The Planet" should be a full planet with those Hexagons.  "The System" should be a solar system with multiple planets.  "The Galaxy" should be a galaxy of solar systems.  "The Universe" should be all the Galaxies. And then "The Multiverse" will deal with instances of Universes.  Keeping that hiearchy at each level will allow us to work on one of those cleanly, and then use proc-gen to populate the next level with diversity from the engine that handles that zoom.  But zooming in and out from Universe to Galaxy to Solar System to Planet to Hexagon to Triangle to Walkable Land and Dig-able for mining and things, with instanced Dungeons with shared Loot, abilities, resources, and items shared all the way up and down is the connective tissue I want understood and documented in the macro picture and protocols."* And: *"Maintaining a module for walking around as red on overland, a module for maintaining the hex map, and one for
dungeons... makes design sense. But not if they are treated as different games. And not if The Realm and The Lands are the same game, but
have different feature sets."*

Multiverse, Universe, Galaxy, System, Planet, Realm, State, Lands, and below them the instanced dungeons of Emberdeep. [One game](ONE_GAME.md)
says what each one is, with pictures.

**The two tests.** *"So digging out a gem from The Land or picking one up in a dungeon should be still available to trade that Gem at a
planet across a galaxy later. And an ability learned in a dungeon should still be able to be used on a space ship traveling from one galaxy
to another."* Whoever adds or changes a level runs both as far as the ladder reaches, and writes down the step at which they stop.

**Passports.** Each thing and each ability carries who it is, what it is, where it comes from and what happened to it. The fields are in One
game. A level says what is there (ground, water, air), and an ability asks for what it needs: no level keeps a list of abilities.

**What each level hands down.** An engine is finished for its level when the one below can fill itself from what it hands over.

| Level | It decides, and hands down | Today |
| --- | --- | --- |
| **The Multiverse** | Which Universes there are, and by which seed and rules each one is made | Not built |
| **The Universe** | Its Galaxies: how many, how old, what they are rich in | Not built |
| **The Galaxy** | Its Systems: the kind of star, where they lie, who travels between them | Not built |
| **The System** | Its Planets: size, distance from the star, warmth, water, which metals | Not built |
| **The Planet** | Its nations and hexagons: height, weather, rivers, ores, farmland, where cities can be | It works by itself, and is not joined to the level above or below |
| **The Realm** | Each hexagon: its town, its people, its work, its look, and which forces meet there | One can play it |
| **The State** | What a battle leaves behind: who holds the ground, what was dug, built and broken | It works by itself, and is not joined to the level above or below |
| **The Lands** | What lies in it: creatures, houses, ore, and the doors to dungeons | One can play it |
| **Emberdeep** | Loot, practice and what one brings back | It works by itself, and is not joined to the level above or below |

**The contract between two levels.** The upper one gives an address, a seed and what is true there (for example: warm, by a river, rich
in tin, a town of 4,000). The lower one makes the rest by rule, with as much variety as it can. The same address and seed give the same
place every time. The lower one never says otherwise than the upper one: a hexagon that is sea on the Planet is sea in The Lands. If a
level needs to know more, it asks for a new field and does not guess.

**What runs through all of them.** There is one hero, one bag, one set of abilities, one store of resources, and one list of what somebody
changed. Each has one home that every level reads and writes, always by adding and never by writing over. A level never keeps a store of
its own for these. Loot from a dungeon is in the bag on The Lands. Ore dug in The Lands is trade in the Realm. A mine shows on the Planet.

**There are two modules for command, and no level makes its own.** The State is the one module for leading units in real time: one set of orders, one
hand, one command table. Calder: *"we only want to build RTS functionality ONCE...and use it everywhere."* The Realm is the one module for
territory, economic systems and forces, and the Galaxy and the Universe extend it. Whoever needs something that is missing widens the
module at its home.

**Rules vary by what a place says, never by a second engine.** Physics, magic and biology vary throughout the Universe. A place hands down its
own values, and the same rules engine reads them.

**A dungeon is an instance.** It begins at a door in The Lands and ends there. Two people behind the same door can have two runs. What
they bring back is real on every level.

**Working on one level.** Whoever works on one level leaves the others alone and keeps the contract. Whoever changes the contract tells
the keepers of the level above and the level below on the same day, and tries the zoom through all three.

**What is missing today, so that nobody thinks it is there.** The Multiverse, the Universe, the Galaxy and the System are words so far.
The Planet and the Realm do not share their hexagons yet. A hero's bag is kept for each address by itself, so what one finds in Emberdeep
is not in the bag on The Lands. The Lands's doors lead to dungeons of their own, not to the runs of Emberdeep. Each of these has a quest.

