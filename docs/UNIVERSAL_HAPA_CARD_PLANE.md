# Universal Hapa Card Plane

**Contract:** `hapa.overwind.card-subscriber-truth.v1`
**Serving node:** `hapa-overwind-node` at `http://127.0.0.1:8788`
**Status:** Universal Hapa Card Plane v1 released 2026-07-11 after `ow-card-036-four-promise-release-gate` passed.

Hapa Cards may be authored by many nodes, but acknowledged fleet Card state has one subscriber truth. Every durable Hapa Card has a per-Card append-only origin Hypercore: `card.created` establishes decentralized native custody without implying mint, publication, commerce, canon, or endorsement. Origin nodes then stage immutable Card/core/revision/digest commitments in durable outboxes. Overwind durably accepts those events into its append-only Postgres ledger, then serves current state and ordered change streams through rebuildable Redis and Elasticsearch projections.

The two histories have different jobs. The Card Hypercore is the Card's origin document and portable append-only custody. Overwind is the acknowledged fleet subscriber ledger and serving authority. A local core append is not an Overwind acknowledgement; an Overwind receipt does not transfer or replace origin-core authorship.

## Ownership and consistency

| Responsibility | Owner |
| --- | --- |
| Native authoring data and business rules | The origin node |
| Per-Card origin Hypercore and root/revision history | The Card's origin node; the core key remains part of Card identity |
| Immutable acknowledged Card events, revisions, comments, relationships, lineage, aliases, receipts, and subscriber checkpoints | Overwind Postgres |
| Hot Card heads, status, watermarks, subscriber streams, and invalidation | Overwind Redis |
| Full-text search, stable sort, facets, and candidate retrieval at an explicit watermark | Overwind Elasticsearch |
| Offline projections | The consuming node, labeled `local-stale` and bounded; never presented as acknowledged truth |

Every accepted mutation is append-only. Corrections append a revision, moderation event, relationship event, tombstone, or restore; they do not erase earlier history. Durable acknowledgement requires an accepted or idempotent receipt with an Overwind ledger position. Redis and Elasticsearch can be rebuilt from Postgres and never outrank it.

## Implemented surfaces

- Read and hydrate: `/v1/cards`, `/v1/cards/{card_id}`
- Search, sort, facets, stable pagination: `/v1/cards/search`
- Create, revise, tombstone, restore: authenticated Card mutation routes
- History and as-of reads: `/v1/cards/{card_id}/history`
- Temporal comments, edits, moderation, and reactions: `/v1/cards/{card_id}/comments`
- Parent/child, ancestor, and typed relationship lineage: `/v1/cards/{card_id}/lineage`
- Fixed-watermark snapshots and ordered deltas: `/v1/cards/subscriptions/*`
- Rebuild, reconcile, drift, dead-letter, and observability controls: authenticated admin and observability routes
- Matching CLI, Python SDK, dashboard, and agent/MCP tools

All protected surfaces use scoped bearer identities. Visibility policy is enforced before Redis, Elasticsearch, subscription, Lance, or fleet-cache publication.

## Fleet roles

- `hapa-dev-proto` and Atlas: origin plus acknowledged subscriber; normal Card Library reads use Overwind, while Hypercore/SQLite is bounded offline state.
- `hapa-avatar-builder`: origin for Avatar and Item Cards plus subscriber for canonical hydration/history; source JSON remains its authoring store.
- `.hapaCatalog` (`hapa-catalog-node`, port `8770`): commerce/governance origin and subscriber. Catalog owns products, SKUs, offers, inventory, rights, Operator Shell policy, composition proposals, merchandising, and governed analytic read models; Overwind owns acknowledged Card identity/history/search/lineage. Search candidates come from Elasticsearch, hot hydration from Redis/Postgres, then Catalog attaches local commerce facts. Card Multiverse query, Deck Builder, Avatar Equip, Owned, Storefront, and analytics do not create an alternate Card head or mutation authority; see [HAPA_CATALOG.md](HAPA_CATALOG.md).
- `hapa-lance-node`: small origin plus rebuildable vector/columnar subscriber; never durable Card truth.
- `hapa-anvil-node`, `hapa-lore-node`, and Second Brain: source-specific origins whose native stores remain authoring owners; Card events replicate through Overwind.
- Hapa Node Space and Wiki/agent surfaces: read, teaching, and discovery surfaces; no implicit Card mutation authority.

## Four verified promises

The released implementation guarantees replication from every conforming origin, append-only trackable history/lineage, efficient Overwind subscriber truth, and complete Card operations. The golden gate verified five origins, ten zero-lag subscribers, disconnection/replay, lifecycle reconstruction, Redis/Elasticsearch destruction and rebuild, stable search pages, security, disaster recovery, parity, and fleet cutovers. Release evidence lives in `hapa-overwind-node/docs/UNIVERSAL_HAPA_CARD_PLANE_V1_RELEASE.md`.

## Per-Card Hypercore adoption boundary

The Overwind Card Plane release evidence predates the explicit per-Card-at-birth invariant and must not be read as fleet-wide proof of that newer origin profile. `hapa-avatar-builder` is the first integrated proof: it lazily creates one real Card core, appends `card.created`, persists a compact registry receipt, and then uses the exact core/revision/digest in Stargate Formation coordinates. Other Card-producing nodes remain migration work until their owning tests prove the same invariant. Legacy projections may continue to exist, but they are not portable durable Cards until upgraded.

Canonical implementation evidence: `hapa-avatar-builder/docs/CARD_HYPERCORE_CUSTODY.md` and its custody/parity tests.
