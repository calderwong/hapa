# Hapa Arena Node

`hapa-arena-node` is the renderer-independent match authority for **Black Horizon: Stem Fleet Arena**. Its current truth status is **headless M1 experimental**: the deterministic kernel, contracts, replay/evidence paths, safe Card-effect interpreter, and executable Foundation v0 rules proof exist and validate locally; browser and Unity clients are downstream work, not complete claims.

## Ownership

The node owns:

- versioned Rulesets, Maps, Presets, Seasons, and typed parameters;
- match creation, simultaneous order submission/lock/reveal/advance contracts;
- Compute, Storage, Energy, and Communication Bandwidth match state;
- Front and Orbit scoring, terminal precedence, and recoverable match outcomes;
- Ship autonomy and AI Doctrine contracts;
- append-only match events, snapshots, replay archives, and migrations;
- causal Why explanations and privacy-aware match telemetry;
- headless simulation, batch experiments, and validation evidence.

It does not own:

- canonical source Card edits or canon promotion;
- persistent Hapa Credit minting or settlement;
- Unity/browser rendering truth, animation, or audiovisual assets;
- repository, service, prefab, or scene mutation;
- secrets or credentials;
- operational node-health claims inferred from a game.

A future `hapa-game-generation-node` may propose scenarios or content at the validated content boundary. It remains an authoring consumer/producer and never becomes match authority.

## Source

- Local root: `$HAPA_ARENA_ROOT`
- Machine Node Card/profile: `content/node/hapa-arena-node.profile.v1.json`
- Foundation Ruleset: `content/rulesets/foundation-v0.executable.json`
- Typed parameters: `content/parameters/foundation-v0.registry.json`
- Pipeline evidence: `artifacts/foundation-pipeline-report.json`

## Surfaces

UI:

- No authoritative visual UI is claimed in M1.
- The Browser Rules Lab and Unity Hapa Arena client consume the node's generated contracts, snapshots, events, and Why projections.

API:

- Default loopback bind: `127.0.0.1:8790`
- `GET /health`
- `GET /capabilities`
- `POST /v1/invoke`

CLI:

```bash
cd "$HAPA_ARENA_ROOT"
npm run health
npm run capabilities
node dist/cli/main.js invoke '<request-json>'
node dist/cli/main.js sequence '<request-array-json>'
```

## Health and capabilities

`npm run health` must return an object containing:

```json
{
  "ok": true,
  "node": "hapa-arena-node",
  "profileId": "node-profile:hapa-arena-node:v1"
}
```

`npm run capabilities` publishes the versioned operation allowlist, authoritative module families, upstream sources, downstream consumers, prohibited authority, and link to the Node profile.

## Data stores and evidence

- Content-addressed simulation bundles and archived version pins
- Append-only match event logs
- Recoverable snapshots and replay archives
- Validation, fuzz, telemetry, and supply-chain reports under `artifacts/`

The node reads canonical Hapa Cards and Arena child projections, Avatar Builder identity/presentation assets, Character Sheet Skill eligibility, and pinned Season content. Downstream consumers include Unity, Browser Rules Lab, bots, CLI, Overwatch, and Hypercore/Second Brain archive references.

## Verification

```bash
npm test
npm run verify:foundation-v0
npm run verify:node-registration
npm run verify:fuzz
npm run verify:foundation
```

Passing these commands proves the local headless contracts and evidence named by each report. It does not prove a production-hosted service, a signed application, a completed Unity/browser client, real-player delight, or publishable real Avatar/Ship content.
