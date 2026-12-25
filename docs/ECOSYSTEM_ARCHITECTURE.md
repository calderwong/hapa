# Hapa Ecosystem Architecture Overview

**Status**: `draft` (reviewed 2026-07-10)
**Owner**: hapa front door + Overwatch
**Audience**: New humans and agents who need the "how does any of this fit together" model.

This document sits between the high-level flowchart in [README.md](../README.md) / [FLOWCHART.md](FLOWCHART.md) and the detailed per-node READMEs + wiki canon. It describes the current (as of review) layers, the universal **node contract**, how nodes actually interoperate today, the role of generated artifacts, the vault boundary, and the primary mental models (especially the Black Horizon fleet).

The ecosystem-wide maturity default is **First Pass / Prototype Stage** unless a named component declares a narrower, evidence-backed state. `Core` describes operational importance rather than production readiness. Use the constellation as an artist kit—apps as work surfaces, Cards as reusable swatches/recipes, agents as paintbrushes, and protocols as the attribution/reversibility discipline—starting from existing work as a jump-off point. See [ECOSYSTEM_STAGE_AND_PARTICIPATION.md](ECOSYSTEM_STAGE_AND_PARTICIPATION.md).

**Source of truth is domain-specific** (a single global hierarchy would be misleading):
1. Live manifests, `/health`, `/capabilities`, code, and verification evidence describe implementation state.
2. `Hapa_Worldbuilding_Wiki` owns approved canon and protocol language.
3. Origin nodes own native authoring data; for acknowledged Hapa Cards, Overwind Postgres owns immutable subscriber truth while Redis and Elasticsearch are rebuildable serving projections.
4. `.Overwatch` owns operational status, inventories, runbooks, multi-agent evidence, and task state.
5. Front-door maps and Second Brain/Lance projections are derived discovery and retrieval surfaces.
6. [Hapa Awesome](https://github.com/calderwong/hapa-awesome) owns the audited public-repository directory; its human catalog and machine registry expose the public subset without claiming local runtime truth.

## 1. The Four Layers

### Layer 1: Canon & Durable Memory
- **Hapa Worldbuilding Wiki** (`Desktop/Hapa_Worldbuilding_Wiki`): Obsidian-style Markdown graph. Canon (World Bible, Living Canon Map), Systems (mechanics, protocols), Cards, Names, Nodes (capability matrix, graph v2), Operations, Capabilities, raw provenance, development notes.
- **Lore Node** (`hapa-lore-node`): Local FastAPI service that ingests Markdown lore (daily/entries), stores in SQLite, exposes search + record endpoints. The "bardic record".
- **Lance Node** (`hapa-lance-node`): Projection / index / embedding layer over cards, wiki chunks, multimodal records. Enables fast retrieval and "Second Brain" surfaces.
- **Janus World Node** (`hapa-janus-world-node`): Append-only event-sourced kernel for world truth. Events + derived snapshots. The ground truth tape for simulations and desktop experiences.
- **Second Brain** (`hapa_second_brain`): SQLite source of truth for imported AI chat messages, Hapa Turns, Turn Cards, skill evidence, Lore/wisdom cards, attribution, lineage, topic/ecosystem maps, node skills, agent/harness profiles, and capability bridges. Raw source text stays local and source-separated.
- **Overwind** (`hapa-overwind-node`, port `8788`): Hapa Card subscriber-truth and serving layer. Its append-only Postgres ledger owns acknowledged Card events/history/lineage; Redis serves hot heads, watermarks, and streams; Elasticsearch serves fixed-watermark search/sort/facets. It also mirrors compact Second Brain retrieval records without replacing Second Brain ownership of raw messages or full evidence. See [UNIVERSAL_HAPA_CARD_PLANE.md](UNIVERSAL_HAPA_CARD_PLANE.md).

**Role**: Everything that must survive context loss, agent restarts, or human handoff lives here with provenance.

### Layer 2: Nodes – The Microservice Constellation
Dozens of small, narrowly-scoped, independently runnable services ("nodes").

Major families (see [NODE_MAP.md](NODE_MAP.md) for the full current table):
- **Front door & ops**: `hapa` (this repo + Electron Node Space + CLI + static site), `.Overwatch`, `hapa-wiki-viewer`, `hapa-wiki-growth-agent`, `hapa-quest-keeper`.
- **Primary apps**: `hapa-dev-proto` (the main operator/AG surface), Wisdom Studio (Card-guided writing/revision), Avatar Builder (embodiment/Tarot/media authoring), Roomlet (bounded Tarot-room participation), the static Subscriber App concept, `.hapaCatalog` / `hapa-catalog-node`, `hapa-chat-app`, living comic, and spaceship hijack.
- **Generation**: `hapa-mlx-station` (media hub + nodes using MLX/mflux; self-test powerhouse), `hapa-llada-node` (local LLM), `hapa-avatar-node`, `hapa-song-registry`, luminastem, Hapa Trellis/LiTo 3D integrations, video nodes, and mugen.
- **Coordination & trust**: `hapa-telemetry-node` (the lighthouse: discovery, health polling, registry, Overwatch bridge), `hapa-open-tasks-node`, Hapa Red Team, `hapa-agent-registry-node`, `hapa-keys-node`, and `hapa-crypto-node`.
- **Cards, protocol, world state**: Overcard (shared Hand/Deck/Placement/Formation), Overwind (acknowledged subscriber history), `hapa-anvil-node` (forge/evaluator/standardizer), `hapa-janus-world-node` (above), `hapa-cultivation-suite`, spec-scaffold, consul-proto, and airtranslate wrapper.

**Common technical pattern** (the "Hapa Node App Standard"):
- Small Python (FastAPI/uvicorn) or Node or Swift binary.
- Public: `GET /` (often a tiny UI or info page), `GET /health`.
- Authenticated (bearer token via env or `.node_token`): `GET /capabilities`, `GET|POST /v1/*`.
- CLI surface (often `python -m <pkg>` or `npm run` or dedicated bin) that is scriptable and exits 0 only on success.
- Optional browser UI (static HTML/JS served by the same process).
- Self-test or smoke harness that produces machine-readable JSON (`ok`, `run_id`, `steps_results[]`, `tasks[]`, `downloads[]`, timings, errors).
- README + **AGENTS.md** (the critical agent contract) + often FEATURE_PARITY / API_PARITY / HAPA_CONNECTIVITY / PUBLICATION_BOUNDARY.
- Launch config recorded in `~/.hapa_node_registry.json` (command, cwd, env, default_port, capabilities, auto_start, parity notes, desktop launcher info).
- Git-owns source + docs + small fixtures. Everything else (DBs, artifacts, tokens, model weights, large generated media) lives in vault or is gitignored.

Nodes are **intentionally small** so a human or agent can hold one in working memory.

`.hapaCatalog` is a larger domain node built on the same contract. It owns typed local commercial projections and gives registry-linked Hapa agents modular Operator Shells for geography, product, brand, portfolio, channel, supplier, and cross-functional scopes. Its Card Multiverse preserves source/schema/semantic/lineage axes across Avatar Builder, Dev Proto, Hell Week, and evolving providers; its Storefront adds compare, named Decks, Avatar Equip proposals, Owned entitlements, and source-aware merchandising; its analytics layer adds governed metrics, semantic planning, watches, reports, and evidence descent. Overwind still owns acknowledged Card identity/history/lineage, the Agent Registry still owns stable identity/discovery, and presentation never grants authority. See [HAPA_CATALOG.md](HAPA_CATALOG.md).

### Layer 3: Operator & Creative Surfaces (Apps + Viz)
- **hapa-dev-proto**: The primary daily driver app (cards, workspaces, projections, chat flows).
- **hapa Node Space** (the Electron app + `site/` in this repo): Ecosystem map, live-ish inventory, protocol cards & flows, music, wiki reader, local context provider.
- **Black Horizon Fleet** (`hapa-space` Unity project): The current flagship operator visualization. Every registered node appears as a ship in a fleet. You select, focus, enter interiors, see telemetry panels, play duty cards, route commands from phone/keyboard/WebSocket, and see Overwatch state mirrored. Generated data contracts (fleet manifest, ship cards, room panels, telemetry sidecars, authority envelopes, etc.) are the bridge between the compiler/workspace and the runtime scene.
- Phone deck bridge + WebSocket command relay (pairing, motion, interior camera pose, safe commands).
- Various viewers (wiki viewer, aholo splat viewer, avatar dashboard, living comic, etc.).
- Focused work surfaces include Wisdom Studio, Avatar Builder, Roomlet, the
  Subscriber App static concept, Red Team Watchtower, and Hapa Trellis. Each
  retains the narrower role and maturity boundary declared in its own README.
- Generated artifacts in `site/generated/` (node icons, protocol flows JSON, protocol cards images, video thumbs, etc.).

### Layer 4: Coordination, Agents & Operations
- **.Overwatch**: The operational spine. Inventories, status boards, task inbox, runbooks per node, multi-agent kanban protocol (avatar lanes, append-only events, review gates), briefing/check-in discipline, source index, cultivation checklists, publication boundaries.
- **hapa-open-tasks-node** + **hapa-agent-registry-node**: Machine and human task/identity surfaces.
- **Multi-agent patterns**: Scoped avatar lanes (e.g. Blue=truth/data, Red=build/visuals), shared Overwatch project, explicit handoff cards, verification before "done".
- **Registry + Telemetry**: The discovery and situational awareness layer that turns a bag of processes into a queryable fleet.

## 2. How Nodes Actually Talk Today (Interop Mechanisms)

Current primary mechanisms (in rough order of prevalence):

1. **HTTP APIs + bearer auth** (the universal language)
   - Every serious node exposes `/health` + `/capabilities` + `/v1/...`.
   - Media hub demonstrates composite IDs (`node_id:uuid`) and routing across multiple backend nodes.
   - Telemetry polls others for health/capabilities/telemetry.

2. **Generated sidecars & contracts** (the glue for viz and front-door)
   - Compiler/workspace scripts emit JSON (fleet manifests, card decks, room presets, telemetry control planes, release/rollback manifests, orbit/match data, protocol flows, etc.).
   - Unity loads them from `Assets/HapaBlackHorizon/Data/Generated`.
   - The `hapa` static site and Node Space consume generated protocol cards, flows, node icons, music library, etc.
   - These are **truth-labeled** in the docs: proposal data is not canon until a review/promotion artifact says so.

3. **Registry + discovery**
   - `~/.hapa_node_registry.json` (and the older nodes.json) + telemetry node + mDNS/scan fallbacks.
   - Front door and Overwatch read these to build live-ish maps.

4. **Append-only event logs & Overwatch boards**
   - Kanban projects, review decisions, smoke reports, authority evidence.
   - Used for coordination across humans + multiple agents.

5. **Shared local filesystem + SQLite** (pragmatic, within one machine)
   - Lore Markdown + DB, media artifacts + task DB, janus event tape, lance projections, vault pointers.
   - Second Brain relation exports.

6. **Subscriber truth and accelerated retrieval**
   - Source nodes remain authoring owners. Overwind is the acknowledged subscriber truth for Hapa Cards and mirrors compact non-Card Second Brain records for retrieval.
   - Agents should query Second Brain for exact source text and provenance, and use Overwind-backed candidate/search routes for broad cross-app discovery.
   - Mirror health is verified independently; a stale HTTP process can coexist with a healthy CLI transport and current native indexes.

7. **Cards as the semantic interchange format**
   - Compressed, playable, reviewable units that carry lore + mechanics + media hooks + provenance.
   - Origins author and stage append-only events; Overwind acknowledges, preserves, and serves them; Anvil forges/evaluates; media nodes attach assets; apps consume; the wiki teaches the contract.

Bounded Hypercore/P2P behavior is implemented in Avatar Builder/Roomlet and
other prototypes, but broad distinct-network and ecosystem-wide P2P operation
is not yet primary or generally verified. Other future/hypothetical areas
include live Janus world writes from desktop, broader MCP-style tool use, and
cultivation mechanics between nodes.

**Rule of thumb**: If two nodes need to coordinate, prefer an explicit generated contract or Overwatch event over ad-hoc chat or private shared state.

## 3. The Node Contract (What Every Good Node Does)

A node that wants to be a first-class citizen in the ecosystem should provide (minimum viable + parity path):

- Clear README answering: purpose, current status, inputs, outputs, interfaces (ports, CLI, UI), related nodes, operating contract ("future agents must...").
- AGENTS.md with safe edit boundaries, verification gates, and authority notes.
- Public health + authenticated capabilities.
- At least one scriptable verification path (self-test, smoke, batch verifier) that produces machine-checkable output.
- Feature/API parity matrix (or explicit "we are still scaffold on X surface").
- HAPA_CONNECTIVITY.md + PUBLICATION_BOUNDARY.md (what this node reads/writes, what stays in vault).
- Entry in `~/.hapa_node_registry.json` with launch_config, capabilities, parity notes.
- Icon + entry in the front-door node map + wiki Nodes/ section.
- (When it participates in flows) A flow explainer + generated protocol flow JSON + process card.
- Overwatch runbook (in `.Overwatch/nodes/` or equivalent).

See `hapa-mlx-station` (excellent self-test + reference docs), `hapa-space` (manifest + detailed parity + launch helper), `hapa-lore-node`, and `hapa-telemetry-node` as current exemplars.

## 4. The Black Horizon Fleet Mental Model

This is currently the most powerful single visualization for the entire ecosystem:

- Nodes = ships in the Black Horizon fleet.
- Telemetry, health, capabilities = ship status panels and sensor data.
- Generated manifests + cards + room data = the ship's interior layout and duty stations.
- Operator (human or agent) = fleet commander who selects a ship, enters it, reads its panels, issues safe duty cards, and coordinates via the Overwatch board (the fleet comms log).
- Phone = second-screen controller (motion + commands + pairing).
- Unity runtime = the current "live" embodiment of the repo-to-ship-world loop.

The `hapa-space` project exists precisely to make the abstract node graph *feel* like a coherent operational environment. Many of the parity efforts (phone bridge, workboard interiors, docs HUD, control planes) are about closing the gap between "the map" and "the lived ship experience."

When you are confused about what a node does or how it relates to others, open the fleet (or its smoke reports + generated data) and look at the ship that represents it.

## 5. Vault vs. Source Boundary (Publication & Safety)

**Git / source (this repo and node repos)** owns:
- Code, READMEs, AGENTS.md, parity matrices, schemas, small fixtures, manifests, generated-but-redacted contracts that have passed review.
- Documentation and maps.

**Companion vault / runtime** normally owns (do not commit without an explicit
publication and provenance decision):
- Model weights, LoRAs, large media artifacts, full DBs + WALs, tokens, `.env`, real user data, app bundles, heavy vendor assets (e.g. the 3D Scifi Kit), screenshots/videos/recordings unless explicitly promoted with review.
- Raw generated exports that contain absolute paths or secrets.

Portable docs use tokens (`$HAPA_SPACE_ROOT`, `$HAPA_DESKTOP_ROOT`, `$HAPA_VAULT_ROOT`, `$HAPA_COMPILER_WORKSPACE`, etc.).

The target standard is a `PUBLICATION_BOUNDARY.md` plus pre-publish gates
(status review, full-history secret scan, JSON validation, and private-data /
large-artifact review). Coverage is not yet universal, so a repository's README,
`AGENTS.md`, manifest, ignore rules, and tracked files must be inspected
directly before a commit. Code and documentation always sync; see [Code, documentation and data](CODE_DOCS_AND_DATA.md).

**Practical rule**: If a file would be embarrassing or useless on a public GitHub repo, or if it contains machine-specific state, it belongs in the vault or is generated on demand.

## 6. Agent & Multi-Agent Operating Patterns

- Single agent: Read front-door README + target node README + AGENTS.md + git status + Overwatch current task → do the smallest verifiable increment → record in owning repo + wiki (with provenance) + Overwatch.
- Multiple agents: Use a shared Overwatch Kanban project + scoped avatar lanes + append-only event discipline + explicit verification before moving cards. See the generated flow `site/generated/protocol-flows/overwatch-multi-agent-kanban-orchestration.json` and the wiki canonical record.
- Context loss / rehydration: Start at Overwatch `ecosystem/` maps + front-door health + telemetry dashboard + wiki Node Capability Matrix.
- Writeback targets: wiki (drafts first), Overwatch events, node README updates, new flow explainers / protocol cards, Second Brain enrichment.

## 7. Current State & Known Gaps (as of this draft)

The items below are bounded observations, not an ecosystem stability guarantee. Even a well-hardened or released surface does not promote unrelated integrations out of the First Pass / Prototype Stage default.

**Well-hardened surfaces**:
- Media hub self-test protocol and multi-node routing.
- Unity fleet MVP launch/smoke/generated-data pipeline + phone bridge scaffolding.
- Per-node README + AGENTS + parity discipline.
- Overwatch briefing / check-in / cultivation protocols.
- Front-door maps and generated protocol artifacts.
- AI turn import across ChatGPT, Codex, NotebookLM, Gemini/Antigravity, Hermes, Grok, and Windsurf evidence boundaries.
- Turn/Skill/Lore consolidation, grouping refresh records, and compact Overwind mirrors for cross-app retrieval.

**Active / partial areas** (see the parity matrices in hapa-space and hapa):
- Full physical phone 6DOF + interior camera acceptance.
- Node workboard interiors in Unity (browser version exists).
- Persistent always-on HTTP surfaces for every node (many are still launch-on-demand).
- Complete live topology that stays in sync without manual map edits.
- Incremental lineage signatures are scoped by matching prior runs; a first `--changed-only` run may still select the configured limit because no matching baseline signature exists yet.
- Broader P2P / Hypercore / cultivation mechanics between nodes.

These gaps are explicitly tracked in FEATURE_PARITY.md files and Overwatch cards.

## 8. How to Keep This Document Honest

- When a major interop mechanism, new node family, or visualization surface is added, update this file + the mermaid in FLOWCHART.md + NODE_MAP + wiki Node Graph.
- When the registry shape or launch surface changes, update the quickstart and any generator that emits launch instructions.
- Run the smoke / self-test suites referenced in the relevant repos and note the date + result summary here or in Overwatch.

The architecture is deliberately **distributed but coherent**. The front door + Overwatch + wiki + telemetry + generated contracts + the fleet visualization are the things that make the many small pieces feel like one living system.

Cross-reference:
- [NODE_MAP.md](NODE_MAP.md)
- [OPERATING_MODEL.md](OPERATING_MODEL.md)
- [HAPA_PROTOCOL_STANDARDS.md](HAPA_PROTOCOL_STANDARDS.md)
- `Hapa_Worldbuilding_Wiki/Nodes/Node Graph v2.md` and `Node Capability Matrix.md`
- `.Overwatch/ecosystem/TOPOLOGY.md`, `INTERACTION_MAP.md`, `STATUS_BOARD.md`

---
*Drafted during the full ecosystem review (hapa front door, hapa-space, hapa-mlx-station, node registries, Overwatch structure, multiple node READMEs + AGENTS.md, wiki canon references). Update whenever the primary interop surfaces or mental models evolve.*
