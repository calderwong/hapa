# Hapa Overwind Data Layer

**Status:** Historical MVP architecture, superseded for Hapa Cards by released Universal Hapa Card Plane v1 (2026-07-11)
**Working node name:** `hapa-overwind-node`
**Board:** `hapa-app-hapa-overwind-node`
**Primary consumer test:** `hapa-music-viz` Avatar / Scene media selection and compositor preload flow

> This document preserves the original generic entity/media projection design. For Hapa Cards, the current contract is [UNIVERSAL_HAPA_CARD_PLANE.md](UNIVERSAL_HAPA_CARD_PLANE.md): Overwind Postgres is acknowledged append-only subscriber truth, while Redis and Elasticsearch are rebuildable serving projections. Release evidence is in `hapa-overwind-node/docs/UNIVERSAL_HAPA_CARD_PLANE_V1_RELEASE.md`.

## Original goal

Create a unified local data orchestration and delivery layer for the Hapa node swarm while preserving each app's SQLite database as its own local writer/source of truth.

For generic entities, private source text, media, and metrics, Overwind remains a rebuildable over-layer and does not replace source writers. For acknowledged Hapa Cards, the released contract is deliberately stronger: origin nodes keep authoring custody, while Overwind Postgres owns subscriber history, lineage, receipts, and checkpoints.

## Core doctrine

- **SQLite stays the app writer.** Each Hapa app owns its local file, schema, write lifecycle, and migration cadence.
- **Postgres is domain-specific.** It remains a relational mirror for generic entities/content/metrics, but its immutable Hapa Card ledger is acknowledged subscriber truth.
- **Elasticsearch is a search subscriber.** It indexes text, tags, lore, relationships, transcript excerpts, media descriptions, and AI-search fields from Postgres events.
- **Redis is the real-time hot pool.** It holds hot indexes, session manifests, preloaded media bytes or file handles, thumbnails, avatar/scene attach packs, and pub/sub invalidation signals.
- **Serving projections are rebuildable.** Elasticsearch and Redis replay from Postgres. The acknowledged Card ledger itself is protected by backup/restore and is not treated as a disposable cache.
- **No silent truth upgrades.** Search/cache results return IDs and provenance pointers, not unverified canon.

## Name

**Overwind**: an over-layer wind/current that moves across the Hapa node swarm. It does not seize app authority; it carries fresh projections, search winds, and hot media currents between nodes.

## Architecture

```text
Hapa App SQLite DBs / JSON stores / manifests
  (one writer per app, many readers)
        |
        |  source adapters / app manifests / incremental scans
        v
Postgres Over-layer (relational projection + global IDs + edges)
        |
        |  durable event stream / LISTEN-NOTIFY / outbox table
        +-----------------------> Elasticsearch subscriber
        |                         (search documents, relation-aware queries)
        |
        +-----------------------> Redis realtime layer
                                  (hot media pool, attach packs, pub/sub, indexes)
```

## First MVP source set

Start narrow enough to demo:

1. `hapa-avatar-dashboard`
   - `data/avatar-index.json`
   - `data/ocr/*.json`
   - `Avatars/*` source paths
2. Hapa Avatar Builder stores used by Music Viz
   - `avatar-store.json`
   - `scene-store.json`
   - builder media folder
3. `hapa-music-viz`
   - its media vault metadata under `~/hapa_artifacts/hapa-music-viz/media/`
   - playlist/set records
   - Avatar Builder bridge projections currently built by `hapa_music_viz/avatar_bridge.py`
4. Hapa Avatar Agent contract from Second Brain
   - `hapa_avatar_agents/avatar-agent-contract.json`
   - agent archetypes, harness bindings, prompt contracts, output schemas, and persistence targets
5. Optional second MVP reader: `hapa-song-registry`
   - registry IDs, audio paths, tags, stems, lyric timing availability, telemetry availability

## MVP data model

Postgres schema should begin with generic, typed records before overfitting:

- `hapa_sources`: app/node/source registry, path, adapter version, sync state.
- `hapa_entities`: global entity IDs, source app, source local ID, type (`avatar`, `scene`, `media`, `card`, `song`, `place`, `asset`, `relationship`, `agent_archetype`, `prompt_contract`, `schema`, `harness`, `persistence_target`).
- `hapa_entity_versions`: JSONB snapshots with source hash, observed time, sync run ID.
- `hapa_edges`: typed relationships (`avatar_has_media`, `scene_has_avatar`, `scene_has_media`, `media_depicts_avatar`, `song_drives_scene`, `card_describes_avatar`).
- `hapa_agent_archetypes`: contract-shaped view over avatar-agent archetype entities.
- `hapa_avatar_agent_outputs`: future write-through table for generated avatar-agent outputs.
- `hapa_media_assets`: file paths, MIME, sha256, byte size, dimensions/duration, thumbnail path, vault/source policy.
- `hapa_outbox`: append-only committed projection events for Elasticsearch and Redis subscribers.

Elasticsearch index families:

- `hapa_entities_v1`
- `hapa_media_v1`
- `hapa_avatar_scene_v1`
- `hapa_cards_v1`

Redis key families:

- `overwind:entity:{id}` — compact JSON summary.
- `overwind:media:{media_id}:manifest` — metadata + local file pointer + sha256.
- `overwind:media:{media_id}:bytes` — optional hot byte cache for small/active media.
- `overwind:attach-pack:avatar:{avatar_id}` — all media/indexes needed to load an avatar.
- `overwind:attach-pack:scene:{scene_id}` — all media/indexes needed to load a scene.
- `overwind:avatar-agent-archetype:{slug}` — compact hot archetype summary for runtime routing.
- `overwind:search-hit:{query_hash}` — short-lived query result IDs.
- `overwind:pubsub:*` — invalidation and preload notifications.

## API contract

Loopback by default, Hapa bearer auth.

Required MVP endpoints:

- `GET /health` public.
- `GET /capabilities` authed.
- `POST /v1/sync/run` authed, dry-run-capable.
- `GET /v1/sync/status` authed.
- `GET /v1/entities/{id}` authed.
- `GET /v1/search?q=&types=&limit=` authed; backed by Elasticsearch when available, Postgres fallback when not.
- `GET /v1/avatars/{id}/attach-pack` authed; returns Redis-backed pack when hot, Postgres pack otherwise.
- `GET /v1/scenes/{id}/attach-pack` authed.
- `POST /v1/preload` authed; accepts avatar IDs, scene IDs, media IDs, target app, byte-budget, ttl.
- `GET /v1/preload/{job_id}` authed.
- `GET /v1/redis/status`, `GET /v1/elasticsearch/status`, `GET /v1/postgres/status` authed.
- `GET /v1/test/fixture-pack` authed; deterministic test payload.

CLI parity:

```bash
python3 -m hapa_overwind health
python3 -m hapa_overwind capabilities
python3 -m hapa_overwind sync --source avatar-builder --dry-run
python3 -m hapa_overwind sync --source avatar-builder
python3 -m hapa_overwind search "Blue systems architect" --type avatar
python3 -m hapa_overwind attach-pack avatar blue --preload
python3 -m hapa_overwind smoke
```

## Music Viz integration target

Current Music Viz Avatar Builder bridge reads local JSON and filesystem paths in `hapa_music_viz/avatar_bridge.py`. That works, but media selection/compositor flows can pay repeated filesystem/index costs and cannot easily subscribe to cross-node changes.

MVP target:

1. Keep existing bridge as fallback.
2. Add optional env flag: `HAPA_MUSIC_VIZ_OVERWIND_URL=http://127.0.0.1:8788`.
3. Add `GET /v1/avatar-builder/library?source=overwind|local|auto` behavior:
   - `auto`: try Overwind attach packs; fallback to local bridge.
   - response includes `source`, `latency_ms`, `cache_state`, `fallback_reason`.
4. When a user selects an Avatar or Scene, Music Viz calls Overwind `/v1/preload` with selected IDs.
5. Redis holds the hot attach pack and optional byte-cache for active media.
6. Music Viz compositor reads stable file URLs/manifests immediately and subscribes to invalidation for updates.

## MVP acceptance criteria

- Postgres mirrors Blue/Reaper/avatar-builder scene/media records with stable global IDs and relationship edges.
- Elasticsearch search for `Blue systems architect`, `Bella bridge scene`, and `Reaper fire control` returns entity IDs and source paths.
- Redis attach pack for a selected Avatar/Scene can be preloaded, listed, invalidated, and expired.
- Music Viz can load Avatar/Scene media through Overwind with local bridge fallback.
- Smoke test proves Postgres, Elasticsearch, Redis, API, CLI, desktop launcher, and Music Viz integration path.
- Demo script opens Music Viz, searches/selects an Avatar or Scene, preloads media, and starts playback/compositor without visible SQLite polling latency.

## Hardware posture

This Mac Studio can run the stack locally. Use conservative MVP defaults first:

- Postgres: correctness and relation traversal; let OS page cache work before over-tuning.
- Elasticsearch: 4–8 GB heap for MVP, grow later.
- Redis: start with 16–32 GB maxmemory for MVP, then profile active media packs. Do not jump straight to 100–200 GB without memory telemetry and eviction tests.

Runtime decision executed 2026-06-13: native Homebrew services are installed and running. Postgres 16 uses database `hapa_overwind`; Redis 8.8 is capped at 16 GiB with `allkeys-lru`; Elasticsearch 7.17.4 runs loopback/single-node with Homebrew OpenJDK 17 and ML disabled for Apple Silicon compatibility. See `$HAPA_OVERWIND_ROOT/docs/NATIVE_RUNTIME.md`.

## Hapa standard checklist

- README + AGENTS.md for `hapa-overwind-node`.
- `/health`, `/capabilities`, API, CLI, UI/dashboard.
- Deterministic smoke JSON.
- Desktop launcher and app bundle.
- `.node_token`, `.env`, DB files, Redis dumps, Elasticsearch data dirs, and generated media excluded from Git.
- Registry entry, NODE_MAP entry, wiki node page, Overwatch board, and Quest Keeper visibility.
- Music Viz integration behind a reversible feature flag.

## Test plan summary

See `docs/HAPA_OVERWIND_MVP_TEST_PLAN.md` for detailed test gates.

## Universal Card Plane v1 completion

The later Card-plane hardening added durable origin outboxes, immutable ingress receipts, a Postgres event/lineage ledger, Redis Streams and hot heads, Elasticsearch search/sort/facets, snapshots/deltas, complete Card operations, fleet producer/subscriber cutovers, scoped auth/privacy, convergence SLOs, 100k chaos/load proof, empty-service disaster recovery, ecosystem documentation parity, and a five-origin/ten-subscriber golden release. The permanent suite passed 37/37 at release.
