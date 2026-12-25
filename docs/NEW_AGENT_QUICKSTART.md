# New Agent / User Quickstart: Zero to Fleet

> **2026-09-26 routing correction:** ordinary agents start with
> [Shared Grounding](HAPA_SHARED_GROUNDING.md), then [AGENT_START](AGENT_START.md)
> and [purpose-shaped onboarding](AGENT_ONBOARDING.md). Use
> [protocol awareness](PROTOCOL_AWARENESS.md) to track exact revisions in the current context.
> This older guide is an optional, explicitly selected fleet-demo tutorial.
> Its examples of installs, service starts, imports, mirrors and generation are
> not automatic onboarding steps or permission. Required offline services use
> [the bounded recovery policy](DEPENDENCY_START_POLICY.md). Current pause,
> privacy, budget and owner-delivery gates override all historical examples.

**Status**: `draft` (reviewed 2026-07-10)
**Owner**: Overwatch + hapa front door
**For**: Humans and AI agents encountering the Hapa ecosystem for the first time.

This guide gets you from a fresh workspace to a running, observable local Hapa constellation with the two primary operator surfaces (Node Space desktop + Black Horizon fleet visualization) and a handful of core services. It prioritizes **loopback-first**, **read-only verification first**, and **evidence in Overwatch**.

It assumes you have already read:
- [Desktop/hapa/README.md](../README.md) (front door)
- [Ecosystem Stage, Artist Kit, and Open Invite](ECOSYSTEM_STAGE_AND_PARTICIPATION.md)
- [Desktop/hapa/docs/NODE_MAP.md](NODE_MAP.md)
- [Desktop/hapa/docs/OPERATING_MODEL.md](OPERATING_MODEL.md)
- The wiki "Introduction for AIs" (or "for Humans") in `Hapa_Worldbuilding_Wiki/Canon/`

**Do not treat this as canon.** Verify commands against the current `~/.hapa_node_registry.json`, individual node READMEs, and live `git status` / health endpoints before running.

If you only have public GitHub access, begin with the [Hapa Awesome catalog](https://github.com/calderwong/hapa-awesome/blob/main/docs/NODES.md) or [public repository registry](https://github.com/calderwong/hapa-awesome/blob/main/data/nodes.json). Those surfaces enumerate the public subset; this guide and the runtime registry describe the larger local ecosystem.

## Mandatory new-app pickup gate

Whenever an agent picks up, resumes, or receives a handoff for a new application build, it must re-read `HAPA_PROTOCOL_STANDARDS.md` before implementation. A new standalone app must have its own initialized Git repository before implementation files are created; an app intentionally housed in a monorepo must already be tracked there. Record the standards review and repository root in the task, handoff, or board evidence.

## 1. Prerequisites & Workspace Layout

You need:
- macOS (Apple Silicon strongly preferred for real MLX media generation).
- Python 3.10+ + pip/venv.
- Node.js 22.12 or newer and npm for the locked Front Door desktop dependencies.
  Other nodes declare their own requirements.
- (Optional but recommended) Unity Hub + 6000.4.9f1 for the fleet visualization.
- Git.

Typical local layout (use the portable tokens in docs):
- `$HAPA_DESKTOP_ROOT` = `~/Desktop` (contains `hapa/`, `Hapa_Worldbuilding_Wiki/`, `.Overwatch/`, `hapa-dev-proto/`, `hapa-*-node/`, etc.)
- `$HAPA_MLX_STATION_ROOT` = `~/hapa-mlx-station`
- `$HAPA_SPACE_ROOT` = `~/hapa-space`
- `$HAPA_VAULT_ROOT` = your private companion location for heavy assets, DBs, generated media, model weights (never commit these).
- `$HAPA_COMPILER_WORKSPACE` or similar for generated data / Overwatch Kanban work.

Confirm your roots:
```bash
echo $HAPA_DESKTOP_ROOT   # or just use ~/Desktop if not set
ls ~/Desktop/hapa ~/Desktop/Hapa_Worldbuilding_Wiki ~/Desktop/.Overwatch
```

## 2. Front Door First (hapa Node Space)

The `hapa` repo is the onboarding hub and local context provider.

```bash
cd ~/Desktop/hapa
npm ci               # if the desktop dependencies are missing
npm run check        # syntax + basic validation
npm run cli -- help
npm run cli -- health
npm run cli -- capabilities
npm run cli -- nodes     # prints the NODE_MAP inventory
npm run smoke:cli
npm run smoke:desktop    # exercises the local feature spine without opening the window
```

Launch the desktop UI:
```bash
npm run desktop
```

This opens the Electron Node Space (wiki summaries, node inventory, music, ships, protocol flows, etc.). The static site is also available:
```bash
cd site
python3 -m http.server 8765 --bind 127.0.0.1
# open http://127.0.0.1:8765/index.html
```

**Verification gate**: `npm run smoke:cli && npm run smoke:desktop` should exit 0 and report healthy context counts.

## 3. Core Services – Minimal Observable Stack

Use the node registry as the source of launch truth:
```bash
cat ~/.hapa_node_registry.json | python3 -m json.tool | less
# or
npm run cli -- services   # from hapa/ (if implemented in current spine)
```

### Recommended starting order (loopback only)

1. **Telemetry Node** (discovery + health lighthouse, ~8730)
   - Location: `~/Desktop/hapa-telemetry-node`
   - Typical: `python -m hapa_telemetry_node` or follow its README + registry entry.
   - Verify: `curl -s http://127.0.0.1:8730/health`

2. **Lore Node** (chronicle / daily progress / searchable memory, ~8734)
   - Location: `~/Desktop/hapa-lore-node`
   - Typical: `python -m hapa_lore_node` (or uvicorn equivalent).
   - Verify: `curl -s http://127.0.0.1:8734/health`

3. **Media Hub** (image generation router – use dummy mode if no MLX/mflux yet)
   - Location: `~/hapa-mlx-station`
   - ```bash
     cd ~/hapa-mlx-station
     # One node + hub stack (adjust ports if conflicts)
     python -m hapa_media_node stack --hub-port 8723 --node-base-port 8724 --num-nodes 1
     # Or separate:
     # python -m hapa_media_node hub --port 8726 --nodes-file ./hub_nodes.example.json
     ```
   - Self-test (excellent for agents):
     ```bash
     python -m hapa_media_node self-test --base-url http://127.0.0.1:8723 --token "$HAPA_MEDIA_HUB_TOKEN" --copies 1 --spawn-nodes 0
     ```
   - Real generation requires `mflux` + models + HF login. Start with self-test/dummy until you have that.

4. **Hapa Overwind / Universal Card Plane v1** (`8788`)
   - Location: `~/Desktop/hapa-overwind-node`
   - Purpose: acknowledged append-only Hapa Card subscriber truth and efficient Redis/Elasticsearch serving.
   - Verify:
     ```bash
     cd ~/Desktop/hapa-overwind-node
     python3 -m hapa_overwind health
     python3 -m hapa_overwind readiness
     ```
   - Read: `~/Desktop/hapa/docs/UNIVERSAL_HAPA_CARD_PLANE.md` and `docs/UNIVERSAL_HAPA_CARD_PLANE_V1_RELEASE.md` in the Overwind repo.

5. **(Optional but powerful) Janus World Node** (~8741) and others as needed from the registry.

6. **.hapaCatalog** (retail operations, Card Multiverse, Storefront, and governed analytics, 8770)
   - Location: `$HAPA_DESKTOP_ROOT/hapa-catalog-node`
   - Purpose: typed catalog and commerce projections, source-aware Hapa Card exploration, Storefront/Deck/Equip/Owned buyer flows, forecast and supply operations, governed analytics, actions, outcomes, and learning through registry-linked Operator Shells.
   - Read: `$HAPA_FRONT_DOOR_ROOT/docs/HAPA_CATALOG.md`, then the node `README.md`, `AGENTS.md`, `docs/HAPA_CATALOG_FEATURE_GUIDE.md`, `docs/API.md`, `docs/ANALYTICS_API.md`, and `docs/STOREFRONT.md`.
   - Verify without writing business data:
     ```bash
     curl -s http://127.0.0.1:8770/health
     cd "$HAPA_DESKTOP_ROOT/hapa-catalog-node"
     node bin/hapa-catalog.mjs health
     node bin/hapa-catalog.mjs capabilities
     node bin/hapa-catalog.mjs card-catalog contract
     node bin/hapa-catalog.mjs card-catalog query-v2 --semantic-type avatar
     node bin/hapa-catalog.mjs storefront contract
     node bin/hapa-catalog.mjs analytics api-contract
     ```
   - Open `http://127.0.0.1:8770/?view=guide` for the searchable feature/how-to Guide. These probes and the Guide are discovery surfaces; they do not authorize provider, commerce, canon, or external writes.

7. **Keys Node** (if you need local proxy for Gemini/OpenAI etc.)
   - Usually bundled or co-located with media station.

**Launch many nodes via registry patterns** (see individual launch_config in `~/.hapa_node_registry.json`). Many support `HAPA_*_PORT` env vars.

**After launching core services**, re-run from the front door:
```bash
cd ~/Desktop/hapa
npm run cli -- services   # or equivalent health sweep
```

### Maintenance and memory surfaces

Use these after any meaningful import, node change, board refresh, or documentation pass:

```bash
cd ~/Desktop/hapa-maintenance-console
npm run cli -- status

cd "$HAPA_SECOND_BRAIN_ROOT"
python3 second_brain.py health
python3 second_brain.py turn-profile --limit 5
python3 second_brain.py node-space --limit 20
```

The maintenance console shows recurring refresh cadence and recent run evidence. Second Brain shows retrieved memory, AI turn/card state, node-space relations, agent profiles, and capability bridges.

After adding AI exports or completing substantial Codex/Gemini/Hermes/Grok/Windsurf work, use the ordered memory refresh. The import is idempotent but full-scope and may take several minutes:

```bash
cd "$HAPA_SECOND_BRAIN_ROOT"
python3 second_brain.py import-ai-chats
python3 second_brain.py refresh-skills
python3 second_brain.py refresh-turn-skills --max-skills-per-turn 4
python3 second_brain.py refresh-topic-map
python3 second_brain.py refresh-ecosystem-map
python3 second_brain.py refresh-node-skills
python3 second_brain.py refresh-agents
# refresh-agents rebuilds turn examples at its default; restore the explicit four-skill shape.
python3 second_brain.py refresh-turn-skills --max-skills-per-turn 4
python3 second_brain.py refresh-topic-map
python3 second_brain.py refresh-turn-lineage --mode lightweight --changed-only --wisdom-limit 160
python3 second_brain.py refresh-capability-bridges
python3 second_brain.py refresh-grouping-registry
```

Then mirror compact records into the accelerated search layer while keeping Second Brain as the owner of raw messages and full skill evidence:

```bash
cd ~/Desktop/hapa-overwind-node
python3 -m hapa_overwind sync
python3 -m hapa_overwind native-sync
```

If the Overwind HTTP service reports stale capabilities, use `python3 second_brain.py overwind-status`; the supported CLI transport can still be healthy and complete. Do not restart or expose services merely to make a documentation check pass.

## 4. Open the Two Primary Operator Surfaces

**A. Hapa Node Space (desktop)**
- Already launched above (`npm run desktop`).
- Use it for node inventory, wiki browsing, protocol cards/flows, music library, local context.

**B. Black Horizon Fleet (Unity visualization) – the "ships" view**
```bash
cd ~/hapa-space
python3 scripts/operator_alpha_launch.py                    # check only
python3 scripts/operator_alpha_launch.py --start-services --open-unity
```

Inside Unity (after it opens the project):
- Menu: **Hapa > Black Horizon > Launch MVP Demo** (opens the fleet scene + enters Play Mode).
- If it lands on a blank scene: **Hapa > Black Horizon > Verify MVP Demo Launch Guard**, then re-launch.
- F1 / F2: in-app docs viewer HUD (copies source paths).
- Select/focus ships, enter interiors, view telemetry panels, apply Overwatch filters, play safe duty cards.
- Overwatch board (default): http://127.0.0.1:5181/
- Phone deck bridge (pairing/QR/commands): http://127.0.0.1:5192/

**Unity batch smoke** (no editor needed):
```bash
/Applications/Unity/Hub/Editor/6000.4.9f1/Unity.app/Contents/MacOS/Unity \
  -batchmode -projectPath $HAPA_SPACE_ROOT \
  -executeMethod HapaBlackHorizon.EditorVerification.HapaBlackHorizonBatchVerifier.RunRedGreenSceneWiring \
  -logFile /tmp/hapa_black_horizon_unity_batch.log
# Then inspect /tmp/hapa_red_green_scene_wiring_report.json
```

## 5. Your First Loops (Do These)

1. **Media generation loop (via hub)**
   ```bash
   python -m hapa_media_node generate \
     --base-url http://127.0.0.1:8723 \
     --token "$HAPA_MEDIA_HUB_TOKEN" \
     --prompt "ethereal starship interior, Hapa aesthetic, cinematic lighting" \
     --model schnell --steps 4 --output /tmp/hapa-first-ship.png
   ```
   Then query task status and download the asset via the hub UI or `/v1/assets/.../download`.

2. **Record lore / chronicle**
   - Use the lore node's CLI or POST to `/v1/lore`.
   - Example entry goes into `data/lore/daily/` or `entries/` as Markdown + frontmatter, mirrored to SQLite.

3. **Inspect the fleet + Overwatch**
   - In Unity fleet: focus a node ship → look at its telemetry / generated sidecars.
   - Open Overwatch board → look for existing projects (e.g. `hapa-black-horizon-mvp`).
   - Append a small test event if you have write scope (record it as evidence).

4. **Use the front-door CLI for context**
   ```bash
   cd ~/Desktop/hapa
   npm run cli -- context
   npm run cli -- nodes
   ```

5. **Run a node self-test or smoke** (media hub is the gold standard example).

**Always**:
- Record meaningful work in the owning node's repo + wiki (draft areas) + Overwatch (events / review gates).
- Prefer read-only probes before any write.
- Note the exact command + timestamp + output location for provenance.

## 6. Verification & Health Commands (Bookmark These)

**Front door / hapa**
```bash
cd ~/Desktop/hapa && npm run check && npm run smoke:cli && npm run smoke:desktop
```

**Media (strongest self-test example)**
```bash
cd ~/hapa-mlx-station
python -m hapa_media_node self-test --base-url http://127.0.0.1:8723 --token "$HAPA_MEDIA_HUB_TOKEN" --copies 2
python scripts/multi_node_hub_smoke_test.py --hub-token "$HAPA_MEDIA_HUB_TOKEN"
```

**Unity / space**
- Operator alpha script
- Batch smoke (see above)
- Generated data hub checks (live in the compiler workspace referenced by hapa-space manifest)
- Overwatch board smoke: `node hapa-overwatch-kanban/bin/overwatch-kanban.mjs smoke hapa-black-horizon-mvp`

**General node pattern**
- `GET /health` (public)
- `GET /capabilities` (bearer)
- Look for a `self_test.py` or `self-test` CLI in the node.

**Registry / discovery**
- `cat ~/.hapa_node_registry.json`
- Telemetry dashboard at its port (usually 8730)
- Re-run `npm run cli -- nodes` or equivalent after starting new services.

## 7. Common Troubleshooting

| Symptom | Likely Cause | First Checks / Fixes |
|---------|--------------|----------------------|
| Port already in use | Existing owner or conflict | Inspect exact process/listener and lease; never kill an unknown process, steal a lease or silently change ports |
| Media generation fails / no mflux | Missing deps or models | `python -m hapa_media_node self-test` first (dummy mode); install mflux + `hf auth login`; check Apple Silicon |
| Unity opens blank scene | Scene not pinned or compilation pending | Run "Verify MVP Demo Launch Guard" menu item; wait for compilation; re-launch demo |
| Health says OK but capabilities empty / no nodes listed | Auth token mismatch or node not registered | Check token env / `.node_token` files; re-register or restart with correct token; inspect telemetry node |
| "Missing root" errors in hapa CLI or site | $HAPA_* tokens not set or sibling folders absent | Set the env vars or cd into the expected Desktop layout; the front door is tolerant but reports missing pieces truthfully |
| Generated data not appearing in fleet | Compiler workspace / data hub not run or paths stale | Run the generate_* scripts referenced in hapa-space manifest + `hapa.manifest.json`; check `Assets/HapaBlackHorizon/Data/Generated` |
| Secrets / tokens in logs or git | Violation of every AGENTS.md and publication boundary | Immediately redact; never commit `.env`, `.node_token`, real outputs with keys |

Run `git status --short` + gitleaks-style scan before any publication step.

## 8. Next Steps & Deeper Reading

After this quickstart you should have:
- A living front door (Node Space)
- At least 2-3 healthy nodes visible to telemetry
- The fleet visualization running (or its smoke reports)
- A sense of the card → media → registry → wiki → Overwatch loop

**Read in this order next**:
1. [ECOSYSTEM_ARCHITECTURE.md](ECOSYSTEM_ARCHITECTURE.md) (new – layers, contracts, how nodes actually talk)
2. [GLOSSARY.md](GLOSSARY.md) (new – the invented terms)
3. [BLACK_HORIZON_FLEET_OPERATOR_GUIDE.md](BLACK_HORIZON_FLEET_OPERATOR_GUIDE.md) (new – deep dive on the Unity surface)
4. [NODE_DEVELOPMENT_LIFECYCLE.md](NODE_DEVELOPMENT_LIFECYCLE.md) (new – how to add your own node the right way)
5. Target node README + its AGENTS.md + Overwatch runbook for that node.
6. Wiki: `Canon/World Bible.md`, `Nodes/Node Capability Matrix.md`, `Operations/Overwatch Node Registry and Status Board.md`
7. `.Overwatch/ecosystem/` maps (STATUS_BOARD, INTERACTION_MAP, etc.)

**For agents specifically**:
- Re-read the wiki "Introduction for AIs".
- Study `Desktop/hapa/docs/HAPA_PROTOCOL_STANDARDS.md` and the generated protocol flows in `site/generated/protocol-flows/`.
- Use the multi-agent Overwatch Kanban protocol (scoped avatar lanes, append-only events, explicit handoff cards).
- Prefer writing durable artifacts (wiki drafts with provenance, Overwatch events, node README updates, flow explainers) over chat-only output.

## 9. Safety & Authority Reminders (Repeated for a Reason)

- Unless the owning component explicitly says otherwise for a named, verified surface, treat Hapa as First Pass / Prototype Stage. `Core` does not mean production-ready, and a passing smoke does not promise ongoing stability.
- Use existing apps, Cards, agents, and protocols as jump-off points in an artist kit; preserve attribution and verify the adapted result instead of treating prior work as a universal answer.
- This is a local-first system. Loopback first.
- No raw secrets, tokens, or private paths in committed artifacts, screenshots, board comments, or generated data unless explicitly scoped and redacted.
- Authority-crossing actions (writes to canon, scene/prefab promotion, dataset changes, live service mutations) require an Overwatch task + evidence + rollback notes.
- When in doubt: read the owning README/AGENTS.md, check `git status`, run the smallest verification, record what you did.

Welcome to Hapa. The constellation becomes coherent once you have the front door + one or two live nodes + the fleet view + Overwatch in front of you. Start small, verify everything, write provenance back into the wiki and boards.

**Update this guide** when the launch surface, registry shape, or common first-loop commands change. Link any new generator or one-command harness here.

---
*Drafted from ecosystem review of hapa/, hapa-space/, hapa-mlx-station/, node registry, manifests, Overwatch structure, and wiki references (June 2026).*

## Active working-method pilot

Agents resuming Echo Album should start with [Requirement Completion Batch Pilot](REQUIREMENT_COMPLETION_BATCH_PILOT.md). It records Calder's correction to excessive testing after tiny increments, the scope of adoption, and the current status/postmortem owners. Other agents should retrieve its evidence before reusing the method; pilot publication is not proof of universal effectiveness.

## Every-cycle delivery efficiency — 2026-11-05

At each work-cycle start, reassess priorities and real dependencies; at its end,
carry forward the useful outcome and next action. Critique premature acceptance
polish and repeated tests of met, locked requirements. Build unfinished behavior
first, reuse valid evidence, and name an invalidation before repeating expensive
checks. Use the existing handoff, not a recurring audit project. Follow the
[Hapa-wide standard](HAPA_PROTOCOL_STANDARDS.md#every-cycle-delivery-efficiency--2026-11-05).

## Quest Keeper lifecycle

Resolve the canonical node ID and its existing Quest Keeper board before starting or resuming Hapa work. Record or claim the task on that board; append meaningful progress, blockers, branch/commit, verification and handoff evidence as the work changes. Verify the live card and its link from the overall Quest Keeper view before closing it. If the board or mirror is unavailable, say which check failed and reconcile when available; never create a duplicate or silently mark the work synced. Follow the [Quest Keeper board sync standard](QUEST_KEEPER_BOARD_SYNC.md).
