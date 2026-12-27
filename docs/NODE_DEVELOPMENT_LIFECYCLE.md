# Node Development Lifecycle

The [prototype lifecycle addendum](PROTOTYPE_LIFECYCLE.md) also covers features,
static sketches and CLI tools. Register intent/use cases and exact owner before
handoff; do not fabricate a port or service for a non-service prototype. Use
task-first onboarding and scoped documentation indexing, not full fleet refresh.

**Status**: `draft` (2026-06-07)
**Owner**: hapa front door + Overwatch + the node in question
**Goal**: Make it obvious how to add a new well-behaved node (or significantly evolve an existing one) so that it becomes a first-class, documented, discoverable, and integrated part of the ecosystem instead of an orphan.

This is the "how to be a good citizen" checklist. It is deliberately opinionated because the value of the constellation comes from coherence, not just the sum of the parts.

## 1. Why This Matters

Hapa grows by adding narrowly-scoped nodes. Without a shared lifecycle:
- New work stays invisible to telemetry, the front door, the fleet viz, and agents.
- Maps (NODE_MAP, wiki Node Graph, Overwatch status) become stale.
- Other nodes can't easily discover or route to the new capability.
- Future agents have no AGENTS.md, no verification path, and no idea what is safe to touch.
- Publication and vault boundaries get violated accidentally.

A good node makes the whole system more understandable and trustworthy.

## 2. The Lifecycle Stages

### Stage 0: Idea & Scoping (do this before writing much code)

- Write a one-page problem statement: What real friction or missing capability does this address?
- Identify the minimal inputs and outputs.
- Complete [the durable work design gate](DURABLE_WORK.md): forecast the entire workload/growth, budget all stages and execution units, define durable commit/resume and deduplicated retention, assume interruption and name recovery/protection targets before implementation.
- Name the node (e.g. `hapa-foo-node`, `hapa-bar-station`).
- Decide its primary family (generation, coordination, cards/protocol, memory, app surface, etc.).
- List the 2–4 nodes or surfaces it will most closely interact with.
- Sketch the first verification story ("I will know this works when...").

Write this as a draft page in the wiki under `Development/` or `Operations/` (or as a CAMPFIRE.md / design note in the future repo). Get a quick Overwatch card or human signal before investing heavily.

### Stage 1: Minimal Viable Node (the contract skeleton)

Create the repo / directory following the established shape:
- `README.md` — purpose, status, inputs/outputs, interfaces (ports, CLI, UI), related nodes, operating contract.
- If the node forks, adapts, vendors, wraps, or calls an external project, put an ownership/provenance table before feature claims. Link the original repository, classify the relationship as **Adapted** or **Integrated**, state exactly what Hapa owns, and leave upstream engine/release/benchmark claims with upstream. Follow `docs/UPSTREAM_PROVENANCE.md`.
- `AGENTS.md` — safe edit boundaries, verification gates, authority notes, what must be read first.
- Source that implements at minimum:
  - `GET /health` (public, no auth).
  - `GET /capabilities` (bearer auth).
  - A tiny CLI or `--help` / `npm run` surface.
- A launchable entry point (Python `-m`, uvicorn, npm script, Swift binary, etc.).
- Basic bearer auth handling (env token or auto-generated `.node_token` with mode 600).
- If the node serves a first-party local UI, literal-loopback launches MUST automatically establish or resume a bounded browser session through an empty-body same-origin `POST`. Require an exact `Host`/`Origin` match, `Sec-Fetch-Site: same-origin`, and an explicit first-party intent header before issuing a bounded, non-browser-readable `HttpOnly; SameSite=Strict` session cookie (an opaque ID or authenticated envelope). Never require an operator to look up, copy, or paste a code; never expose bearer/bootstrap authority to browser-readable code, URLs, static assets, storage, logs, screenshots, health/status, or receipts; and deny the session route on non-loopback or cross-origin requests. Retain CSRF for browser mutations and bearer authentication for API/CLI clients.
- If the node serves UI actions that may take longer than one second, the UI must show visible loading/fetching/working state, elapsed/progress language where practical, and a success/error recovery state. No long-running local action should look like a frozen app.
- `.gitignore` that keeps DBs, artifacts, tokens, venv, build outputs, etc. out of git.
- `LICENSE`, `NOTICE.md` and the Credit Card `.hapa/credit.json`, written by `bin/hapa-license.mjs put SHELF`. Which license: [Licenses and credit](LICENSING.md). What others made keeps its own notices.

At this point you should be able to:
```bash
<launch command>
curl -s http://127.0.0.1:<port>/health
curl -H "Authorization: Bearer $TOKEN" http://127.0.0.1:<port>/capabilities
```

### Stage 2: Local Polish & Self-Verification

- Add a browser UI stub (even a static `web/index.html` served at `/` is valuable).
- Implement a **self-test** or smoke harness that produces the canonical JSON shape (`ok`, `run_id`, `steps_results[]`, optional `tasks`/`downloads`, timings, errors). The media hub `SELF_TEST_PROTOCOL.md` is the current gold standard.
- Add a FEATURE_PARITY.md or at least a table in the README that honestly marks surfaces as `verified` / `partial` / `scaffold`.
- Add HAPA_CONNECTIVITY.md, and `.hapa/sync.json` for the data this node keeps ([the rule](CODE_DOCS_AND_DATA.md)).
- Create a small test fixture or dry-run mode so people can exercise it without real side effects or credentials.
- For a first-party browser UI, test automatic initial session establishment and expiry recovery. Allow at most one coalesced retry after a typed pre-dispatch authentication rejection; never replay a mutation after an ambiguous transport/server failure or a second rejection. Include negative tests for non-loopback, cross-origin, missing/mismatched fetch metadata or intent, and browser-readable authority leaks.
- Write a CAMPFIRE.md (short "what this node is for right now" note aimed at agents doing docs sweeps).

Verification gate: Someone (or a subagent) who did not write the code can run the self-test/smoke from a fresh shell and get a clean `ok: true` report.

### Stage 3: Ecosystem Integration (the part most people skip)

This is what turns a private experiment into a Hapa node.

**A. Registry & Discovery**
- Add an entry to `~/.hapa_node_registry.json` (or the mechanism that feeds it) with:
  - `node_type`, `display_name`, `description`
  - `launch_config` (command, cwd, env with `HAPA_*_PORT`)
  - `default_port`, `auth_type`
  - `capabilities[]`
  - `parity` notes
  - `desktop` launcher info if applicable
  - `docs` pointers (readme, agents, api, feature_parity, protocol)

**B. Front Door**
- Add the node to `Desktop/hapa/docs/NODE_MAP.md` (status, role, ecosystem meaning, local path).
- Generate or hand-add an icon under the appropriate process (see `bin/sync-node-icon-consumers.js` and `site/generated/node-icons/`).
- If the node participates in any multi-node behavior, create a flow explainer + generated protocol flow JSON + process card entry (see `docs/MAKE_FLOW_AND_EXPLAINER_PROTOCOL.md` and `PROCESS_FLOW_EXPLAINER_REGISTRY.md`).

**C. Wiki**
- Create or update the node page: `Nodes/Existing/<node-id>.md`.
- Update `Nodes/Index.md`, `Node Capability Matrix.md`, and `Node Graph v2.md` if the connectivity changes.
- Add relevant Systems or Cards pages if the node introduces new mechanics.

**D. Overwatch**
- Create a runbook: `.Overwatch/nodes/<NODE_NAME>.md` (how to start/stop/validate/debug this specific node).
- Add the node to status boards, inventories, and topology maps as appropriate.
- Create an initial task / smoke card if the node is part of a larger integration.

**E. Generated / Viz Surfaces**
- If the node should appear in the Black Horizon fleet, ensure it emits (or the compiler can synthesize) the necessary sidecars (ship card, telemetry, room data, etc.).
- Update any handoff manifests or asset lists used by `hapa-dev-proto`, Node Space, or other apps.

**F. Documentation Hygiene**
- Make sure the node's own README points back to the wiki node page, its Overwatch runbook, and the front-door NODE_MAP entry.
- Add the node to any relevant "Related Hapa nodes" sections in neighboring READMEs.
- For every external engine, format, model, fork, or vendored tree, verify a direct original-repository link and an explicit Hapa-vs-upstream claim boundary. Copying an upstream benchmark into Hapa docs does not transfer authorship.

**G. Universal Card Plane (required for Card producers or subscribers)**
- Register the node's stable origin namespace, Card populations, event contract, cursor, and subscriber posture.
- Producers retain native authoring custody and a durable outbox; they do not report replication until Overwind acknowledges the immutable monotonic event.
- After acknowledgement, use Overwind Postgres for subscriber truth, Redis for hot heads/streams, and Elasticsearch for search/sort/facets.
- Local subscriber databases are rebuildable projections. An offline response must be labeled `local-stale` with an age/bound; it cannot masquerade as current truth.
- Add replay and convergence evidence for Card heads, append-only history, comments, relationships, parents/children, and lineage.
- Link the node README/AGENTS page to `hapa/docs/UNIVERSAL_HAPA_CARD_PLANE.md` and its node-specific adapter/cutover document.

### Stage 4: Hardening, Parity, and Authority

- Fill in the remaining parity surfaces (real CLI, real UI docs panel, persistent service manifest, etc.).
- Add first-party tests (unit + integration + the self-test harness).
- Exercise the node inside a multi-node flow or the Unity fleet and record evidence.
- For anything that will cross into shared canon, assets, or persistent state: obtain explicit authority, record an Overwatch review gate, preserve rollback notes.
- Run full pre-publish gates (secret scan, path token check, etc.) on the node's repo.

### Stage 5: Maintenance & Evolution

- When behavior changes, update the node's README, AGENTS.md, parity matrix, and self-test expectations.
- When connectivity changes, update NODE_MAP, wiki graphs, Overwatch topology, and any flow explainers.
- Periodically re-run the node's self-test + any dependent smokes and append results to Overwatch.
- When the node is deprecated or replaced, mark it clearly in all the maps and leave a tombstone note with migration path.

## 3. Practical Checklist (Copy This)

Before you consider a node "integrated":

- [ ] README + AGENTS.md exist and are accurate
- [ ] Every fork/wrapper has an Owned / Adapted / Integrated / Upstream provenance block, original-repository link, preserved notices, and truthful benchmark wording
- [ ] `/health` public + `/capabilities` authenticated and truthful
- [ ] A first-party literal-loopback UI establishes/resumes its bounded session automatically, keeps authority out of browser-readable state, retains CSRF, and passes strict origin/retry/no-replay tests
- [ ] Self-test or smoke produces the expected JSON shape and passes
- [ ] Process/pipeline admission includes a full-workload estimate and interruption/repeated-resume proof; committed/protected coverage and unresolved incidents are visible independently of worker liveness
- [ ] Registered in `~/.hapa_node_registry.json` with launch_config and capabilities
- [ ] Appears in `hapa/docs/NODE_MAP.md` with status/role/meaning
- [ ] Has a wiki page under `Nodes/Existing/` and is referenced from the matrices/graphs
- [ ] Has an Overwatch runbook
- [ ] Icon + any required generated artifacts (protocol flows, ship data, etc.) are present or the generators are updated
- [ ] `.hapa/sync.json` and connectivity docs exist for the node
- [ ] At least one other human or agent who did not author it has successfully launched + verified it
- [ ] Any cross-node flows the node participates in have a flow explainer + generated sidecar
- [ ] Card producers/subscribers satisfy the Universal Hapa Card Plane origin, acknowledgement, subscriber-truth, stale-fallback, and replay contract

## 4. Tools & References That Help

- Existing exemplars: `hapa-mlx-station` (self-test + reference docs), `hapa-space` (manifest + detailed parity + launch helper + publication boundary), `hapa-lore-node`, `hapa-telemetry-node`.
- `hapa/docs/` — NODE_MAP, MAKE_FLOW_AND_EXPLAINER_PROTOCOL, PROCESS_FLOW_EXPLAINER_REGISTRY, FEATURE_PARITY example.
- `site/build-data.py` and icon sync scripts (for front-door visuals).
- Overwatch `ecosystem/` maps and the board-keeper skill.
- Wiki `Nodes/` section and the various generator scripts that keep matrices/graphs in sync.
- The airtranslate wrapper and consul-proto as examples of wrapping external things while still providing full Hapa node surfaces.

## 5. Anti-Patterns to Avoid

- "I'll document it later" — the maps and agents become blind to the work.
- Hard-coding absolute paths or tokens in committed files.
- Treating generated data as canon without a promotion artifact.
- Adding a node that only talks to one other node via private shared state (use the public surfaces + generated contracts).
- Skipping the registry entry "because it's just for me."
- Writing a beautiful node but never giving it an AGENTS.md (future agents will be terrified to touch it).

## 6. When to Update This Lifecycle

- When the registry format or launch surface changes.
- When a new mandatory surface is added to the Node App Standard (e.g. persistent service manifest, in-app docs panel).
- When a major new integration point appears (new viz surface, new memory layer, new coordination protocol).
- After any full ecosystem review that surfaces recurring onboarding friction for new nodes.

A healthy ecosystem is one where adding the 15th or 30th node feels routine rather than heroic.

---
*Drafted from patterns observed across the current constellation (media hub, telemetry, lore, janus, airtranslate wrapper, hapa-space, front-door integration work, Overwatch runbooks, and wiki node pages).*

## Every-cycle delivery efficiency — 2026-11-05

At each work-cycle start, reassess priorities and real dependencies; at its end,
carry forward the useful outcome and next action. Critique premature acceptance
polish and repeated tests of met, locked requirements. Build unfinished behavior
first, reuse valid evidence, and name an invalidation before repeating expensive
checks. Use the existing handoff, not a recurring audit project. Follow the
[Hapa-wide standard](HAPA_PROTOCOL_STANDARDS.md#every-cycle-delivery-efficiency--2026-11-05).
