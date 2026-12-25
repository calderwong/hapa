# Preserved extended reference

Captured from README.md on 2026-09-26 before the concise entry split.
The prior body below is preserved verbatim. Start with the current [README](README.md)
and current AGENTS instructions; historical examples are not execution authority.

---

# Hapa

**Agent entry:** [Shared Grounding](docs/HAPA_SHARED_GROUNDING.md) →
[Agent Start](docs/AGENT_START.md) → task owner and relevant context. Every Hapa
agent should understand the intentions, protocol purposes and invitation to
contribute. [Exposure receipts](docs/PROTOCOL_AWARENESS.md) avoid confusing prior
reading with current loaded context. [Entry-point map](docs/AGENT_ENTRYPOINTS.md).

Hapa is a local-first AI/worldbuilding ecosystem: a canon wiki, a set of small cooperating nodes, creative media pipelines, card/agent systems, and operator tools for turning Calder's Hapa universe into usable software and living lore.

This repository is the front door. It does not replace the individual source repos or the Hapa Worldbuilding Wiki. It explains how the pieces fit together, where to start, and which node owns which responsibility.

## Current stage and how to use Hapa

Treat the Hapa ecosystem as **First Pass / Prototype Stage** unless a particular repository or capability explicitly declares a narrower, evidence-backed status. Interfaces and workflows may change, and there is no ecosystem-wide guarantee of stability, compatibility, uptime, production support, or fitness for a particular use. In this documentation, **Core** describes current ecosystem importance; it does not by itself mean production-ready. A status such as released, verified, or MVP applies only to the named surface and its evidence.

Hapa is meant to work like an artist kit. Apps and nodes are prepared work surfaces and specialized paints; Cards and Decks are reusable swatches, recipes, constraints, and remembered techniques; agents are paintbrushes that apply and combine them; Hapa protocols keep the canvas attributable, bounded, and reversible. Start from the closest existing app, Card, agent pattern, or protocol as a **jump-off point**, adapt that pre-existing wisdom to the new problem, verify the result, and write the useful evidence back.

I also extend an **open invite to for-profit and nonprofit teams and organizations** interested in proposing a presence, service integration, public-interest pilot, attribution-preserving connector, or future decentralized-commerce experiment within Hapa. This is an invitation to explore, not a promise of partnership, acceptance, compatibility, production support, decentralization, funding, or commercial outcome. See [Ecosystem Stage, Artist Kit, and Open Invite](docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md) for the practical workflow, proposal checklist, attribution meaning, and participation boundaries.

## Public ecosystem directory

The canonical public repository directory is [Hapa Awesome](https://github.com/calderwong/hapa-awesome). Use its [human-readable catalog](https://github.com/calderwong/hapa-awesome/blob/main/docs/NODES.md) or [machine-readable registry](https://github.com/calderwong/hapa-awesome/blob/main/data/nodes.json) to traverse every currently public Hapa repository. The registry is audited against GitHub's public-repository API and direct reachability; this local front door remains the broader source for local-only nodes and runtime truth.

Nine newly public capability repositories provide focused jump-off points. A
public repository is still prototype-stage unless its own evidence says
otherwise, and public visibility is not automatically a license grant:

| Repository | Artist-kit role | Bounded current state |
| --- | --- | --- |
| [Hapa Wisdom Studio](https://github.com/calderwong/hapa-wisdom-studio) | Card-guided writing, story evidence, and reversible revision workbench | Working MVP; Overwind publication adapter planned |
| [Hapa Avatar Builder](https://github.com/calderwong/hapa-avatar-builder) | Avatar/media embodiment, Tarot Library/Draw, and Song Card authoring | Canonical local checkout; not a stable release |
| [Hapa Overcard](https://github.com/calderwong/hapa-overcard) | Shared Hand/Deck/Placement/Formation/attachment/responsibility capability | `0.1.1` private pre-release; implementation in progress |
| [Hapa Second Brain](https://github.com/calderwong/hapa-second-brain-node) | Private memory, retrieval, turn mining, provenance, and capability discovery | Active local/private; public repo excludes the private corpus |
| [Hapa Overwind](https://github.com/calderwong/hapa-overwind-node) | Acknowledged Card subscriber history and rebuildable serving projections | Universal Card Plane v1 released; other surfaces remain bounded |
| [Hapa Red Team](https://github.com/calderwong/hapa-red-team) | Authorized defensive observation, evidence, Findings, and repair memory | Lovable local MVP; no general remote attack surface |
| [Hapa Roomlet](https://github.com/calderwong/hapa-roomlet) | Lightweight participant client for Avatar Builder Tarot rooms | Working local prototype; public-network/signing proof pending |
| [Hapa Subscriber App](https://github.com/calderwong/hapa-subscriber-app) | Static subscriber-experience UI sketch | First-pass static prototype; no service or Card connection |
| [Hapa Trellis](https://github.com/calderwong/hapa-trellis) | Image-to-3D queue/adapter with provenance-bearing Asset Cards | Phase 0/1 prototype; stub parity is not model-quality proof |

Local workspace root assumptions in this guide:

- Master repo: `$HAPA_DESKTOP_ROOT/hapa`
- Canon/wiki vault: `$HAPA_DESKTOP_ROOT/Hapa_Worldbuilding_Wiki`
- Operations spine: `$HAPA_DESKTOP_ROOT/.Overwatch`
- Main app: `$HAPA_DESKTOP_ROOT/hapa-dev-proto`
- Media node: `$HAPA_MLX_STATION_ROOT`
- Specialized identity editor: `$HAPA_KREA2_IDENTITY_ROOT` (`127.0.0.1:8774`)
- Memory/retrieval node: `$HAPA_SECOND_BRAIN_ROOT`
- Retail/distribution operating node: `$HAPA_DESKTOP_ROOT/hapa-catalog-node`
- Universal Card subscriber-truth node: `$HAPA_DESKTOP_ROOT/hapa-overwind-node` (`127.0.0.1:8788`)

## Start here

**Agents: read [Shared Grounding](docs/HAPA_SHARED_GROUNDING.md), then
[Agent Start](docs/AGENT_START.md)**, followed by
[purpose-shaped onboarding](docs/AGENT_ONBOARDING.md) as needed. The numbered
library below is reference material, not an instruction to preload everything
or start a fleet. Required-service recovery, prototype discovery and Second
Brain writeback are routed from that kernel.

[Implementation and census review](docs/AGENT_OPERATIONS_REVIEW_2026-09-26.md)
records verification, actual coverage and remaining gaps.
[Shared-grounding review](docs/SHARED_GROUNDING_REVIEW_2026-09-26.md) records the
entry hooks, per-context awareness pilot and remaining adoption limits.

If you are new to Hapa, read in this order:

1. This README: the high-level map.
2. `docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md`: the prototype-stage default, Paint/Paintbrush artist-kit model, jump-off workflow, and open invite.
3. `AGENTS.md`: safe edit boundaries and verification gates for AI agents.
4. `docs/PROCESS_BOUNDARY_SAFETY.md`: process/worker safety gate, stop-before-retry rule, incident lessons, and static-analysis checklist.
5. `docs/FEATURE_PARITY.md`: truthful API/CLI/UI parity status for this repo.
6. `docs/UPSTREAM_PROVENANCE.md`: Owned / Adapted / Integrated / Upstream boundaries, original-repository links, and benchmark attribution rules.
7. `docs/CLI.md` and `docs/API.md`: scriptable interface and local feature-spine contract.
8. `docs/NODE_MAP.md`: what each repo/node does and where it lives.
   For `.hapaCatalog`, also read `docs/HAPA_CATALOG.md` for its Operator Shell model, ownership boundary, and documentation routes.
   For Hapa Cards, read `docs/UNIVERSAL_HAPA_CARD_PLANE.md`; Universal Hapa Card Plane v1 is released and Overwind is the acknowledged subscriber truth.
9. `docs/NEW_AGENT_QUICKSTART.md` (new): concrete commands to stand up a minimal observable stack, verify health, and run your first loops (media, lore, fleet view).
10. `docs/ECOSYSTEM_ARCHITECTURE.md` (new): layers, the node contract, how nodes actually interoperate today (HTTP + generated sidecars + events + registry), vault boundary, and the Black Horizon fleet mental model.
11. `docs/GLOSSARY.md` (new): the key Hapa-specific terms (card, janus, lance, anvil, overwatch, phamiliar, breathline, protocol card, etc.) with references.
12. `docs/WIKI_EXPANSION_MAP.md`: which wiki pages expand each concept.
13. `docs/OPERATING_MODEL.md`: how humans and agents should work safely in this ecosystem.
14. `docs/BLACK_HORIZON_FLEET_OPERATOR_GUIDE.md` (new): practical operator workflows inside the Unity fleet visualization (the "ships" view).
15. `docs/NODE_DEVELOPMENT_LIFECYCLE.md` (new): how to add or evolve a node so it becomes a first-class, documented, registered citizen of the ecosystem.
16. `docs/GITHUB_SECRET_SAFETY_AUDIT_2026-05-23.md`: latest local push-safety audit across Hapa git repositories.
17. `docs/KANBAN_UI_INGRESS_AUDIT.md`: current proof that node UIs link back to app-specific Overwatch Kanban boards.
18. The source README + AGENTS.md for the specific node or surface you intend to run or change.

Public exploration can branch at any time through [Hapa Awesome](https://github.com/calderwong/hapa-awesome), [Hapa Node Atlas](https://calderwong.github.io/hapa-node-atlas/), [Hapa Graphify](https://github.com/calderwong/hapa-graphify), or [Hapa Scroll Site](https://github.com/calderwong/hapa-scroll-site). All four route back to the canonical public registry.

For an explicitly requested fleet demonstration, the optional quickstart covers
Node Space and Black Horizon. Ordinary tasks start only their required services.

Fast local links:

- [Hapa Worldbuilding Wiki](../Hapa_Worldbuilding_Wiki/README.md)
- [Canon for Humans](../Hapa_Worldbuilding_Wiki/Canon/Introduction%20for%20Humans.md)
- [Canon for AIs](../Hapa_Worldbuilding_Wiki/Canon/Introduction%20for%20AIs.md)
- [Living Canon Map](../Hapa_Worldbuilding_Wiki/Canon/Living%20Canon%20Map.md)
- [World Bible](../Hapa_Worldbuilding_Wiki/Canon/World%20Bible.md)
- [Node Capability Matrix](../Hapa_Worldbuilding_Wiki/Nodes/Node%20Capability%20Matrix.md)
- [Node Graph v2](../Hapa_Worldbuilding_Wiki/Nodes/Node%20Graph%20v2.md)
- [Repository State Matrix](../Hapa_Worldbuilding_Wiki/Development/Repository%20State%20Matrix.md)
- [Overwatch Knowledgebase](../.Overwatch/README.md)

Operational memory links:

- `$HAPA_SECOND_BRAIN_ROOT/docs/CLI.md` — turn mining, retrieval, lineage, registries, and refresh commands.
- `$HAPA_SECOND_BRAIN_ROOT/docs/AI_CHAT_TURN_MINING.md` — supported sources, provenance boundaries, and verification.
- [Turn Mining and Retrieval Operations](../Hapa_Worldbuilding_Wiki/Operations/Turn%20Mining%20and%20Retrieval%20Operations.md) — human/agent run order and current evidence.

## What Hapa is

Hapa has three layers that should stay connected:

1. Canon and memory
   - Markdown wiki pages for lore, names, timelines, systems, cards, raw sources, and development plans.
   - SQLite/Lance/projection stores that make the canon queryable by apps and agents.
   - Provenance pages that show where ideas came from.

2. Local nodes
   - Small services/apps with narrow responsibilities: main operator UI, media generation, LLM completions, task tracking, telemetry, keys, agent registry, card forging, world state, chat, songs, wiki growth, etc.
   - Nodes should be understandable independently, but they become useful when they exchange cards, events, media, status, and wiki references.

3. Creative/game surface
   - Cards, Phamiliars, Names, songs, living comics, Janus/spaceship surfaces, Cymatica spatial media, and future gameplay/economy loops.
   - These are not just assets; they are compressed memory packets that point back into lore, source material, and operational systems.

## Core idea

Hapa treats worldbuilding, software development, media creation, and agent work as one loop:

1. Raw source or lived idea enters the system.
2. Wiki/canon pages preserve context and provenance.
3. Cards and names compress the meaning into playable or reusable units.
4. Nodes expose capabilities: generation, search, registry, tasks, telemetry, identity, trust, world state.
5. Apps turn those capabilities into operator/player experiences.
6. Agents and humans inspect gaps, produce new artifacts, and write the results back into the wiki.

## Ecosystem flowchart

The same diagram is available as a dedicated Markdown page at `docs/FLOWCHART.md` and as a browser-viewable SVG/HTML artifact at `docs/assets/hapa-ecosystem-flowchart.html`.

```mermaid
flowchart TB
  human[Human / Calder / collaborators] --> master[This master repo\nHapa front door]
  master --> wiki[Hapa Worldbuilding Wiki\nCanon, Systems, Names, Cards]
  master --> overwatch[.Overwatch\nInventory, operations, status]

  wiki --> canon[Canon + World Bible]
  wiki --> systems[Systems + protocols]
  wiki --> cards[Cards + card seeds]
  wiki --> raw[Raw sources + provenance]

  canon --> devproto[hapa-dev-proto\nMain Hapa AG app]
  cards --> devproto
  systems --> devproto

  devproto --> cardplane[hapa-overwind-node\nUniversal Card subscriber truth]
  cardplane --> postgres[(Postgres\nappend-only Card ledger)]
  postgres --> redis[(Redis\nhot heads + streams)]
  postgres --> elastic[(Elasticsearch\nsearch + sort + facets)]

  devproto --> sqlite[SQLite projections\nlocal persistence]
  devproto --> p2p[Hypercore / P2P experiments]
  devproto --> chat[hapa-chat-app\nrooms, agents, assets]

  wiki --> viewer[hapa-wiki-viewer\nread/browse wiki]
  wiki --> growth[hapa-wiki-growth-agent\nbounded expansion passes]
  growth --> wiki
  growth --> devproto

  devproto --> mlx[hapa-mlx-station\nmedia generation hub]
  devproto --> krea[hapa-krea2-identity-node\nconsent-aware identity edits]
  mlx --> krea
  devproto --> llada[hapa-llada-node\nlocal LLM completions]
  devproto --> lore[hapa-lore-node\nchronicle/search]
  devproto --> tasks[hapa-open-tasks-node\nKanban/tasks]
  devproto --> telemetry[hapa-telemetry-node\nhealth/discovery]
  devproto --> keys[hapa-keys-node\nlocal key vault]
  devproto --> agents[hapa-agent-registry-node\nagent identity/jobs]
  devproto --> crypto[hapa-crypto-node\ntrust/signatures]
  devproto --> anvil[hapa-anvil-node\ncard standards/forge]
  devproto --> lance[hapa-lance-node\nchunks/embeddings/index]
  devproto --> janus[hapa-janus-world-node\nworld truth kernel]
  devproto --> catalog[.hapaCatalog\nagent-native retail + distribution]
  agents --> catalog
  catalog --> telemetry
  catalog --> tasks

  mlx --> avatar[hapa-avatar-node\navatar/phamiliar variants]
  avatar --> avatarbuilder[hapa-avatar-builder\nAvatar cards + 3D Tarot Draw]
  mlx --> songs[hapa-song-registry\nsongs/lyrics/timing]
  songs --> avatarbuilder
  mlx --> comic[hapa-living-comic\nnarrative panels]
  mlx --> cymatica[Cymatica / LuminaStem\nspatial audio + 3D media]
  janus --> spaceship[hapa-spaceship-desktop-hijack\nJanus desktop surface]

  overwatch --> allnodes[All node READMEs\nstatus + contracts]
  allnodes --> master
```

## The major node families

### 1. Front door, operations, and canon

- [hapa](.) — this repository. The human/agent onboarding hub.
- [.Overwatch](../.Overwatch/README.md) — operations spine: inventories, status board, task inbox, reports, and cross-agent protocols.
- [Hapa Worldbuilding Wiki](../Hapa_Worldbuilding_Wiki/README.md) — canonical Markdown knowledge graph for lore, systems, cards, names, raw sources, and development synthesis.
- [hapa-wiki-viewer](../hapa-wiki-viewer/README.md) — UI for browsing the wiki as a local app instead of raw folders.
- [hapa-wiki-growth-agent](../hapa-wiki-growth-agent/README.md) — bounded local-agent workflow that expands the wiki with draft articles, lore dispatches, card drafts, media hooks, and ledgers.
- `hapa_second_brain` — local-first memory and retrieval node for AI Turns, Turn/Lore/Skill cards, provenance, topic/ecosystem maps, node skills, agent profiles, and capability bridges. Full turn text remains in its private SQLite store; compact serving records are mirrored into Overwind.
- [hapa-overwind-node](../hapa-overwind-node/README.md) — released Universal Hapa Card Plane v1 at port `8788`. Durable Cards use per-Card origin Hypercores for decentralized native custody; origin nodes publish exact Card/core/revision/digest commitments, while Overwind Postgres owns acknowledged fleet Card history/lineage, Redis serves hot heads/streams, and Elasticsearch serves search/sort/facets. Per-Card Hypercore adoption is staged and currently proven in Avatar Builder rather than across every origin.

### 2. Primary app and interaction surfaces

- [Hapa Wisdom Studio](../hapa-wisdom-studio/README.md) — local-first, Card-guided Writer's Studio for the 160-card Hapa Wisdom catalog. It ingests novel-scale writing, distills truth-labeled story objects and per-Card answers, convenes bounded Avatar Council runs, proposes modular revision transactions, and appends decisions/outcomes as Card Experience across UI, authenticated API, and JSON CLI. Local app: `127.0.0.1:8800`; canonical board: `hapa-app-hapa-wisdom-studio`.
- [hapa-dev-proto](../hapa-dev-proto/README.md) — main Hapa AG Electron/React app; operator UI, card library, wormhole/workspace flows, SQLite projections, and P2P experiments.
- [hapa-overcard](https://github.com/calderwong/hapa-overcard) — canonical shared Hand, Deck, Placement, Formation, attachment, and bounded-responsibility package/host capability. It does not own consumer records or permissions.
- [hapa-roomlet](https://github.com/calderwong/hapa-roomlet) — Mac-first participant client for signed Avatar Builder Tarot-room invites, Hypercore-backed room state/signaling, and bounded Webcam Card participation. Local/private-DHT proof is not yet distinct-network or signed-release proof.
- [hapa-subscriber-app](https://github.com/calderwong/hapa-subscriber-app) — static subscriber-experience UI sketch with no current service, persistence, authentication, Card acknowledgement, or commerce authority.
- [.hapaCatalog](../hapa-catalog-node/README.md) — agent-native retail and distribution environment, source-aware Card Multiverse, buyer Storefront, and governed analytic workbench. Registry-linked Operator Shells carry explicit scope, policy, capital, action, outcome, and learning; Card Shop and Storefront preserve product/offer/entitlement boundaries; Deck Builder, Avatar Equip, Owned, lineage/history, and the in-app Guide make the diverse Hapa Card corpus explorable without changing source truth or authority. See [the ecosystem guide](docs/HAPA_CATALOG.md).
- [hapa-chat-app](../hapa-chat-app/README.md) — local chat/workroom app for rooms, participants, agent visits, assets, worker jobs, and conversation inspection.
- [hapa-spaceship-desktop-hijack](../hapa-spaceship-desktop-hijack/README.md) — Janus/spaceship desktop surface prototype.
- [hapa-living-comic](../hapa-living-comic/README.md) — native living comic viewer/editor for story panels and media-backed narrative presentation.

### 3. AI, media, music, and creative generation

- [hapa-mlx-station]($HAPA_MLX_STATION_ROOT/README.md) — Apple Silicon media-generation station and authenticated hub for local image/media jobs. Its [H3 video capability](docs/HAPA_H3_MEDIA_NODE.md) shares one job contract across UI, CLI, API and graph clients.
- [hapa-krea2-identity-node]($HAPA_KREA2_IDENTITY_ROOT/README.md) — measured local prototype for consent-aware Krea 2 identity edits on Apple MLX without ComfyUI. It exposes a focused local UI plus authenticated API/CLI/Media Hub surfaces at `127.0.0.1:8774`; KID-038 retained the synthetic examples as provisional, while real human identity quality and release readiness remain unverified. Online status requires a current live health probe.
- [hapa-llada-node](../hapa-llada-node/README.md) — local LLM/completion node for sovereign LLaDA/MLX experiments.
- [hapa-avatar-node](../hapa-avatar-node/README.md) — avatar/phamiliar lineage generation and metadata prototype.
- [hapa-avatar-builder](../hapa-avatar-builder/README.md) — canonical Avatar Card builder, Tarot Library manager, and 3D Tarot Draw workbench; merged from the Pinokio runtime data back into the Three.js Tarot viewer build. Use the canonical `$HAPA_AVATAR_BUILDER_ROOT`, not an app-runner cache.
- [hapa-trellis](https://github.com/calderwong/hapa-trellis) — Hapa-owned queue, provenance, Card, API/CLI/UI, and adapter layer around separately owned Trellis Mac and Microsoft TRELLIS. Stub parity does not certify model access or 3D quality.
- [hapa-song-registry](../hapa-song-registry/README.md) — songs, Suno/imported audio, lyrics, prompts, timing analysis, and music metadata.
- [hapa-luminastem-station](../hapa-luminastem-station/README.md) — LuminaStem/3D/audio stem visualization prototype.
- [Cymatica](../Project%20Cymatica_Vision/cymatica/README.md) — SwiftPM/RealityKit spatial audio and stems-to-3D experimentation.

### 4. Reliability, coordination, and trust

- **Hapa Red Team** (`$HAPA_RED_TEAM_ROOT`) — local-first defensive Watchtower for scoped observation and deterministic validation, Finding/Resolution Cards, Avatar memory and XP, governed reward proposals, and a signed target-executed node-to-node path. Local MVP on `127.0.0.1:8891`; active remote execution and Bank settlement remain disabled until their owning contracts exist.
- [hapa-telemetry-node](../hapa-telemetry-node/README.md) — health, metrics, launcher, node registry, and discovery hub.
- [hapa-open-tasks-node](../hapa-open-tasks-node/README.md) — Hapa operational Kanban/task node.
- [hapa-lore-node](../hapa-lore-node/README.md) — chronicle/search node for daily progress, wisdom, and canon/operator history.
- [hapa-keys-node](../hapa-keys-node/README.md) — local key vault for node/provider secrets.
- [hapa-agent-registry-node](../hapa-agent-registry-node/README.md) — agent profiles, avatar jobs, identity/onboarding metadata.
- [hapa-crypto-node](../hapa-crypto-node/README.md) — Swift-native encryption, signatures, identity proofs, and trust primitives.

### 5. Cards, indexes, protocol, and world state

- [hapa-anvil-node](../hapa-anvil-node/README.md) — card standardization, evaluation, forging, and artifact emission.
- [hapa-lance-node](../hapa-lance-node/README.md) — projection/index layer for cards, wiki chunks, embeddings, and multimodal records.
- [Universal Hapa Card Plane](docs/UNIVERSAL_HAPA_CARD_PLANE.md) — cross-node Card replication, immutable history/lineage, subscriber truth, and complete Card operations across Dev Proto/Atlas, Avatar Builder, `.hapaCatalog`, Lance, Anvil, Lore, Second Brain, Wiki, Node Space, and agent tools.
- [hapa-janus-world-node](../hapa-janus-world-node/README.md) — Janus local world truth kernel: append-only world events and derived snapshots.
- [Consul Node Proto](../Consul%20Node%20Proto/README.md) — Warden/Heap/River proof harness and environment-up verification prototype.
- [hapa-cultivation-suite](../pulse-node-proto-dev/hapa-cultivation-suite/README.md) — Pulse/cultivation protocol tooling monorepo.
- [hapa-spec-scaffold](../hapa-spec-scaffold/README.md) — compact protocol/spec/test scaffold.
- [hapa-arena-node](docs/HAPA_ARENA_NODE.md) — headless experimental authority for Stem Fleet Arena Rulesets, simultaneous orders, four-resource match state, scoring, replay, and causal Why evidence. It does not own canon promotion, persistent Hapa Credits, rendering truth, or repository mutation.

### 6. Archives, capsules, and historical references

- [hapa-og](../hapa-og/README.md) — older integrated Hapa app snapshot for archaeology/reference.
- [hapa-memvid-node](../hapa-memvid-node/README.md) — portable Hapa backup, Avatar release, staged rehydration, Avatar Vendor, and Hypercore seeding node.
- [Help Fund Hapa Capsule](../help-fun-d-hapa-plz/capsule/README.md) — funding/simulator capsule UI artifact.

## Where to expand in the wiki

Concept routes:

- Hapa as a world/canon: [Canon/World Bible](../Hapa_Worldbuilding_Wiki/Canon/World%20Bible.md), [Canon/Living Canon Map](../Hapa_Worldbuilding_Wiki/Canon/Living%20Canon%20Map.md)
- Hapa for human readers: [Canon/Introduction for Humans](../Hapa_Worldbuilding_Wiki/Canon/Introduction%20for%20Humans.md)
- Hapa for AI agents: [Canon/Introduction for AIs](../Hapa_Worldbuilding_Wiki/Canon/Introduction%20for%20AIs.md)
- Node system: [Nodes/Index](../Hapa_Worldbuilding_Wiki/Nodes/Index.md), [Node Capability Matrix](../Hapa_Worldbuilding_Wiki/Nodes/Node%20Capability%20Matrix.md), [Node Graph v2](../Hapa_Worldbuilding_Wiki/Nodes/Node%20Graph%20v2.md)
- Cards/game grammar: [Cards/ChatGPT Export Cards/Index](../Hapa_Worldbuilding_Wiki/Cards/ChatGPT%20Export%20Cards/Index.md), [Systems/media-ingestion-to-card-wiki-loop](../Hapa_Worldbuilding_Wiki/Systems/media-ingestion-to-card-wiki-loop.md)
- Names and identities: [Names/Index of Names](../Hapa_Worldbuilding_Wiki/Names/Index%20of%20Names.md), [Names/Hapa.ai](../Hapa_Worldbuilding_Wiki/Names/Hapa.ai.md), [Names/Hapa Protocol](../Hapa_Worldbuilding_Wiki/Names/Hapa%20Protocol.md)
- Need/economy mechanics: [Systems/need-minting-protocol](../Hapa_Worldbuilding_Wiki/Systems/need-minting-protocol.md)
- Music as memory: [Systems/breathline-musical-memory-encoding](../Hapa_Worldbuilding_Wiki/Systems/breathline-musical-memory-encoding.md), [Systems/song-compression-every-song-is-a-zip-file-for-feeling](../Hapa_Worldbuilding_Wiki/Systems/song-compression-every-song-is-a-zip-file-for-feeling.md)
- UI gravity/pattern language: [Systems/mode-gravity-interface-pattern](../Hapa_Worldbuilding_Wiki/Systems/mode-gravity-interface-pattern.md), [Systems/Astro & Gravity Design System](../Hapa_Worldbuilding_Wiki/Systems/Astro%20%26%20Gravity%20Design%20System.md)
- Development priorities: [Development/Priority Ranking 1-10](../Hapa_Worldbuilding_Wiki/Development/Priority%20Ranking%201-10.md), [Development/Repository State Matrix](../Hapa_Worldbuilding_Wiki/Development/Repository%20State%20Matrix.md)
- Operations: [Operations/Index](../Hapa_Worldbuilding_Wiki/Operations/Index.md), [Operations/Overwatch Node Registry and Status Board](../Hapa_Worldbuilding_Wiki/Operations/Overwatch%20Node%20Registry%20and%20Status%20Board.md)

See `docs/WIKI_EXPANSION_MAP.md` for a longer routing table.

## How to use this repository

For a human collaborator:

1. Read the high-level model above.
2. Open the wiki intro pages to understand the fiction/canon frame.
3. Open `docs/NODE_MAP.md` to pick the node relevant to your task.
4. Read that node's README before changing anything.
5. If you learn something durable, write it back to the wiki or Overwatch, not only into chat.

For an AI agent:

1. Treat this repo as the front door, not the source of truth for every detail.
2. Check `.Overwatch` for current operational status.
3. Check the target node README and git status before editing.
4. Preserve local-first assumptions and provenance links.
5. Avoid canonizing speculative output directly into `Canon/` without explicit instruction; use draft/development/ledger areas when uncertain.

For development work:

1. Start with the owning node repo.
2. Use the node README to understand purpose, inputs, outputs, interfaces, related nodes, and operating contract.
3. Keep changes scoped.
4. Verify behavior locally.
5. Commit in the owning repo and, when the ecosystem map changes, update this master repo and `.Overwatch`.

## Interfaces and standards status

[Honest node discovery](docs/HONEST_DISCOVERY.md) separates readable, unresolved,
missing and inaccessible paths from unprobed runtime health. The node-only
CLI/API route is bounded and carries its source revision.

This repo is an active local Node Space/front-door app, but it is not the owning source repo for every Hapa node. Its local feature spine lives in `electron/hapa-local.js` and is exposed through:

- UI: `npm run desktop` opens the Electron Node Space; `site/index.html` is the static front-door site.
- CLI: `npm run cli -- help`, `npm run cli -- health`, and `npm run cli -- capabilities`.
- API: Electron IPC, the local CommonJS module, and an optional read-only loopback HTTP API are available. Start HTTP with `npm run api -- --port 8876`.

Truth status: partial compliance with the Hapa Node App Standard. The audit CLI gap is healed by `bin/hapa-node-space.js`, and the first read-only HTTP API is available, but full compliance still requires a persistent service manifest and a first-class Docs/README panel inside the Node Space Electron shell. See `docs/FEATURE_PARITY.md`, `docs/CLI.md`, and `docs/API.md`.

Verification:

```bash
cd $HAPA_DESKTOP_ROOT/hapa
npm run check
npm run smoke:cli
npm run smoke:desktop
```

## Website

A designed static front-door site now lives at:

- `site/index.html`

It introduces Hapa's why/what/how, wiki, lore, node ecosystem, cards, development progress, and next phases for both human readers and AI agents. Open it directly in a browser or serve it locally:

```bash
cd $HAPA_DESKTOP_ROOT/hapa/site
python3 -m http.server 8765 --bind 127.0.0.1
open http://127.0.0.1:8765/index.html
```

## Repository contents

- `README.md` — front-door introduction and high-level flowchart.
- `AGENTS.md` — AI-agent operating context, safe edit boundaries, and verification gates.
- `site/` — designed static Hapa website for humans and AI agents.
- `electron/` — Electron desktop wrapper and local feature spine for Hapa Node Space.
- `bin/hapa-node-space.js` — minimal scriptable CLI for health, capabilities, context, nodes, music, ships, services, and flow-explainer dry runs/writes.
- `docs/FEATURE_PARITY.md` — truthful API/CLI/UI parity matrix and remaining standards gaps.
- `docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md` — ecosystem maturity default, artist-kit usage model, integration proposal checklist, attribution inheritance, and open-invite boundaries.
- `docs/INTEGRATION_PROPOSAL_TEMPLATE.md` — reusable, non-binding intake template for organizations suggesting a Hapa presence or integration experiment.
- `docs/API.md` — local module/Electron IPC API contract and future HTTP shape.
- `docs/CLI.md` — CLI command reference.
- `docs/NODE_MAP.md` — thorough list of source repos/nodes with paths, roles, and ecosystem meaning.
- `docs/NEW_AGENT_QUICKSTART.md` — concrete commands + minimal stack + first loops + troubleshooting for newcomers.
- `docs/ECOSYSTEM_ARCHITECTURE.md` — layers, node contract, interop (HTTP + generated contracts + registry + events), vault boundary, fleet mental model.
- `docs/GLOSSARY.md` — Hapa-specific terms (card, janus, lance, anvil, overwatch, phamiliar, protocol card/flow, etc.).
- `docs/BLACK_HORIZON_FLEET_OPERATOR_GUIDE.md` — practical operator workflows inside the Unity fleet visualization.
- `docs/NODE_DEVELOPMENT_LIFECYCLE.md` — checklist and stages for adding or evolving a well-behaved node.
- `docs/WIKI_EXPANSION_MAP.md` — routes from concepts to wiki pages.
- `docs/OPERATING_MODEL.md` — conventions for humans/agents working in Hapa.
- `docs/FLOWCHART.md` — Mermaid flowcharts for the ecosystem, onboarding, and card/media loop.
- `docs/PROCESS_FLOW_CARDS.md` — multi-node action scripts for teachable Hapa process cards.
- `docs/NODE_SPACE_DESKTOP.md` — Electron/local version of Node Space with wiki, song, node, filesystem, and protocol bridge.
- `docs/MAKE_FLOW_AND_EXPLAINER_PROTOCOL.md` — standard for turning multi-node flows into protocol records, explainers, and flow cards.
- `docs/assets/hapa-ecosystem-flowchart.html` — standalone browser-viewable diagram.

## Status

This repo is an onboarding and coordination hub. It intentionally contains documentation and maps, not the implementation code for every node.

Created from the local Hapa workspace inventory and the 2026-05-22 README quality pass across the Hapa source repos.
