# Hapa Glossary (Lexicon)

**Status**: `draft` (2026-06-07)
**Purpose**: A single place for the invented or overloaded terms that appear constantly across the ecosystem. Each entry includes a short definition, primary references, and example usage.

This is intentionally lightweight and cross-linked. For deep canon, go to the wiki (`Canon/`, `Systems/`, `Names/`, `Cards/`). For operations, see `.Overwatch`.

---

## Core Concepts

**The Hapa Taxonomy** (draft 0.1.0)
Words that should mean the same in every Hapa tool. Not every tool follows them yet, and `ADOPTION.md` beside the standard says which. Definitions, examples and the shared shape: `$HAPA_DESKTOP_ROOT/hapa-overwatch-dashboard/docs/standards/hapa-taxonomy/0.1.0-draft.1/TAXONOMY.md`.

- **`$Task`**: the smallest piece of work that can be estimated, with a clear end.
- **Story**: Tasks that together make one thing possible, with their order.
- **Epic**: Stories that together make something larger.
- **`<quest: …>`**: somebody wants something to happen, as small as a Task or as large as many Epics. Who asked and who finished it always stays on record. Rewards can be added at any time.
- **`&Party`**: people and Agents who work on one Quest together.
- **`@Avatar`**: somebody who stays the same over time and has a memory.
- **`@Agent`**: one instance of an Avatar at work, with memories of its own.
- **`#Guild`**: where Avatars belong for a craft, with a stream and a memory they share.
- **Front** (`~looter-shooter`): an area of work with an identity of its own: a name and a sign. One or many of us push it forward. It can be closed, which means it rests. It never ends.
- **`*Card`**: a Hapa object that follows the Card standards. What lies on a board is a Task.
- **`^Node`**: a Hapa application that follows the Base Hapa Node Standard.

**.hapaCatalog**
Hapa's local-first, agent-native retail and distribution environment, source-aware Card Multiverse, buyer Storefront, and governed analytics workbench (`hapa-catalog-node`). It owns typed catalog/item and commerce projections, inventory, forecasts, commercial decisions, governed actions, outcome evidence, and learning. Registry-linked Operator Shells attach explicit business scope, policy, capital, and authority to stable Hapa agent identities.
It is a first-class Card origin and subscriber: it owns commerce/governance authoring and local product, offer, party, rights, inventory, composition, merchandising, and analytics projections, while Overwind owns acknowledged Card history/search/lineage and serves candidates through Elasticsearch plus hot hydration through Redis/Postgres. Card identity, product, offer, entitlement, Deck membership, Avatar Equip proposal, and owned edition remain separate facts.
- See: `docs/HAPA_CATALOG.md`, `docs/UNIVERSAL_HAPA_CARD_PLANE.md`, and `hapa-catalog-node/README.md`.

**Black Horizon / Black Horizon Fleet**
The current flagship operator visualization and mental model. Nodes are represented as spacecraft ("ships") in a fleet. The Unity project `hapa-space` renders the fleet, ship interiors, telemetry panels, and duty cards. The "repo-to-ship-world loop" turns source manifests into live 3D operational surfaces.
- Primary: `hapa-space` (README, manifest, FEATURE_PARITY, API_PARITY), generated fleet data in `Assets/HapaBlackHorizon/Data/Generated`.
- Related: Overwatch board, phone deck bridge.

**Card (Hapa Card)**
A compressed, playable, reviewable unit of meaning. Cards carry lore, mechanics, media hooks, provenance, and often point back to wiki pages or raw sources. They are the primary semantic interchange format between canon, generation nodes, apps, and memory systems.
- Anvil node forges/evaluates them.
- Media nodes attach image/video/audio assets.
- Apps (dev-proto, Node Space) present card libraries.
- Wiki records card seeds, exports, and canonized versions.
- See: wiki `Cards/`, `hapa-anvil-node`, protocol cards in `site/generated/protocol-cards/`.

**Overwind Card subscriber truth**
The acknowledged, append-only fleet record for Hapa Cards. Origin nodes retain native authoring custody and publish immutable events. Overwind Postgres stores accepted history and lineage; Redis and Elasticsearch are efficient, rebuildable serving projections. Offline node caches must be labeled `local-stale`, never current truth.
- See: `docs/UNIVERSAL_HAPA_CARD_PLANE.md` and `hapa-overwind-node/docs/UNIVERSAL_HAPA_CARD_EVENT_LINEAGE_CONTRACT.md`.

**Canon**
The authoritative body of lore, systems, names, cards, and world facts. Lives primarily in the Hapa Worldbuilding Wiki under `Canon/`. Distinguished from drafts, development notes, and operator observations.
- Key pages: `Introduction for Humans.md`, `Introduction for AIs.md`, `World Bible.md`, `Living Canon Map.md`.

**Janus (Janus World Node)**
The local world-truth kernel. An append-only event-sourced SQLite service that records world events and derives snapshots/state. Used by simulations, desktop surfaces, and any component that needs a durable, queryable history of "what happened in the world."
- Node: `hapa-janus-world-node` (~8741 in recent registry).
- Related: spaceship desktop hijack, generated data for Unity.

**Lance (Lance Node)**
The projection, indexing, and embedding layer. Turns cards, wiki chunks, and multimodal records into fast-queryable structures (often with embeddings). Powers "Second Brain" recall, search, and retrieval-augmented experiences.
- Node: `hapa-lance-node`.

**Lore Node / Bardic Record**
The chronicle and searchable memory service. Ingests human-readable Markdown (daily progress, reflections, pilot quotes, canon decisions), stores it in SQLite with full-text search, and exposes record + query APIs.
- Node: `hapa-lore-node` (~8734).
- Complements the big wiki (which is more structured canon) and Overwatch (which is operational evidence).

**Overwatch**
The operational knowledgebase and coordination system (`.Overwatch` folder + `hapa-open-tasks-node` + kanban boards). Contains inventories, status boards, task inboxes, node runbooks, multi-agent protocols, briefing/check-in discipline, source indexes, and cultivation checklists.
- Default board URL in hapa-space: `http://127.0.0.1:5181/`.
- Critical for agents: shared projects, avatar lanes, append-only events, review gates, evidence recording.

**Phamiliar / Phamiliars**
Companion entities / avatars / familiars in the Hapa universe. Often tied to agent roles (e.g. Thor the Chaos-Kitty, Tom the Protector) and to visual identity (avatar generation pipelines).
- See wiki `Names/`, avatar node work, and character sheets.

**Protocol Card / Flow Explainer / Process Flow Card**
Standardized, teachable, reusable artifacts that capture multi-node or cross-surface behaviors.
- A **Flow Explainer** is the wiki + generated JSON description of a flow.
- A **Protocol Card** is the visual/ playable compression of that flow (see `site/generated/protocol-cards/` and `site/generated/protocol-flows/`).
- Examples: `overwatch-multi-agent-kanban-orchestration`, `black-horizon-repo-to-ship-world-loop`, `hapa-sequential-pass-triad`.
- Created via the "Make Flow + Explainer" tooling in the Node Space.

**Second Brain**
The durable, queryable, relation-rich memory layer (distinct from transient chat context or raw wiki). Fed by wiki exports, node artifacts, lance projections, lore entries, and operator activity. Provides recall surfaces for agents and apps.
- Related: `hapa_second_brain`, lance node, various "enrichment" skills and exports.

**Ship (in fleet context)**
A node rendered as a spacecraft in the Black Horizon fleet visualization. Selecting a ship, focusing it, entering its interior, and viewing its telemetry panels is the primary way operators (human or agent) interact with the live state of that node in the Unity surface.

**Telemetry Node (the Lighthouse)**
The observability, discovery, and Overwatch bridge service. Polls nodes for health/capabilities, maintains a SQLite view of the fleet, serves a dashboard, and helps every other component answer "what exists and how do I talk to it?"
- Node: `hapa-telemetry-node` (~8730).
- Powers the node registry, front-door service views, and situational awareness.

**Vault (`$HAPA_VAULT_ROOT`)**
The private companion location for everything that does not belong in public/source git: heavy assets, model weights, generated media, full runtime DBs, tokens, secrets, large vendor kits, app bundles, personal recordings, etc.
- Source repos contain only pointers, manifests, rebuild instructions, or small redacted contracts.
- Every major component has a `PUBLICATION_BOUNDARY.md`.

## Supporting Terms & Patterns

**AGENTS.md**
The per-repo (or per-node) operating contract for AI agents and future Codex-style workers. Almost every Hapa source directory has one. It defines safe edit boundaries, verification gates, authority rules, and what must be read before touching anything.

**Anvil Node**
The card standardization, evaluation, and forging service. Raw ideas or seeds go in; usable, reviewed, artifact-emitting cards come out.
- Node: `hapa-anvil-node`.

**Avatar Node**
Handles generation and metadata for character/avatar/phamiliar variants (often using media nodes + Trellis or similar 3D pipelines).
- Node: `hapa-avatar-node`.

**Breathline / Musical Memory**
The idea that songs and music function as compressed emotional or narrative memory packets ("every song is a zip file for feeling"). Tied to the song registry, music nodes, and certain canon systems.
- See wiki `Systems/breathline-musical-memory-encoding.md` and `song-compression...`.

**Campfire (key, Save Point)**
A small file that brings a whole state back: a conversation, a project, or somebody with a call-sign. The test: could both of us get back from this alone? Also a place where people and agents sit down and leave something for each other. Three Campfires make a hot tub, three hot tubs a Carrack. All of them: `overwatch campfires`, or the place Campfires in the Hapa Overwatch Dashboard. Not the same as Hapa-Campfire, the fire one can watch.

**To cultivate**
To gather what happened, distill it, put things side by side, keep some, turn some down, add what is new, and lose nothing. Calder also says: consolidate our gains. What remains of it is a Campfire. Since January 1, 2027 it is also seven steps before a choice that gives something its shape: [Cultivate](CULTIVATE.md). The Suite below is one tool with that name.

**Cultivation (Cultivation Suite / Mechanics)**
The growth, need-minting, evolution, and long-term persistence systems for cards, agents, worlds, and the ecosystem itself. Still heavily in prototype/exploration (see `hapa-cultivation-suite`).

**Feature Parity Matrix / API Parity Map**
Documents (one per major surface) that map every important capability across API / CLI / UI / Data source / Auth / Verification surfaces and label the status (`verified`, `partial`, `scaffold`, `blocked`, `deprecated`). See `hapa-space/docs/FEATURE_PARITY.md` and `hapa-space/docs/API_PARITY.md` plus the one in the hapa front door.

**Flow Explainer Protocol / Make Flow + Explainer**
The standardized way of turning a multi-node or cross-surface behavior into a documented, generated, reviewable artifact (wiki page + JSON sidecar + protocol card + process flow entry). See `docs/MAKE_FLOW_AND_EXPLAINER_PROTOCOL.md` and `PROCESS_FLOW_EXPLAINER_REGISTRY.md`.

**Hapa Node App Standard (or "Node Contract")**
The collection of surfaces and disciplines a node should implement to be a good ecosystem citizen: README + AGENTS.md + health/capabilities + CLI/UI parity + self-test output shape + publication boundary + registry entry + icon + wiki node page + Overwatch runbook.

**Media Node / MLX Station / Media Hub**
`hapa-mlx-station`. The Apple Silicon image (and media) generation station. Runs one or more worker nodes behind a hub/router that does load-balancing, composite task IDs, and admin self-tests. Exemplar of the self-test protocol and hub routing pattern.
- Default ports: node ~8723, hub ~8726 (when co-located), keys ~8733.

**Node Registry (`~/.hapa_node_registry.json`)**
The machine-readable launch and capability catalog for the local constellation. Contains per-node `launch_config` (command, cwd, env), `default_port`, `capabilities`, `parity` notes, desktop launcher info, etc. The telemetry node and front-door tools consume it.

**Operator Alpha Launch**
The one-command (or minimal) readiness + launch helper for the Black Horizon fleet MVP. Lives in `hapa-space/scripts/operator_alpha_launch.py`. Can start companion services and open Unity in the correct scene + Play Mode.

**Publication Boundary**
The older name for the line between code and data. Code and documentation always sync; what a running copy made follows the node's `.hapa/sync.json`. See `CODE_DOCS_AND_DATA.md`. An old `PUBLICATION_BOUNDARY.md` describes what belongs in the vault and is no reason to hold a push.

**Review Gate / Authority Grant / Rollback Note**
The safety discipline for any action that crosses from "local experiment" into "shared canon / persistent state / promoted asset":
- An Overwatch task or checkpoint must exist.
- Explicit human (or recorded) authority scope.
- Evidence appended to the board.
- Rollback notes preserved.
- Verification before claiming completion.

**Self-Test Protocol**
A standardized harness (especially mature in the media hub) that exercises health, capabilities, node spawning, multi-node routing, generation, asset download, and cleanup, then emits a single JSON report with `ok`, per-step results, task summaries, download probes, and timings. Usable from CLI, admin API, and UI.

**Sequential Pass Triad**
A working pattern: "For The Throat" (fast acceptable output), "Every Which Way" (explore alternatives + appendable lanes), "With Flair" (production value + teaching artifacts). Documented as a protocol flow.

**Ship Card / Duty Card**
Cards that are specifically tied to nodes/ships in the fleet visualization. Used for telemetry duties, operator actions, and visualizations inside ship interiors.

**Source Index / Provenance**
The discipline of always recording where an idea, artifact, card, or decision originally came from (raw chat export, wiki page, human pilot quote, external reference, previous agent pass, etc.). Stored in wiki provenance pages, Overwatch, and sidecar metadata.

**Truth Hierarchy**
The ordering used when facts appear to conflict: live endpoints + code > wiki canon > Overwatch operational evidence > front-door maps > secondary projections.

---

## Quick Reference by Layer

- **Memory/Canon**: Canon pages, Lore Node, Lance, Janus, Second Brain, provenance.
- **Nodes/Services**: Everything with a port in the registry + its README/AGENTS.
- **Operator Surfaces**: hapa Node Space (desktop + site), hapa-dev-proto, Black Horizon fleet (Unity), phone deck.
- **Coordination**: Overwatch (boards + runbooks), telemetry node, open-tasks-node, agent-registry-node, multi-agent kanban protocol.
- **Generation**: MLX media hub + workers, avatar node, song registry, 3D pipelines (lito/trellis), mugen, etc.
- **Safety/Process**: AGENTS.md files, publication boundaries, feature parity matrices, self-tests, review gates, flow explainers, cultivation checklists.

When you encounter an unfamiliar term, search this glossary first, then the wiki `Operations/` or `Systems/` folders, then the relevant node's AGENTS.md or CAMPFIRE.md.

---
*Maintained as a living front-door artifact. Add entries when a new overloaded or Hapa-specific term appears in multiple places. Cross-link aggressively.*
