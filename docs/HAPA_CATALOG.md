# .hapaCatalog Ecosystem Guide

**Canonical node ID:** `hapa-catalog-node`
**Source:** `$HAPA_DESKTOP_ROOT/hapa-catalog-node`
**Runtime:** `http://127.0.0.1:8770` (loopback)
**Board:** `hapa-app-hapa-catalog-node`

`.hapaCatalog` is Hapa's local-first, agent-native retail and distribution operating environment, Card Multiverse explorer, buyer Storefront, and governed analytics workbench. It combines typed catalog and item-master truth with source-aware Hapa Card discovery, inventory, forecasting, purchasing, logistics, pricing, marketing, ecommerce, governance, and evidence. Accountable Hapa agent identities receive modular Operator Shells scoped to a geography, product line or type, brand, portfolio, channel, supplier, or an intersection of those scopes.

An Operator Shell carries a mission, effective scope, capabilities, policy and decision rights, capital envelope, memory references, autonomy mode, decisions, actions, outcomes, and learning. The Hapa Agent Registry owns stable identity and runtime capability discovery; `.hapaCatalog` owns the retail operating assignment. Private Shell policy, capital, credentials, and memory remain outside the public registry projection.

## What it owns

- staged supplier and marketplace ingestion, source mapping, and provenance;
- canonical products, SKUs, identifiers, parties, offers, media, and item relationships;
- inventory positions, purchasing plans, supply risk, logistics, and reconciliation evidence;
- forecasts, scenarios, opportunities, proposals, capital allocation, and approval records;
- governed action contracts, outcome attribution, scorecards, earned autonomy, and learning;
- API, JSON CLI, responsive web, Electron, static demo, tests, and append-only board parity.

## Card Multiverse and source diversity

The Card Multiverse keeps Card identity separate from its local product, offer, inventory, entitlement, and analytic projections. It can represent source-native Avatar, Item, Object, Relic, Scene, Place, World, Tarot, Song, Set, Deck, Skill, Node, Protocol, Quest, Mission, Episode, Volume, Hell Week semantic variants, media derivatives, pointers, and unknown forms without forcing them into one visual or commercial schema.

Its query contract preserves orthogonal axes for source, schema kind, semantic type, canon state, formation, run, collection, hardpoint, relationship, history, media role, and commerce state. Parent/child ancestry, typed relationships, source assets, forge events, revisions, and history remain part of Card identity evidence; none of them silently makes a Card sellable or grants an actor authority.

The current local adapters include Hapa Avatar Builder Avatar, Item, Scene, Tarot, and Song evidence plus Hapa Dev Proto Card and Hell Week families. Provider certification, quarantine, replacement, capability rollout, composition validation, merchandising, and bounded unknown/missing states are explicit rather than inferred from artwork.

## Experiences

- **Card Shop:** internal product, offer, party, media, inventory, provider, quarantine, and source-projection operations.
- **Storefront:** source-aware portals, featured shelves, Living Card dossiers, relationship exploration, schema-aware comparison, guided recipes, test-mode cart/checkout, receipts, and entitlements.
- **Deck Builder:** named, reversible buyer Deck composition with zones, comparisons, compatibility evidence, and no mutation of source Cards.
- **Avatar Equip:** hardpoint-aware Item and Skill equip proposals. A proposal remains distinct from a source-equipped fact or accepted composition.
- **Owned:** receipts, entitlements, owned editions, media manifests, Deck membership, equip proposals, and related discovery without collapsing those records into base Card identity.
- **Analytics:** Control Tower, Query Studio, Metric Library, Watches, Reports, and Data Health across Executive, Operator, Agent, and Evidence presentations and supported business-role lenses.
- **Guide:** a searchable ten-chapter in-app handbook with role quick starts, direct route launches, truth/authority guidance, and a printable local reference.

## API, CLI, and UI surface map

| Surface | Current local families |
|---|---|
| API | `/v1/card-*`, `/v1/overwind/*`, `/v2/card-query`, `/v2/card-compositions/*`, `/v2/card-capabilities*`, `/v2/card-providers/*`, `/v2/card-merchandising*`, `/v1/storefront/*`, `/v1/analytics/*`, and `/v1/docs` |
| JSON CLI | `card-catalog` query/composition/capability/provider/merchandising commands; `storefront` browse, compare, Deck, Owned, cart, checkout, order, and reveal commands; `analytics` context, metric, semantic-query, dashboard, watch, report, and export commands |
| Web / Electron | Now, Analytics, Business, and Control node groups; resident evidence inspector; Storefront; Card Shop; role/perspective context; command launcher; and Guide |
| Static docs/demo | Read-only documentation and selected snapshot experiences; static presentation does not imply authenticated writes, live inventory, or public commerce |

Use the node's live `/health`, authenticated `/capabilities`, current CLI help, and source-linked documentation before automating a route. A surface being rendered does not by itself prove production data, provider availability, commerce approval, or external-write authority.

## Operating boundary

- Source code and small fixtures live in Git; tokens, databases, imports, forecasts, logs, and projections live under `$HOME/Library/Application Support/HapaCatalog` or another configured external state root.
- The service is loopback-first. `/health` is public; `/capabilities`, `/v1/*`, and `/v2/*` are credential-bound unless a route's canonical contract explicitly narrows that rule. The first-party UI uses a same-origin local session.
- Fixture and scaffold evidence is labeled separately from live integration, human review, and production evidence.
- External writes cross provider-neutral action boundaries and retain approval, actor, provenance, and audit evidence.

## Ecosystem relationships

- **Hapa Agent Registry:** stable agent identity, presence, and capability discovery; `.hapaCatalog` attaches business scope and operating authority.
- **Telemetry and Node Space:** health, launch, discovery, and fleet visibility.
- **Quest Keeper / Overwatch:** append-only roadmap, verification, and handoff evidence.
- **Second Brain:** searchable node descriptions, wiki evidence, node skills, capability bridges, and durable operating knowledge.
- **Overwind:** acknowledged Hapa Card subscriber truth. `.hapaCatalog` remains the transactional writer for commerce and governance source data; its durable origin outbox replicates Card events to Overwind. Normal Card search uses Overwind Elasticsearch, hot hydration uses Redis/Postgres, and local commerce facts are attached afterward. Offline results are explicitly bounded `local-stale` projections.
- **Lance:** rebuildable vector/columnar projection of the Overwind Card plane; never durable Card truth.
- **Cards / Anvil:** Hapa Cards can be placed as advisors, governors, critics, or process participants without gaining implicit authority.

## Protocol and truth boundaries

- **Card identity and history:** Overwind owns acknowledged Card revisions, comments, relationships, history, lineage, and serving watermarks after durable acceptance. Catalog-owned source and commerce facts hydrate those Cards without becoming an alternate Card head.
- **Commerce:** a Card, product, SKU, offer, seller, price, availability record, entitlement, and owned edition are separate facts. Discovery never implies eligibility or approved live selling terms.
- **Composition:** Deck membership and Avatar Equip are reversible local composition proposals. They do not rewrite parents, forge lineage, source assets, hardpoints, or source-equipped state.
- **Providers:** provider identity, certification evidence, observations, quarantine, release, outage, and replacement are governed records with explicit provenance.
- **Analytics:** governed metrics retain formula, grain, unit, dimensions, owner, sensitivity, freshness, and lineage. Semantic queries are allowlisted and plan-explainable; analytics starts read-only, and authorized configuration writes remain local and auditable.
- **Authority:** perspective, role, selection, placement, merchandising, or analytic recommendation never grants execution authority. External writes require a separately authorized action boundary.

## Canonical documentation surfaces

| Surface | Representation |
|---|---|
| Node source | [README](../../hapa-catalog-node/README.md), [AGENTS.md](../../hapa-catalog-node/AGENTS.md), `hapa-node.json`, and `docs/` |
| Feature and how-to guide | [Comprehensive feature guide](../../hapa-catalog-node/docs/HAPA_CATALOG_FEATURE_GUIDE.md) and [printable local handbook](../../hapa-catalog-node/docs/hapa-catalog-feature-guide.html) |
| Interface contracts | [API](../../hapa-catalog-node/docs/API.md), [Analytics API](../../hapa-catalog-node/docs/ANALYTICS_API.md), [Storefront](../../hapa-catalog-node/docs/STOREFRONT.md), and CLI help in `bin/hapa-catalog.mjs` |
| Card protocols | [Card envelope v2](../../hapa-catalog-node/docs/HAPA_CARD_CATALOG_V2_CONTRACT.md), [Multiverse query](../../hapa-catalog-node/docs/HAPA_CARD_MULTIVERSE_QUERY.md), [taxonomy](../../hapa-catalog-node/docs/HAPA_CARD_TAXONOMY.md), [relationship graph](../../hapa-catalog-node/docs/HAPA_CARD_RELATIONSHIP_GRAPH.md), [composition rules](../../hapa-catalog-node/docs/HAPA_CARD_COMPOSITION_RULES.md), and [provider registry](../../hapa-catalog-node/docs/HAPA_CARD_PROVIDER_REGISTRY.md) |
| Buyer and build protocols | [Storefront](../../hapa-catalog-node/docs/STOREFRONT.md), [Deck Builder](../../hapa-catalog-node/docs/HAPA_CAPABILITY_DECK_BUILDER_V3.md), [Avatar Equip](../../hapa-catalog-node/docs/HAPA_AVATAR_EQUIP_CHAMBER.md), and [Owned](../../hapa-catalog-node/docs/HAPA_OWNED_CAPABILITY_VAULT.md) |
| Hapa front door | this guide, `README.md`, `docs/NODE_MAP.md`, `docs/ECOSYSTEM_ARCHITECTURE.md`, and `docs/NEW_AGENT_QUICKSTART.md` |
| Wiki | `Nodes/Existing/hapa-catalog-node.md`, the Commerce / Retail Operations capability pages, and `Operations/Hapa Catalog API CLI UI Protocol Surface Matrix.md` |
| Operations | `$HAPA_OVERWATCH_ROOT/nodes/MAC_HAPA_CATALOG_NODE.md`, status board, topology, workspace inventory, and source index |
| Runtime registry | `$HOME/.hapa_node_registry.json` entry `hapa-catalog-node` |
| Second Brain | project README/CLI docs, wiki article, ecosystem map, node-skill map, and retrieval for `.hapaCatalog` |

See [UNIVERSAL_HAPA_CARD_PLANE.md](UNIVERSAL_HAPA_CARD_PLANE.md) for the shared ownership, API, consistency, and cutover contract. Catalog's implemented adapters are documented in [OVERWIND_CARD_ORIGIN.md](../../hapa-catalog-node/docs/OVERWIND_CARD_ORIGIN.md) and [OVERWIND_CARD_SUBSCRIBER.md](../../hapa-catalog-node/docs/OVERWIND_CARD_SUBSCRIBER.md).

When facts differ, use current source, live health/capabilities and CLI output, and board evidence before derived maps or older documentation. Treat the node manifest as a contract that must be reconciled when it disagrees with those primary surfaces rather than propagating either version silently.
