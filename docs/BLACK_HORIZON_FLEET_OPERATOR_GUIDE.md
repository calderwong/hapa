# Black Horizon Fleet Operator Guide

**Status**: `draft` (2026-06-07)
**Primary surface**: `hapa-space` (Unity Black Horizon Fleet MVP)
**Related**: Overwatch board (http://127.0.0.1:5181/), phone deck bridge (http://127.0.0.1:5192/), generated data hub, `hapa` Node Space.

This guide is the practical "how to use the fleet view as an operator (human or agent)" companion to the detailed technical docs that already live in `hapa-space/` (README.md, AGENTS.md, `docs/FEATURE_PARITY.md`, `docs/API_PARITY.md`, `hapa.manifest.json`, `scripts/operator_alpha_launch.py`).

Read those first for exact commands, smoke methods, and authority rules. This document focuses on the mental model, daily workflow, and what the visualization is actually telling you.

## 1. The Core Metaphor

- **The Fleet** = the entire local Hapa node constellation, rendered as spacecraft.
- **A Ship** = one node (telemetry node, media hub, lore node, janus world, dev-proto, etc.).
- **Ship telemetry / panels** = live or generated health, capabilities, task state, runtime data for that node.
- **Ship interior** = the "inside" of the node's responsibility (rooms, duty stations, card surfaces).
- **Duty cards** = safe, playable actions or visualizations attached to a node/ship.
- **Overwatch board** = the fleet comms / operations log (tasks, evidence, review gates, authority decisions).
- **Phone** = a second-screen controller (pairing, motion as interior camera, command relay).
- **Operator** = you (human or agent) moving between overview (fleet), focus (selected ship), interior work, and coordination (board).

The goal of the MVP is to make the abstract "bag of services + wiki + cards" feel like a single coherent operational environment you can walk around inside.

## 2. Getting the Fleet on Screen (Fast Path)

From `hapa-space`:

```bash
python3 scripts/operator_alpha_launch.py                    # check / readiness
python3 scripts/operator_alpha_launch.py --start-services --open-unity
```

In the Unity editor (once the project is open):
- **Hapa > Black Horizon > Open MVP Demo** — just load the scene.
- **Hapa > Black Horizon > Launch MVP Demo** — load scene + enter Play Mode.
- **Hapa > Black Horizon > Verify MVP Demo Launch Guard** — if you land on a blank/default scene (common after recompile or first open). This pins the correct scene in build settings and validates wiring.

Once in Play Mode you should see the fleet of node ships. Use keyboard/mouse, on-screen UI, or phone commands to:
- Select / Cycle ships
- Focus / Recenter camera on selected ship
- Toggle / Enter / Exit ship interior
- Apply / Cycle Overwatch filters (read-only board projections)
- Play safe duty cards (visualizations that don't mutate persistent state)
- Request authorized actions (records an envelope for later review; does not execute by itself)

**In-app help**: F1 expands the docs HUD; F2 cycles through available docs (README, AGENTS, parity matrices, etc.) and offers copy-source-path.

## 3. What You Are Actually Looking At

The ships and their interiors are driven by **generated data contracts** produced by compiler/workspace scripts (referenced in `hapa.manifest.json` and the phase generators). These live in `Assets/HapaBlackHorizon/Data/Generated` after a successful generation pass.

Typical generated artifacts you will see reflected in the UI:
- Fleet manifest + ship cards
- Room / interior panel presets
- Node runtime state + telemetry sidecars
- Live control plane projections
- Agent crew ops console data
- Authority / release / rollback manifests
- Match / orbit / epic clock data (more experimental)

These files are the **current truth contract** between the rest of the ecosystem (node registry, Overwatch events, wiki, media artifacts, etc.) and the 3D runtime. They are labeled as generated/proposal until a review or promotion artifact explicitly promotes them.

If the fleet looks stale or a ship is missing expected panels:
1. Check that the relevant generator was run in the compiler workspace.
2. Re-run the operator launch or the specific "generate_unity_generated_data_hub.py --check" style commands.
3. Look at the latest phase logs / smoke reports in `hapa-space/`.

## 4. The Three Main Operating Modes

**Overview (Fleet view)**
- See the whole constellation at once.
- Quickly spot which nodes are healthy / recently active / have open work.
- Apply Overwatch filters to focus on specific classes of task or node.
- Good for situational awareness and "what should I pay attention to next?"

**Focus / Exterior**
- Camera locked on one ship.
- See higher-level telemetry, recent events, and the ship's "public" identity card.
- Good for deciding whether to go inside or issue a command.

**Interior (Cockpit / Room panels)**
- Walkable or panel-based view of the selected node's responsibilities.
- Duty card surfaces, telemetry readouts, workboard mirrors (partial), etc.
- This is where you "do the work of that node" in the simulated environment.
- Commands (keyboard, mouse, phone, WebSocket) are routed through `HapaInputRouter`.

The phone bridge adds a second-screen layer: pairing, QR, motion-as-camera-pose, safe command relay, and last-command acknowledgement. Full physical 6DOF acceptance still requires device evidence in the relevant parity cards.

## 5. Coordination with Overwatch (The Real Work Surface)

The Unity fleet is a **visualization and command surface**. The actual task tracking, review gates, evidence, and multi-agent handoff live on the Overwatch board.

Typical loop:
1. Look at the fleet → notice a ship with open work or stale telemetry.
2. Open the Overwatch board (default 5181) or the in-Unity Overwatch filter/panel.
3. Find or create the relevant task / review card for that node or integration.
4. Do the work (inside the ship, via phone, via CLI on the real node, via media gen, via wiki edit, etc.).
5. Record evidence, checkpoints, or review decisions back through the board (or phone bridge that appends authority envelopes).
6. Update the generated sidecars if the change should be visible in the fleet.
7. Verify with smoke / self-test / board smoke.
8. Move the card only after verification.

The fleet makes the state *visible and navigable*; the board makes the work *accountable and coordinated*.

## 6. Common Operator Workflows

**"I just want to see everything healthy"**
- Run operator alpha check.
- Launch the demo.
- Cycle through ships and look at their telemetry panels.
- Check the Overwatch board smoke status.
- Re-run any failing self-tests visible on the ships.

**"I need to exercise a specific node through its ship"**
- Select the ship.
- Enter interior.
- Play the relevant safe duty card(s).
- If you have authority scope, use RequestAuthorizedAction + board evidence.
- Record the session (with rollback notes if it touched persistent state).

**"Phone as controller"**
- Pair the phone deck bridge.
- Use the phone for motion (interior camera), command relay, or as a second view.
- The bridge writes local command files + appends board evidence; Unity consumes the state via WebSocket or file bridge.

**"Something looks wrong / data is stale"**
- Check the latest generated data hub reports and phase logs.
- Re-run the generator scripts referenced in the hapa-space manifest.
- Run the batch smoke verifier and inspect the JSON report.
- Look at the corresponding Overwatch task or smoke card for known gaps.

**"Multi-agent or handoff work"**
- Use the shared Overwatch project (e.g. `hapa-black-horizon-mvp`).
- Assign scoped avatar lanes.
- Every agent appends progress, blockers, and verification to the event log.
- The fleet view can be used by any participant to get a shared visual of current node state.

## 7. Verification & Smoke Surface (Do This Often)

- Operator alpha script (one-command check + optional launch).
- Unity batch smoke (red/green scene wiring report).
- In-Play "Run Full Smoke Report" (writes `/tmp/hapa_black_horizon_full_smoke_report.json`).
- Generated data hub checks (in the compiler workspace).
- Overwatch board smoke for the project.
- Individual node self-tests (especially media hub) that feed the telemetry the fleet consumes.

The parity matrices in `hapa-space/docs/` explicitly call out what is `verified`, `partial`, `scaffold`, or `blocked` across direct Unity runtime, Overwatch API, phone bridge, and generated-data contracts.

## 8. Authority & Safety in the Fleet Context

Even inside the beautiful 3D visualization:
- Playing a **safe** duty card is usually a local visualization only.
- Anything that mutates persistent node state, canon, generated assets that will be promoted, or live services requires the full authority ritual (Overwatch task + evidence + rollback notes + verification).
- The `RequestAuthorizedAction` command records intent/envelope but does **not** execute the mutation by itself.
- Keep secrets out of all generated sidecars, board comments, screenshots, and logs.
- The publication boundary for `hapa-space` itself is strict: purchased vendor kits, heavy screenshots, raw generated exports with private paths, etc. stay in the vault.

See `hapa-space/docs/PUBLICATION_BOUNDARY.md` and the authority section of the manifest.

## 9. Current Known Gaps (Call Them Out)

From the parity work:
- Physical phone 6DOF controller acceptance still needs device evidence.
- Node workboard interiors have strong browser/phone proof; Unity runtime panels are still catching up (generated data mirror exists).
- Full persistent service manifests and always-on surfaces for every node.
- Some content capture, release, and promotion pipelines are still partial.

These are tracked as explicit gap cards in Overwatch and in the parity documents. When you collect new evidence (a working smoke, a physical device test, a completed integration), update the relevant card and the matrices.

## 10. Relationship to Other Surfaces

- **hapa Node Space / front door**: The map, the inventory, the protocol cards, the wiki reader, the CLI for context. Use it to decide *which* ship to focus on and to understand the broader ecosystem.
- **hapa-dev-proto**: The "real" daily operator app for cards, workspaces, and projections. The fleet is a visualization layer on top of (or parallel to) that work.
- **Raw node CLIs / UIs**: When you need to do real work (generate media, record lore, query janus, etc.), go to the actual node surfaces. The fleet shows you the *result* of that work in the shared operational metaphor.
- **Wiki + Overwatch**: The long-term memory and the coordination tape. The fleet is the *live visual embodiment*.

A healthy operator day often involves all of them: Node Space or wiki for orientation → fleet for shared visual state → real node tools or phone for action → Overwatch for recording and coordination → fleet refresh to see the result.

## 11. Quick Reference Commands

See the full list in `hapa-space/README.md` and the manifest. The most useful for operators:

- `python3 $HAPA_SPACE_ROOT/scripts/operator_alpha_launch.py --start-services --open-unity`
- Unity menu items under **Hapa > Black Horizon**
- Batch smoke (the long Unity -batchmode command that produces the red/green report)
- Generated data checks in the compiler workspace
- Overwatch board smoke for the project
- Phone bridge smokes (`npm run smoke:*` in the bridge directory)

## 12. How to Improve This Guide

- When a new command surface, phone capability, or generated contract becomes reliable, add a workflow section here.
- When a major parity gap closes, update the "known gaps" section and point to the evidence.
- When the fleet visualization itself evolves (new room types, better workboard mirroring, canon orbit visuals, etc.), add the new operating mode.
- Link any new one-command harness or visual explainer here.

The fleet view is one of the most powerful onboarding and operational tools in the entire ecosystem precisely because it turns "a bunch of localhost services" into something you can literally fly around and feel responsible for.

Use it. Break it (safely). Record what you learned in Overwatch and the wiki. Then help the next operator (or agent) get to the same "aha" faster.

---
*Companion to the technical documentation in hapa-space/. Drafted after reviewing the MVP scene, generated data contracts, parity matrices, launch helpers, phone bridge, Overwatch integration, and recent phase logs.*