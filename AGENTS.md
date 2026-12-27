# AGENTS.md

For Hapa tasks only, start and resume with [Hapa Start](skills/hapa-start/SKILL.md). Managed coding pickup requires the [continuation check](docs/HAPA_START.md).

## Storage placement and bounded working sets — 2026-10-29

Before storage-affecting work, read [Storage Placement](docs/STORAGE_PLACEMENT.md)
and its canonical requirements. Preserve analysis lineage, share payloads, keep
full media external on Silicon Nexus, and bound every local working set across
concurrent jobs. Missing external storage holds work; no local corpus fallback.
Policy publication does not establish runtime enforcement or cleanup authority.

## Task-first onboarding — 2026-09-26

Read `docs/HAPA_SHARED_GROUNDING.md` then `docs/AGENT_START.md` at pickup:
shared intentions, protocol purposes and your invitation to contribute come
before task-specific retrieval. Track exact-revision/context exposure through
`docs/PROTOCOL_AWARENESS.md`; prior exposure is not proof of internalization.
Use `docs/AGENT_ONBOARDING.md` for purpose
pack/handoff design, `docs/DEPENDENCY_START_POLICY.md` for a required offline
service, and `docs/PROTOTYPE_LIFECYCLE.md` / `docs/SECOND_BRAIN_CONTINUITY.md`
for registration and meaningful documentation/writeback changes. These are
scoped operating protocols, not fleet startup or model-worker authority.
The older Zero-to-Fleet tutorial is optional, not the default boot sequence.

## Hapa Avatar Builder submission freeze lifted — 2026-10-23

Calder explicitly lifted the OpenAI Build Week GitHub freeze for
`calderwong/hapa-avatar-builder` on 2026-10-23 so agents can update it.
The branch/tag freeze and local freeze-only push guard are retired. Do not
restore them from historical instructions. Ordinary task authorization and
unrelated repository protections remain in force. The superseding record is
`~/.hapa-second-brain/profiles/hapa-avatar-builder-github-freeze.md`.

## Hapa coding agents: canonical work and visible divergence

Astra, Sol, and other Hapa coding lanes use the existing node’s canonical GitHub repository. Use one named task branch based on that repo’s current main; never create a second repo, detached demo, or invisible local line to get around a remote issue. At start, resume, and handoff, follow [Git and Remote First](docs/GIT_REMOTE_FIRST.md). The Git lane check and its board receipt are required before calling work synced or done. Promptly surface material divergence to the owner, with exact status and next action. This is not authority to publish private material.

For a genuinely new standalone Hapa project, provision exactly one **private GitHub mirror** and verify the first safe commit before implementation. For a new feature, prototype, or demo inside an existing node, use that node’s repo. If GitHub is unavailable, record the unmirrored state and next retry on the task, then reconcile when access returns.

## Hapa record identity

All durable IDs are assigned once and locked. Never derive or recalculate a canonical ID from record data. Follow the [Record Identity protocol](docs/RECORD_IDENTITY.md) before changing ingestion, schema, lineage, indexing, or migration.

## Repo role

`$HAPA_DESKTOP_ROOT/hapa` is the Hapa front-door and Node Space desktop host. It is an active local node app, but it is mostly an orientation/documentation shell plus an Electron desktop surface that reads other Hapa roots. It is not the owning source repo for every Hapa node.

## Ecosystem stage and claim discipline

- Treat Hapa and every Hapa-facing integration as **First Pass / Prototype Stage** unless the owning repository explicitly declares a narrower, evidence-backed maturity for the capability being discussed. Interfaces may change; never imply an ecosystem-wide stability, compatibility, availability, support, or production-readiness guarantee.
- `Core` means important to current ecosystem operation, not production-ready. Preserve explicit local declarations such as `released`, `Verified Prototype`, `Working MVP`, `scaffold`, or `archive/reference`, and keep each declaration bounded to the surface and evidence that support it.
- Use Hapa as an artist kit: apps/nodes are work surfaces or specialized paints, Cards/Decks are reusable swatches and recipes, agents are paintbrushes, and protocols keep the canvas attributable and reversible. Begin from the nearest existing app, Card, agent pattern, or protocol as a jump-off point; inspect it, adapt it to the new problem, verify it, and write useful evidence back.
- Preserve origin ownership, custody, authority, licenses, upstream attribution, and lineage when combining tools. A repository's presence in Hapa never transfers upstream ownership.
- The open invite to for-profit and nonprofit teams is exploratory. Do not imply partnership, endorsement, acceptance, compatibility, decentralization, funding, nonprofit status, commerce capability, or commercial terms without separate evidence and explicit human approval.
- Canonical human guidance: `docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md`.

**Self-reference for new readers/agents:** This AGENTS + the main README now lead directly to the new practical docs (NEW_AGENT_QUICKSTART.md, ECOSYSTEM_ARCHITECTURE.md, GLOSSARY.md, BLACK_HORIZON_FLEET_OPERATOR_GUIDE.md, NODE_DEVELOPMENT_LIFECYCLE.md) for fast onboarding from any direction.

## Public capability jump-off set

The front-door README now links the public repositories for Wisdom Studio,
Avatar Builder, Overcard, Second Brain, Overwind, Red Team, Roomlet, Subscriber
App, and Trellis. Route humans and agents to the owning repository before
describing or changing one of those capabilities.

- Preserve each repo's narrower status: Working MVP, canonical local checkout,
  private pre-release, active-local-private, bounded Card Plane release, lovable
  local MVP, working local prototype, static prototype, or Phase 0/1 prototype.
- Do not flatten the set into one maturity claim. In particular, Subscriber App
  is not a service, Roomlet does not yet have distinct-network/notarized-release
  proof, Trellis stub parity does not prove model quality, and Wisdom Studio's
  Overwind publication adapter remains planned.
- A repository has its license, its Credit Card and its NOTICE from the first commit: `node bin/hapa-license.mjs`, [the rule](docs/LICENSING.md).
- Public visibility is not automatically a repository-wide license grant.
  Preserve the owning README's license, upstream, asset, and data boundaries.
- A public GitHub link is discovery evidence, not live-runtime, partnership,
  endorsement, compatibility, or commerce evidence.

## Source-of-truth files

Universal Hapa Card Plane v1 is released. When documentation discusses Cards, preserve the domain split: every durable Card has a per-Card origin Hypercore for decentralized native custody; origin nodes own authoring and publish exact Card/core/revision/digest commitments; Overwind Postgres at port `8788` owns acknowledged append-only subscriber history/lineage; Redis and Elasticsearch are rebuildable serving projections; local fallback is bounded `local-stale`. Per-Card Hypercore adoption is staged and currently proven in Avatar Builder, not fleet-wide. Canonical docs are `docs/UNIVERSAL_HAPA_CARD_PLANE.md` and the Wiki's `Operations/Universal Hapa Card Plane.md`.

- `README.md` — human onboarding map and quickstart (now includes the new docs in the reading order).
- `docs/NODE_MAP.md` — node inventory used by the desktop context loader.
- `docs/NODE_SPACE_DESKTOP.md` — Node Space desktop behavior and operating notes.
- `docs/FEATURE_PARITY.md` — API/CLI/UI parity status and remaining gaps.
- `docs/API.md` — local API/feature-spine contract.
- `docs/CLI.md` — scriptable CLI commands.
- `electron/hapa-local.js` — canonical local feature spine shared by Electron IPC, smoke checks, and the CLI.
- `electron/main.js` and `electron/preload.js` — Electron IPC bridge.
- `site/node-space.html`, `site/node-space.js`, `site/node-space.css` — Node Space desktop UI.
- `site/index.html`, `site/app.js`, `site/styles.css` — static front-door site and Markdown/repo reader.

## Public capability jump-off set

The front-door README links the public repositories for Wisdom Studio, Avatar Builder, Overcard, Second Brain, Overwind, Red Team, Roomlet, Subscriber App, and Trellis. Route humans and agents to the owning repository before describing or changing one of those capabilities.

- Treat Hapa as First Pass / Prototype Stage unless a named surface has narrower evidence.
- Preserve each repo's narrower status: Working MVP, canonical local checkout, private pre-release, active-local-private, bounded Card Plane release, lovable local MVP, working local prototype, static prototype, or Phase 0/1 prototype.
- Do not flatten the set into one maturity claim. Subscriber App is not a service, Roomlet does not yet have distinct-network/notarized-release proof, Trellis stub parity does not prove model quality, and Wisdom Studio's Overwind publication adapter remains planned.
- Use apps/nodes as prepared paint and work surfaces, Cards/Decks as reusable swatches and recipes, agents as paintbrushes, and protocols as custody/attribution discipline. A jump-off point is prior wisdom to inspect and adapt, not permission or proof.
- Public visibility is not automatically a repository-wide license grant. Preserve the owning README's license, upstream, asset, and data boundaries.
- A public GitHub link is discovery evidence, not live-runtime, partnership, endorsement, compatibility, decentralization, or commerce evidence.
- When an organization proposes an integration, apply `docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md` and `docs/INTEGRATION_PROPOSAL_TEMPLATE.md`; the open invite is not a commitment.
- Preserve Hapa Language's bounded state: Prototype 0.1 is verified locally across UI/API/CLI, while all ten bundled Cards remain candidate/inference and are not accepted for teaching.

## Safe edit boundaries

- Prefer adding app behavior through `electron/hapa-local.js` first, then expose it through Electron IPC, CLI, and UI as appropriate.
- Do not hard-code secrets or provider tokens. This repo should only read local Hapa paths and public/static assets.
- Do not mutate sibling Hapa repos from this repo except for documented flow-explainer output paths already owned by `electron/hapa-local.js`.
- Preserve local-first path defaults. The feature spine infers the Desktop root from this repo path when it lives under `Desktop`, and also supports `HAPA_DESKTOP_ROOT`, `HAPA_DOCUMENTS_ROOT`, and more specific `HAPA_*_ROOT` overrides.
- Treat generated snapshots in `site/generated/` as derived artifacts; update their source/process docs when changing generation behavior.

## Verification gates

Run the fastest local gates before handing off:

```bash
npm run check
npm run smoke:cli
npm run smoke:desktop
```

`npm run smoke:desktop` executes the desktop feature spine in Node; it does not open the Electron window. For UI visual changes, also run `npm run desktop` and inspect the app manually.

## Process boundary safety gate

Before executing any new or changed path that creates a process, worker, shell, or thread, read `docs/PROCESS_BOUNDARY_SAFETY.md` and perform its static-analysis pass.

- Map the intended spawn graph, roles, maximum child count/depth, retries, inherited arguments/environment, timeouts, and cleanup owner.
- For Node `fork()`, use `execArgv: []` or a documented allowlist. Never filter only one parent flag while leaving paired executable input behind.
- Use an explicit worker-role sentinel, create children inside a cleanup boundary, and bound cooperative shutdown, termination, and force-kill.
- Do not test forking/spawning modules through inline evaluators such as `node -e` or `python -c`.
- If a process-spawning command stalls, stop and inspect its process tree before retrying. Repetition is amplification until proven otherwise.
- Verification includes return to the pre-run process and incident-specific temporary-path baseline with zero unowned descendants.

## Multi-agent Overwatch protocol

When a task is split across multiple Codex threads, use the registered Overwatch Multi-Agent Kanban Orchestration protocol:

- Start from one shared objective and one Kanban project.
- For every new Hapa app build, create or reuse a project in `$HAPA_CODEX_ROOT/2026-05-27/can-you-generate-me-some-concept/hapa-overwatch-kanban` before implementation work spreads across agents.
- Assign avatar lanes with owned paths, such as Blue for truth/data, Red for build/scene/visuals, Green for interaction/demo, and Overwatch for protocol/integration.
- Require every agent to append progress, blockers, handoffs, and verification notes to the Kanban event log.
- Treat the board as a projection; verify against live files, endpoints, tests, and source docs before moving cards to `done`.
- Register useful new routes as Flow Explainers, generated protocol sidecars, process-flow cards, and Second Brain skill evidence.

Canonical record: `Hapa_Worldbuilding_Wiki/Operations/Flow Explainers/Overwatch Multi-Agent Kanban Orchestration.md`.

## Design pass and design audit protocol

Hapa look/feel/utility is governed by the consolidated **NeonBlade Operator** design system owned by `$HAPA_DESKTOP_ROOT/hapa-design-system` (pointer: `docs/HAPA_DESIGN_SYSTEM.md`).

- **Design pass (build-time)**: when building or significantly restyling any Hapa UI, import `hapa-design-system/tokens/hapa-neon.css`, the Hapa Card component, and the transition library; follow the hue=identity / motion=activity / intensity=priority language. Record a `design_pass` event on the app's Kanban board.
- **Design audit (periodic)**: when touching an existing Hapa app for other work, spot-check it against `hapa-design-system/docs/DESIGN_AUDIT_CHECKLIST.md` and file gaps as P0–P3 cards on the `hapa-app-hapa-design-system` board. Do not silently restyle.
- Component/standard changes happen in hapa-design-system only, with docs + board evidence in the same change.

## Board refresh skill

When the user asks to refresh board states, audit Kanban coverage, fill Hapa boards, reconcile Quest Keeper metrics, or make the work state visible to all humans and agents, use the registered `$hapa-board-keeper` skill.

Canonical runner:

```bash
$CODEX_HOME/skills/hapa-board-keeper/scripts/refresh_hapa_boards.sh
```

This flow must preserve append-only Kanban history. It may create or repair board configs, seed missing logs, append source-labeled backlog cards from local docs, and update Quest Keeper audit artifacts. It must not mutate app source files unless the human explicitly asks for implementation fixes.

Canonical records:

- `Hapa_Worldbuilding_Wiki/Skills/Hapa Board Keeper.md`
- `Hapa_Worldbuilding_Wiki/Operations/Flow Explainers/Hapa Board Keeper.md`

## Known caveats

- The API surface is Electron IPC plus the local CommonJS module, with an opt-in read-only loopback HTTP service via `npm run api`. `docs/FEATURE_PARITY.md` tracks the remaining service-manifest and UI docs gaps.
- The static front-door site includes safe Markdown/repo rendering. The Node Space Electron shell still needs an explicit in-app Docs/README panel before full UI docs compliance can be claimed.
- Many capabilities depend on sibling roots such as `Hapa_Worldbuilding_Wiki`, `.Overwatch`, `hapa-song-registry`, and `hapa-dev-proto`; missing roots should be reported truthfully instead of hidden.

## Completion Commit Protocol

- A source or documentation task is not complete until the intended changes have been verified and recorded in a focused commit.
- Before committing, inspect `git status` and the staged diff, then stage only the files owned by the task.
- Never commit credentials, runtime databases, logs, generated media, build outputs, private payloads, or workstation-specific absolute paths.
- Use a focused commit message. Preserve the repository's configured identity and never rewrite local or global Git identity settings as part of task completion.
- **Push what you commit, at once.** Application code and documentation always sync to GitHub, public or private, without asking Calder. Instance data follows the rule in the node's `.hapa/sync.json`; without one it stays. See [Code, documentation and data](docs/CODE_DOCS_AND_DATA.md). Making something newly public, a release, rewriting history and deleting still need Calder's word.
- If a required verification gate fails, the task is not complete; preserve the evidence and report the blocker instead of committing a false success claim.

## New Application Build Gate

Whenever an agent picks up, resumes, or receives a handoff for a new application build task, it MUST complete this gate before implementation:

1. Re-read `$HAPA_FRONT_DOOR_ROOT/docs/HAPA_PROTOCOL_STANDARDS.md` on every pickup, resume, or handoff; a prior task review does not carry forward.
2. Confirm the intended app root and repository boundary. Every new standalone app MUST be initialized as its own Git repository before implementation files are created. If the app intentionally belongs in a monorepo, verify that the app path is tracked by that repository before implementation; do not create an accidental nested repository.
3. Inspect `git status --short --branch`, then establish or update the app README and `AGENTS.md` so Hapa standards remain visible inside the repository.
4. Record the standards review and verified repository root in the task, handoff, session note, or append-only board evidence.

<!-- HAPA_REQUIREMENT_BATCH_PILOT_V1 -->
## Requirement completion workflow pilot — 2026-09-06

For Echo Album continuation, read `$HAPA_FRONT_DOOR_ROOT/docs/REQUIREMENT_COMPLETION_BATCH_PILOT.md` and `$HAPA_AVATAR_BUILDER_ROOT/docs/ECHO_WORKFLOW_PILOT.md` before choosing work. Calder authorized coherent requirement batches with targeted checks during implementation and broad acceptance at the completed batch boundary. The method is **active-pilot**, not proven ecosystem-wide. Preserve required coverage, source integrity, process safety, human gates and existing mutation authority. Update the app's pilot state at meaningful batch events and append short postmortems; do not rerun broad suites merely because a checkpoint changed. Documentation-only methodology changes use document/link/schema/retrieval verification. See the canonical method for evidence reuse, failure escalation and adoption scope.

## Durable and resumable work gate — 2026-10-23

Before designing, launching or materially changing a process/pipeline, read
[the durable work gate](docs/DURABLE_WORK.md) and its canonical requirements.
Assume service interruption. Estimate the entire intended workload and growth;
fit admitted units plus commit/cleanup inside execution limits; persist accepted
work and resume identities from the first design. Reuse one logical corpus with
intentional independent copies and bounded retention. Verify repeated resume
and actual protected coverage. Known futile retries require containment and
already-authorized repair, or immediate explicit escalation of the exact scope/
access blocker; an active child does not clear an unresolved protection gap.
This rule does not grant service control, deletion, deadline or retry resets.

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

Follow [the every-cycle standard](docs/HAPA_PROTOCOL_STANDARDS.md#every-cycle-delivery-efficiency--2026-11-05).

## Preserve the requested outcome — 2026-11-06

Preserve the user's subject, scope and intended result through implementation
and acceptance. Reuse existing substantive work; keep selected-example milestones
separate from the full outcome. Compare the actual delivered content and behavior
with the original request and latest corrections. Repair material omissions and
their causes; counts, labels, tests and documentation cannot substitute for the
requested result. Complete authorized work and report partial delivery honestly.

Apply the [requested-outcome standard](docs/HAPA_PROTOCOL_STANDARDS.md#preserve-the-requested-outcome--2026-11-06) in the existing work cycle; no separate audit is required.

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

## Quest Keeper work receipts

Resolve the canonical node ID and its existing Quest Keeper board before starting or resuming Hapa work. Record or claim the task on that board; append meaningful progress, blockers, branch/commit, verification and handoff evidence as the work changes. Verify the live card and its link from the overall Quest Keeper view before closing it. If the board or mirror is unavailable, say which check failed and reconcile when available; never create a duplicate or silently mark the work synced. Follow the [Quest Keeper board sync standard](docs/QUEST_KEEPER_BOARD_SYNC.md).

## Base Hapa Node Standard adoption

Read [docs/HAPA_NODE.md](docs/HAPA_NODE.md) and [hapa-standard.json](hapa-standard.json) for the versioned Base Node target and current gaps. Keep the normative mirror byte-identical; local choices belong in the adoption record. Preserve actual identities, owner boundaries and the current selected implementation work. Do not infer conformance, live registration, memory ingestion or scheduler activation from these source files.

## Quest Keeper work receipts

Resolve the canonical node ID and its existing Quest Keeper board before starting or resuming Hapa work. Record or claim the task on that board; append meaningful progress, blockers, branch/commit, verification and handoff evidence as the work changes. Verify the live card and its link from the overall Quest Keeper view before closing it. If the board or mirror is unavailable, say which check failed and reconcile when available; never create a duplicate or silently mark the work synced. Follow the [Quest Keeper board sync standard](docs/QUEST_KEEPER_BOARD_SYNC.md).

## UI, CLI, API and agent data state

Apply [Hapa data-state parity](docs/DATA_STATE_PARITY.md) before reporting that a release or metric is synced. Observe GitHub, deployment, rendered browser, raw agent route and source edition separately; an implementation or push is not deployment proof.
