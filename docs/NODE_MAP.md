# Hapa Node Map

This page explains the current local source repos as parts of one Hapa ecosystem. Paths reflect Calder's local macOS workspace.

For public repository discovery, use the [Hapa Awesome human catalog](https://github.com/calderwong/hapa-awesome/blob/main/docs/NODES.md) or its [machine-readable registry](https://github.com/calderwong/hapa-awesome/blob/main/data/nodes.json). This local map is intentionally broader and may include private, unpublished, prototype, and vault-backed systems.

## Reading the map

- The ecosystem-wide default is **First Pass / Prototype Stage** unless a component explicitly declares a narrower, evidence-backed state. This means no general stability, compatibility, uptime, production-support, or fitness guarantee.
- "Core" means actively important to current Hapa operation; it is not a production-readiness or stability claim.
- "Prototype" means useful and concrete, but still exploratory or not yet fully integrated.
- "Archive/reference" means do not treat it as authoritative unless explicitly instructed.
- Individual node READMEs remain the source for run commands, dependencies, and verification details.
- Forks and wrappers use the ownership labels and original-repository links in [UPSTREAM_PROVENANCE.md](UPSTREAM_PROVENANCE.md). A location inside the Hapa workspace does not transfer upstream ownership.
- For the Paint/Paintbrush artist-kit model, jump-off workflow, and open participation boundaries, see [ECOSYSTEM_STAGE_AND_PARTICIPATION.md](ECOSYSTEM_STAGE_AND_PARTICIPATION.md).

### Avatar name collision and Tarot Draw routing

- **Hapa Avatar Builder / Avatar Builder / Tarot Draw / Tarot Draw UI / Phone Card in Tarot Draw / Camera Card in Tarot Draw** resolve first to `$HAPA_DESKTOP_ROOT/hapa-avatar-builder`. Its canonical 3D environment is owned by `src/components/TarotDraw3DView.jsx`, with mobile participation in `src/components/PhoneCardMobileView.jsx` and bridge/Roomlet behavior in `server/api.mjs` plus `server/roomletInvite.mjs`.
- `hapa-avatar-node` is a different avatar/phamiliar generation service. `hapa-dev-proto` may contain downstream or historical Tarot integrations. Neither owns the Avatar Builder 3D Tarot Draw interaction design.
- For a standalone extraction, inspect the running canonical Builder and preserve the full cockpit’s visual and behavioral language. “Self-contained” is a packaging boundary, not permission to replace the established 3D environment with a new design.

- This page maps the local operating workspace and is not the canonical public-repository inventory.
- The complete public inventory is [Hapa Awesome](https://github.com/calderwong/hapa-awesome), with 50 Hapa repositories in its [human catalog](https://github.com/calderwong/hapa-awesome/blob/main/docs/NODES.md), machine registry, and account-wide scope ledger.
- GitHub-rendered visual thumbnails for an earlier illustrated subset live in `docs/NODE_THUMBNAILS.md`.

## Public entry points

- [Hapa Awesome](https://github.com/calderwong/hapa-awesome) — canonical public source directory and scope boundary.
- [Hapa Node Atlas](https://calderwong.github.io/hapa-node-atlas/) — live visual atlas and embedded prototype surfaces.
- [Hapa Scroll Site](https://calderwong.github.io/hapa-scroll-site/) — live cinematic ecosystem and Hapa Card tour.
- [Hapa Graphify](https://github.com/calderwong/hapa-graphify) — source-backed relationship explorer.

## Front door and operations

| Node | Local path | Status | Role | Ecosystem meaning |
|---|---|---:|---|---|
| hapa (`hapa-node-space`) | `$HAPA_DESKTOP_ROOT/hapa` | Core | Master onboarding repo / Node Space | Introduces Hapa, links the node graph, and provides Electron UI, JSON CLI, and opt-in read-only loopback API for local discovery, service checks, cost survey access, and flow authoring. |
| .Overwatch | `$HAPA_DESKTOP_ROOT/.Overwatch` | Core | Operations knowledgebase | Inventory, task inbox, reports, status board, source index, and cross-agent standards. |
| hapa-maintenance-console | `$HAPA_DESKTOP_ROOT/hapa-maintenance-console` | Core | Recurring maintenance console | Central UI/API/CLI/desktop surface for refresh cadence, triggers, recent runs, board links, recovery helpers, and telemetry proof across Hapa maintenance processes. |
| hapa_second_brain | `$HAPA_SECOND_BRAIN_ROOT` | Core | Memory, turn mining, retrieval, and lineage | Imports AI conversations into source-separated messages, Hapa Turns, Turn Cards, skill examples, Lore/wisdom cards, agent/node registries, and capability bridges. It is the SQLite source of truth for full turn text and evidence; Overwind mirrors compact records for accelerated serving. |
| Hapa Worldbuilding Wiki | `$HAPA_DESKTOP_ROOT/Hapa_Worldbuilding_Wiki` | Core | Canon/wiki vault | Markdown graph for canon, systems, cards, names, raw sources, and development synthesis. |
| hapa-wiki-viewer | `$HAPA_DESKTOP_ROOT/hapa-wiki-viewer` | Core | Wiki UI | Local browser/desktop navigation for the wiki. |
| hapa-wiki-growth-agent | `$HAPA_DESKTOP_ROOT/hapa-wiki-growth-agent` | Core | Wiki expansion agent | Bounded passes that draft wiki articles, card drafts, media hooks, and ledger entries. |

## Primary app and work surfaces

| Node | Local path | Status | Role | Ecosystem meaning |
|---|---|---:|---|---|
| Hapa Harness (`hapa-harness`) | `$HAPA_CODEX_ROOT/2026-11-23/files-mentioned-by-the-user-hapa/outputs/hapa-harness` | Experimental local integration; v0.2 incomplete | Durable Avatar task and conversation supervisor | Hapa owns orchestration; installed Pi0.80.2 owns the native agent loop. Second Brain owns canonical memory/capture; Overwatch project `hapa-app-hapa-harness` owns progress. Existing loopback61237, no autostart or model loading from registration. Native manifest and docs/DISCOVERY.md route to exact owner receipts and open performance, optimizer, shared/game, lifecycle and restore gates. Private source; not a public catalog entry. |
| Plato's Prawn Shop (`hapa-platos-prawn-shop`) | `$HAPA_DESKTOP_ROOT/hapa-platos-prawn-shop` | Local prototype scaffold | Luminati cave storefront for Hapa Cards | **Adapted:** boots the upstream Luminati engine ([stubborn-hug/lumina](https://gitlab.com/stubborn-hug/lumina), MIT) unmodified from a submodule pinned at `85efa04` and attaches the shop layer through its automation hook. Planned: So-Crates as a Campfire-lit Mesh Avatar shadow, a card table, Catalog test-mode buying and listing proposals. Dev server `127.0.0.1:5190`; board `platos-prawn-shop` on Overwatch. |
| Harbor Storefront (`hapa-harbor-storefront`) | `$HAPA_CODEX_ROOT/2026-06-29/can/work/hapa-harbor-storefront` | Local prototype | Reusable 2D avatar storefront and So-Crates shop role | Owns the `platos-prawn-shop` catalog, So-Crates dialogue (authored or loaded local Qwen), Builder Voice Card speech, timed performance scores and host hooks for web and native Godot. Reads Catalog products read-only today. Service `127.0.0.1:8862`; no remote. |
| hapa-dreamer | `$HAPA_DESKTOP_ROOT/hapa-dreamer` | Working local prototype; full release incomplete | Ecosystem review, Narrative, Cards and bounded dreaming cycles | Evidence-linked UI/API/CLI at loopback8824; real selected capture/media/research outcomes and local watch controls. Native publication, authorized recurrence and full release remain open. Native owners retain custody and pauses. See [owner route](HAPA_DREAMER_ROUTE.md); board `hapa-app-hapa-dreamer`. |
| Hapa Raw Library Intelligence (`hapa-raw-library-intelligence`) | `$HAPA_RAW_LIBRARY_INTELLIGENCE_ROOT` | Working local prototype / quality admission pending | Read-only source evidence search and inspection | Native owner provides registered read-only source roots, literal/phrase and structural evidence, timed/cropped source inspection, retained native audio correspondence, append-only reviews and bounded recovery. UI/API at `127.0.0.1:8816`; protected capabilities and `/v1/*` require bearer or same-origin session. Source implementation commit `464fec58258654ba7b6ba0e5f2e64fd6911843f2`; model comparisons and partial real coverage are measured separately from capability qualification. Numeric visual targets remain pending owner admission; long-source endpoint endurance is incomplete and baseline has not started. No automatic launch, scan, model activation or backfill. See owning IMPLEMENTATION_STATUS, RUNBOOK, EVALUATION and AGENT_HANDOFF. Board `hapa-raw-library-intelligence`. |
| hapa-capability-explorer | `$HAPA_DESKTOP_ROOT/hapa-capability-explorer` | Prototype | Capability catalog and bounded audit | Standalone UI/API/CLI projection; owning nodes retain facts, node boards retain tasks, Quest Keeper owns consolidated task projections. |
| hapa-dev-proto | `$HAPA_DESKTOP_ROOT/hapa-dev-proto` | Core | Main Hapa AG app | Operator UI, card library, chat/workspace flows, SQLite projections, Hypercore/P2P experiments. |
| hapa-overcard | `$HAPA_DESKTOP_ROOT/hapa-overcard` | Canonical package / local host | Universal Hand, Deck, Placement, Formation, Attachment, and Responsibility capability | Owns shared schemas, reducers, policy, loopback host/event log, React/Electron adapters, installer, release locks, and conformance. Source records stay with their owning nodes; visual placement never grants authority. |
| hapa-wisdom-studio | `$HAPA_DESKTOP_ROOT/hapa-wisdom-studio` | Working MVP | Card-guided Writer's Studio | Houses the 160-card Hapa Wisdom catalog and a local-first UI/API/JSON CLI for novel ingestion, source-labeled narrative distillation, versioned Characters/Scenes/Plot/Timeline, Avatar Council evaluation, modular revision transactions, and append-only Card Experience. Loopback app at `127.0.0.1:8800`; board `hapa-app-hapa-wisdom-studio`. |
| hapa-writers-room | `$HAPA_DESKTOP_ROOT/hapa-writers-room` | Installed local prototype; v0.4 extension | Causal story, character history and Echo reference workbench | JSON drafts plus 12 specialist profiles/160 Wisdom Cards. Builder’s protected loopback service at `127.0.0.1:8795` exposes exact-ID character history, explicit Second Brain project checkpoints and read-only Echo song/lyric references. Restores append; current native visuals remain separate from historical layer text. Live extension evidence: owner `docs/HISTORY_ECHO_VERIFICATION.md`. Offline fallback; no autonomous agents or canon promotion. Board `hapa-app-hapa-writers-room`. |
| Hapa Black Horizon Fleet (`hapa-space`) | `$HAPA_SPACE_ROOT` | Active prototype | Unity repository-to-fleet visualization | Compiles repository, node, and Overwatch evidence into generated ship, room, duty, telemetry, and orbit projections for an explorable Unity fleet. It is an orientation and safe-command surface, not repository mutation authority or live-service truth; board `hapa-black-horizon-mvp`. |
| hapa-roomlet | `$HAPA_ROOMLET_ROOT` | Working local prototype | Lightweight Tarot-room participant client | Opens signed Avatar Builder `.hapa-room` invites, maintains participant-local Hypercore state, renders the scene, and supports bounded chat/Webcam Card participation. Local/private-DHT proof does not yet establish distinct-network operation, notarized distribution, or operated TURN availability. |
| hapa-subscriber-app | `$HAPA_DESKTOP_ROOT/hapa-subscriber-app` | First-pass static prototype | Subscriber-experience UI sketch | Static HTML/CSS/JS presentation only. It has no service, persistence, authentication, Card acknowledgement, Overwind connection, subscription contract, entitlement, payment, or commerce authority. |
| Hapa Language (`hapa-language-node`) | `$HAPA_DESKTOP_ROOT/hapa-language` | Verified Prototype 0.1 / local-first | Multilingual Meaning Cards learning world | Runs at `127.0.0.1:8893`; public `GET /health`; protected `/capabilities` and `/v1/*` use bearer authority or a same-origin session. Launch with `hapa-language launch` from the app root (source fallback: `python3 -m hapa_language launch`); board `hapa-app-hapa-language`. Its ten bundled Cards remain candidate/inference and are not accepted for teaching. Hypercore is an optional bounded runtime. Hapa Language keeps native Card custody and can create a deterministic offline Card-plane package plus an immutable local outbox; no live Overwind transport runs. A local stage is `local_unacknowledged`, a changed source is `local_stale`, and an exact imported operator-attested receipt may be `acknowledged`; the offline runtime does not cryptographically authenticate its producer or actual Postgres durability. Anvil is reversible offline validation-only with no forge/apply/custody transfer. Wiki/Second Brain writeback is a separate derived flow rather than a runtime dependency. |
| `.hapaCatalog` (`hapa-catalog-node`) | `$HAPA_DESKTOP_ROOT/hapa-catalog-node` | Core / expanded local surface | Retail operations, Card Multiverse, Storefront, and governed analytics | Registry-linked Operator Shells combine catalog, inventory, forecast, purchasing, logistics, and governed action with source-aware Card query/composition, Card Shop, an eleven-universe Storefront, Deck Builder, Avatar Equip, Owned, lineage/history, six primary analytics nodes, and an in-app Guide. Local-first service at `127.0.0.1:8770`; see [HAPA_CATALOG.md](HAPA_CATALOG.md). |
| hapa-palmier-pro-video | `$HAPA_PALMIER_VIDEO_ROOT` | MVP bridge | Hapa/Palmier video collaboration workspace | Palmier Pro clone with Hapa packet sidecar, Avatar Builder attach-pack import, MCP helper tools, local generation provenance, Avatar Builder branch candidates, Hapa-dev-proto Master Dashboard visibility, and Overwatch board `hapa-app-palmier-pro-video-protocol`. |
| hapa-graphify | `$HAPA_GRAPHIFY_ROOT` | Prototype | Hapa ecosystem graph compiler | Converts Hapa Second Brain, node maps, wiki docs, repos, boards, and telemetry into a provenance-preserving graph with CLI/API/UI/MCP/desktop surfaces. |
| hapa-avatar-builder | `$HAPA_AVATAR_BUILDER_ROOT` | Canonical local checkout / prototype | Avatar Card and Tarot workbench | Owns Avatar Card authoring, Tarot Library/Draw, and related media assembly. Canonical means the owning checkout, not a stable release. |
| hapa-character-sheet | `$HAPA_DESKTOP_ROOT/hapa-character-sheet` | Core/private | Character sheet / portfolio app | Local-first resume, RPG stat sheet, skill codex, timeline, profile dossier, and desktop/API projection over Hapa Second Brain. |
| hapa-chat-app | `$HAPA_DESKTOP_ROOT/hapa-chat-app` | Core/prototype | Chat/workroom | Rooms, participants, assets, agent visits, worker jobs, and conversation inspection. |
| hapa-skills-app | `$HAPA_DESKTOP_ROOT/hapa-skills-app` | Core/prototype | Skill Card workbench | Electron, CLI, and loopback API for reviewing, generating, syncing, and preserving Hapa Skill Card lineage and image provenance. |
| CardAppPrototype | `$HAPA_DESKTOP_ROOT/CardAppPrototype` | Prototype | Hapa Avatar Bank | Financial debit/credit cards, Hypercore ledger, media thumbnails and detail telemetry popups. Embedded as iframe into the Avatar Builder. |
| hapa-spaceship-desktop-hijack | `$HAPA_DESKTOP_ROOT/hapa-spaceship-desktop-hijack` | Prototype | Janus desktop surface | Experiments with spaceship/native desktop metaphors and shared-memory interaction. |
| hapa-living-comic | `$HAPA_DESKTOP_ROOT/hapa-living-comic` | Prototype | Living comic app | Narrative panels and media-backed story presentation. |
| Sailing Duel (`sailing-duel-proto`) | `$HAPA_CODEX_ROOT/2026-07-22/plea/outputs/sailing-duel-demo` | First-pass prototype | Authoritative browser sailing duel | Go owns wind, sail, hull, buoyancy, cannon, damage, flooding, crew, bot, and match state; a TypeScript A-Frame client renders the replicated 3D world over Three.js, with htmx/SSE limited to document UI. Solo and two-human modes share the same arena; board `sailing-duel-proto`. |

## AI, generation, music, and media

| Node | Local path | Status | Role | Ecosystem meaning |
|---|---|---:|---|---|
| hapa-mlx-station | `$HAPA_MLX_STATION_ROOT` | Core | Media generation station | Apple Silicon media node and authenticated hub for local generation jobs. |
| Hapa YuE2 Music (`hapa-music-node`) | `$HAPA_MUSIC_NODE_ROOT` | Prototype / local-qualified | Local YuE2 song generation | Hapa-owned loopback adapter, jobs, artifacts, API/CLI/UI, and desktop launcher around upstream YuE2/MLX work at `127.0.0.1:8745`. Both installed profiles are `YuE2-3B`: BF16 (~7.0 GB, default) and 8-bit (~4.2 GB); neither is a 7B model. Generated media remains node-local and is never auto-published. Browser bearer injection is a documented parity gap against the newer HttpOnly-session standard; Media Hub runtime registration remains unverified. |
| hapa-krea2-identity-node | `$HAPA_KREA2_IDENTITY_ROOT` | Measured local prototype / synthetic quality retained provisional | Specialized Krea 2 identity image editor | **Integrated + local adapter:** Hapa owns the no-ComfyUI Apple MLX service, serialized warm worker, consent/license gates, source-versus-subject request contract, provenance, focused UI, JSON CLI, API, and Media Hub adapter at `127.0.0.1:8774`. Krea retains the Krea 2 model/architecture; `conradlocke/krea2-identity-edit` retains its adapter weights. KID-038 retained the synthetic quality examples as provisional; real human identity quality and release readiness remain unverified. Online status requires a current live health probe. Board: `hapa-app-hapa-krea2-identity-node`. |
| hapa-llada-node | `$HAPA_DESKTOP_ROOT/hapa-llada-node` | Core | Local LLM node | **Integrated + local adapter:** Hapa owns service/auth/UI/API/CLI and local runtime integration around [inclusionAI LLaDA 2.0](https://github.com/inclusionAI/LLaDA2.0), an [mlx-community conversion](https://huggingface.co/mlx-community/LLaDA2.0-mini-4bit), and upstream MLX frameworks. |
| MTPLX | `$HAPA_DESKTOP_ROOT/Project Cymatica_Vision/cymatica/mtplx` | Upstream fork / Hapa integration | Native-MTP local inference runtime | **Adapted + Integrated:** Hapa adds connectivity docs, launcher, and ecosystem support in [calderwong/mtplx](https://github.com/calderwong/mtplx). The runtime, releases, validation evidence, and ~2.24x result belong to [MTPLX by Youssof Altoukhi](https://github.com/youssofal/mtplx). |
| Open Notebook Hapa cut | `$HAPA_DESKTOP_ROOT/notebook-llm-hapa-mod/open-notebook` | Upstream fork / Hapa adaptation | Private multi-model notebook surface | **Adapted:** Hapa adds labeled node context and connectivity in [calderwong/open-notebook](https://github.com/calderwong/open-notebook); product features remain with [lfnovo/open-notebook](https://github.com/lfnovo/open-notebook). |
| Hermes Desktop | `$HAPA_DESKTOP_ROOT/Hermes` | Upstream fork / Hapa integration | Human-facing Hermes Agent desktop | **Adapted + Integrated:** Hapa adds labeled publication and ecosystem context in [calderwong/hermes](https://github.com/calderwong/hermes); the application remains [fathah/hermes-desktop](https://github.com/fathah/hermes-desktop). |
| hapa-avatar-node | `$HAPA_DESKTOP_ROOT/hapa-avatar-node` | Prototype | Avatar/phamiliar generator | Character/avatar variants, poses, metadata, and forge/export bridge. |
| hapa-avatar-builder | `$HAPA_DESKTOP_ROOT/hapa-avatar-builder` | Canonical local app | Avatar Card builder / Tarot Library / 3D Tarot Draw | First independent `@hapa/overcard` consumer: persistent shared Hand, sixteen typed menu hosts, secure embed boundary, Hell Week handoff, and semantic Tarot Formations. Physical source resolves through the Desktop symlink to the merged 3D checkout. It is not `hapa-avatar-dashboard`; do not use the Pinokio duplicate except for provenance recovery. |
| hapa-aholo-viewer | `$HAPA_AHOLO_VIEWER_ROOT` | Core/MVP | Splat viewer dependency node | **Integrated design:** Hapa owns the source-safe inspect/register/preview/embed contract; [Manycore Aholo Viewer](https://github.com/manycoretech/aholo-viewer) retains upstream renderer and restricted tooling ownership. |
| hapa-sprite | `$HAPA_DESKTOP_ROOT/hapa-sprite` | MVP installed | Hapa-wrapped SpriteSage node | Local SpriteSage install with Hapa health/capabilities/smoke, NeonBlade dashboard, GPLv3 upstream boundary, board writeback, and Python 3.10 SpriteSage runtime on port 8796. |
| hapa-trellis | `$HAPA_DESKTOP_ROOT/hapa-trellis` | Prototype integration | Image-to-3D Hapa node | **Integrated:** Hapa owns auth, queue, Cards, telemetry, UI/API/CLI, and adapter; [trellis-mac](https://github.com/shivampkumar/trellis-mac) and [Microsoft TRELLIS.2](https://github.com/microsoft/TRELLIS.2) retain engine/research ownership. |
| hapa-lito | `$HAPA_DESKTOP_ROOT/hapa-lito` | Prototype integration | Apple LiTo image-to-3D Hapa node | **Integrated:** Hapa owns the node contract around [Apple ml-lito](https://github.com/apple/ml-lito); Apple retains model, demo, research, release, and performance ownership. |
| hapa-game-generation-node | `$HAPA_DESKTOP_ROOT/Project Cymatica_Vision/cymatica/hapa-game-generation-node` | Prototype integration | Prompt game and optional image-to-scene node | **Integrated:** Hapa owns the service/task/UI/API/CLI/bridge layer; [OpenGame](https://github.com/leigest519/OpenGame) and [image-blaster](https://github.com/neilsonnn/image-blaster) retain engine ownership. |
| hapa-video-generation-node | `$HAPA_DESKTOP_ROOT/Project Cymatica_Vision/cymatica/hapa-video-generation-node` | Phase 1 scaffold | MLX video-generation node | **Integrated:** Hapa owns the service/queue/UI/API/CLI/adapter; [ltx-2-mlx](https://github.com/dgrauet/ltx-2-mlx) retains runtime and performance/quality claims. |
| hapa-code2video-studio | `$HAPA_DESKTOP_ROOT/hapa-code2video-studio` | Working local prototype | Code-to-video studio (SenseNova-6.8-Code2Video) | **Integrated:** Hapa owns the studio (UI/API/worker, persistent jobs, pixel review loop, verification, versions, export bundles); [SenseNova-6.8-Code2Video](https://huggingface.co/sensenova/SenseNova-6.8-Code2Video) and its code-video skill stay OpenSenseNova-owned (Apache-2.0). Runs on an isolated oMLX 0.7.3 at `127.0.0.1:8010`; studio at `127.0.0.1:8784`. Consumes the Avatar Builder catalog (pinned revision + sha256) and Hapa VoiceStudio; Second Brain, registry and artifact publication are queued as disconnected. Evidence: `docs/TEST_EVIDENCE.md` in that repo. |
| Hapa Campfire (`procedural-fire`) | `$HAPA_CODEX_ROOT/2026-06-29/can/procedural-fire` | Local prototype; creative review open | WebGPU campfire stage for Echo songs | **Adapted:** Leon Lin's [Procedural Fire](https://github.com/Leonxlnx/procedural-fire) (MIT) with Hapa's Echo Fire Dust performance on branch `hapa/campfire`, private remote `calderwong/hapa-campfire`. A copy is vendored in Avatar Builder at `vendor/campfire-stage`. Board `hapa-campfire`. |
| Hapa Mesh Avatar (`hapa-mesh-avatar`) | `$HOME/hapa-mesh-avatar` | Local prototype | 2D mesh avatar player and Red Drive renderer | **Integrated:** wraps [Mesh Avatar Studio](https://github.com/shinshin86/mesh-avatar-studio) (MIT) with a content-addressed avatar registry, agent control API and the Red posed-art speech, idle and gesture renderer used by Harbor. Player `127.0.0.1:8860`; private remote `calderwong/hapa-mesh-avatar`; pose art stays out of Git. |
| hapa-drama | `$HAPA_DESKTOP_ROOT/hapa-drama` | Prototype integration | Voice synthesis and narration node | **Integrated:** Hapa owns routing, profiles, persistence, UI/API/CLI, Cards, telemetry, and bundles; DramaBox, Chatterbox, MLX-Audio, and Piper remain independently attributed upstream engines. |
| magenta-realtime | `$HAPA_MAGENTA_REALTIME_ROOT` | Prototype | Hapa-wrapped music generation dependency node | Local Magenta RealTime 2 clone with Hapa manifests, board writeback, MLX/dev install, smoke scripts, and opt-in model/audio proof path. |
| omnivoice | `$HAPA_OMNIVOICE_ROOT` | Prototype | Hapa-wrapped voice generation dependency node | Local OmniVoice clone with Hapa manifests, board writeback, uv install, Gradio demo launch, and consent-aware generated audio pointer path. |
| hapa-song-registry | `$HAPA_DESKTOP_ROOT/hapa-song-registry` | Core | Song registry | Suno/imported audio, lyrics, prompts, timing analysis, and music metadata. |
| hapa-music-viz | `$HAPA_DESKTOP_ROOT/hapa-music-viz` | Native migration active | Music visualization / Native show graph pipeline | Browser operator console over a Native Everything pipeline: `native-show-graph.json` v2, Track A/B/C Native buffers, Native Metal display, and provenance contracts. Pending runtime gaps remain audio/stems/overlays/webcam/photos/export/crossfade. |
| hapa-luminastem-station | `$HAPA_DESKTOP_ROOT/hapa-luminastem-station` | Prototype | LuminaStem media station | 3D/audio stem visualization experiments and Gemini/Three-style media surfaces. |
| Cymatica | `$HAPA_DESKTOP_ROOT/Project Cymatica_Vision/cymatica` | Prototype | Spatial audio/RealityKit | Stems-to-3D and native macOS spatial media experimentation. |

## Reliability, coordination, identity, and trust

| Node | Local path | Status | Role | Ecosystem meaning |
|---|---|---:|---|---|
| Hapa Red Team (`hapa-red-team-node`) | `$HAPA_RED_TEAM_ROOT` | Lovable local MVP | Defensive Watchtower / authorized security workbench | Continuously runs non-invasive observation Cards against registered loopback targets; exact Scope Grants gate validation; Finding/Resolution/Chronicle Cards, Avatar memory and XP, governed reward proposals, API/CLI/UI, and a target-executed node-to-node contract keep the repair loop trustworthy. Port 8891; board `hapa-app-hapa-red-team`. |
| hapa-telemetry-node | `$HAPA_DESKTOP_ROOT/hapa-telemetry-node` | Core | Telemetry/discovery | Health, metrics, launcher system, node registry, and service discovery. |
| hapa-open-tasks-node | `$HAPA_DESKTOP_ROOT/hapa-open-tasks-node` | Core | Task/Kanban node | Cross-agent and human operational task tracking. |
| hapa-lore-node | `$HAPA_DESKTOP_ROOT/hapa-lore-node` | Core | Chronicle/search | Daily progress, wisdom, and lore/operator history with searchable storage. |
| hapa-keys-node | `$HAPA_DESKTOP_ROOT/hapa-keys-node` | Core | Key vault | Local secrets and provider/node keys in one loopback-first service. |
| hapa-agent-registry-node | `$HAPA_DESKTOP_ROOT/hapa-agent-registry-node` | Core | Agent registry | Agent profiles, avatar jobs, identity, onboarding metadata. |
| hapa-agent-mind-parity | `$HAPA_DESKTOP_ROOT/hapa-overwind-node` (related integration source) | Program draft / awaiting ratification | Agent Mind Parity proposal | Proposes identity joins across Hermes, Second Brain and Avatar Builder, with T0/T1/T2 tiers, `agent:conviction`, `agent:love` and `agent:truth` join keys, board projection and mirrored hot reads. The owner protocol is `draft-for-ratification`; this entry is not a standalone service or proof that those integrations are complete. Board `hapa-agent-mind-parity`; source `.Overwatch/ecosystem/AGENT_MIND_PARITY_PROTOCOL.md`. |
| hapa-crypto-node | `$HAPA_DESKTOP_ROOT/hapa-crypto-node` | Core | Crypto/trust | Encryption, signatures, identity proofs, and trust primitives. |
| hapa-red-team | `$HAPA_DESKTOP_ROOT/hapa-red-team` | Lovable local MVP | Defensive observation and evidence workbench | Authorized local observation, Findings, and repair memory. It does not provide arbitrary remote attack execution. |

## Cards, indexes, protocol, and world state

| Node | Local path | Status | Role | Ecosystem meaning |
|---|---|---:|---|---|
| hapa-anvil-node | `$HAPA_DESKTOP_ROOT/hapa-anvil-node` | Core | Card forge/evaluator | Standardizes, evaluates, and forges Hapa cards and artifact vault outputs. |
| hapa-lance-node | `$HAPA_DESKTOP_ROOT/hapa-lance-node` | Core | Index/projection | **Integrated:** Hapa owns ingestion, projection contracts, and UI/API/CLI around the upstream [Lance](https://github.com/lancedb/lance) format/library. |
| hapa-overwind-node | `$HAPA_DESKTOP_ROOT/hapa-overwind-node` | Core / Universal Hapa Card Plane v1 released | Card subscriber truth and serving plane | Preserves origin authoring ownership while durably acknowledging immutable Card events in Postgres. Redis serves hot heads, watermarks, and streams; Elasticsearch serves search, stable sort, and facets. API/CLI/UI/SDK/agent surfaces cover read, append, history, comments, lineage, subscriptions, repair, and observability. Port `8788`; see [UNIVERSAL_HAPA_CARD_PLANE.md](UNIVERSAL_HAPA_CARD_PLANE.md). |
| hapa-overcard | `$HAPA_DESKTOP_ROOT/hapa-overcard` | `0.1.1` private pre-release | Shared Hand/Deck capability | Owns shared schemas, reducers, placement/formation, attachment, responsibility, adapters, and conformance; source records and permissions stay with consumers. |
| hapa-second-brain-node | `$HAPA_SECOND_BRAIN_ROOT` | Active local/private | Memory and capability discovery | Retrieval, turn mining, provenance, and capability discovery over private operator data; the private corpus is excluded from the public repository. |
| hapa-janus-world-node | `$HAPA_DESKTOP_ROOT/hapa-janus-world-node` | Core/prototype | World truth kernel | Append-only world events, derived state snapshots, command ingestion. |
| Consul Node Proto | `$HAPA_DESKTOP_ROOT/Consul Node Proto` | Prototype | Proof harness | Warden/Heap/River proof experiments and environment-up validation. |
| hapa-cultivation-suite | `$HAPA_DESKTOP_ROOT/pulse-node-proto-dev/hapa-cultivation-suite` | Prototype | Protocol tooling | Pulse/cultivation monorepo for capsule apps, workers, and growth mechanics. |
| hapa-spec-scaffold | `$HAPA_DESKTOP_ROOT/hapa-spec-scaffold` | Prototype | Spec/test scaffold | Append-only specs and deterministic tests for protocol concepts. |
| [hapa-arena-node](HAPA_ARENA_NODE.md) | `$HAPA_ARENA_ROOT` | Headless M1 / experimental | Deterministic Arena match authority | Owns versioned Rulesets, simultaneous orders, four-resource match state, Front/Orbit scoring, Ship/AI contracts, event/replay truth, and causal Why traces. Unity/browser are clients; canon, Hapa Credits, rendering truth, and repository mutation remain outside. |

## Archives and capsules

| Node | Local path | Status | Role | Ecosystem meaning |
|---|---|---:|---|---|
| hapa-og | `$HAPA_DESKTOP_ROOT/hapa-og` | Archive/reference | Historical Hapa snapshot | Older integrated implementation used for archaeology and comparison. |
| hapa-memvid-node | `$HAPA_DESKTOP_ROOT/hapa-memvid-node` | MVP spike | Portable backup / Avatar release / staged rehydration | **Integrated:** Hapa owns capsule/restore/Avatar conventions and node surfaces around upstream [memvid MV2](https://github.com/memvid/memvid); the base format and `memvid-core` remain upstream. |
| Help Fund Hapa Capsule | `$HAPA_DESKTOP_ROOT/help-fun-d-hapa-plz/capsule` | Prototype | Funding/simulator capsule | Funding/simulator UI artifact and TypeScript capsule source. |

## Practical routes

### I want to understand Hapa lore

Start in the wiki:

1. `Canon/Introduction for Humans.md`
2. `Canon/World Bible.md`
3. `Canon/Living Canon Map.md`
4. `Names/Index of Names.md`
5. `Systems/Mechanics Glossary.md`

Then use `hapa-wiki-viewer` for navigation.

### I want to build the app

Start with:

1. `hapa-dev-proto`
2. `Hapa_Worldbuilding_Wiki`
3. `hapa-lance-node`
4. `hapa-telemetry-node`
5. `hapa-open-tasks-node`

### I want to build card/media pipelines

Start with:

1. `Cards/ChatGPT Export Cards/Index.md`
2. `Systems/media-ingestion-to-card-wiki-loop.md`
3. `hapa-anvil-node`
4. `hapa-mlx-station`
5. `hapa-avatar-node`
6. `hapa-avatar-builder`
7. `hapa-aholo-viewer`
8. `hapa-wiki-growth-agent`

### I want agents to work safely

Start with:

1. `.Overwatch/README.md`
2. `.Overwatch/ecosystem/WORKSPACE_INVENTORY.md`
3. `Hapa_Worldbuilding_Wiki/Operations/Overwatch Agent Identity and Task Protocol.md`
4. Target node README
5. Target node git status
