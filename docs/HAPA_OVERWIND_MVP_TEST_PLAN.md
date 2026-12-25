# Hapa Overwind MVP Test Plan

**Status:** Historical MVP gates passed; Universal Hapa Card Plane v1 released 2026-07-11
**Primary demo consumer:** `hapa-music-viz`

These gates preserve the original entity/media MVP acceptance plan. The released Card-plane gate is `hapa-overwind-node/scripts/test_card_golden_release.py`; its complete regression is `python3 tests/run_smoke.py` (37/37 at release), and the scorecard is `outputs/ow-card-036-four-promise-release-evidence.json` in the release workspace.

## Test philosophy

Overwind must prove that it improves cross-app delivery without stealing write authority from app-local SQLite / JSON stores.

Every test report should emit the Hapa smoke shape:

```json
{
  "ok": true,
  "run_id": "overwind-smoke-...",
  "steps_results": [],
  "tasks": [],
  "downloads": []
}
```

## Gate 0 — Runtime decision and install proof

Acceptance:

- Operator chooses native Homebrew vs OrbStack/container runtime for Postgres and Elasticsearch.
- Redis runtime chosen separately, with native Redis preferred for media-buffer benchmarking.
- Ports and data dirs documented.
- Secrets/tokens excluded from Git.

Checks:

```bash
psql --version
redis-server --version
curl -fsS http://127.0.0.1:9200 || true
```

## Gate 1 — Node skeleton

Acceptance:

- `README.md`, `AGENTS.md`, `.gitignore`, launcher script, CLI, API server exist.
- `GET /health` public.
- `GET /capabilities` bearer-authenticated.
- `python3 -m hapa_overwind smoke` returns canonical smoke JSON.

## Gate 2 — Postgres overlay

Acceptance:

- Schema applies cleanly.
- Source adapters ingest Avatar Dashboard + Avatar Builder fixture data.
- `hapa_entities`, `hapa_edges`, `hapa_media_assets`, and `hapa_outbox` have expected counts.
- Re-running sync is idempotent.
- Source hash changes update entity version, not duplicate entity identity.

Test queries:

- Blue avatar has primary dossier image and role metadata.
- Scene has media assets and place metadata.
- Media asset records have sha256/path/bytes/MIME where available.

## Gate 3 — Elasticsearch subscriber

Acceptance:

- Subscriber reads Postgres outbox and indexes documents.
- Search returns IDs, scores, matched fields, and source pointers.
- Reindex from scratch works.
- Elasticsearch unavailable degrades to Postgres text fallback with clear `search_backend` status.

Required searches:

- `Blue systems architect`
- `Reaper fire control`
- `Bella bridge scene`
- `Orion Fleet`
- `avatar video loop`

## Gate 4 — Redis realtime / hot media pool

Acceptance:

- Redis stores compact entity summaries and attach packs.
- `POST /v1/preload` for avatar/scene writes manifests and optional bytes for eligible small/hot files.
- TTL and eviction behavior are observable.
- Invalidation event clears stale packs after source resync.
- Byte-cache budget prevents accidental full-library memory blowout.

Required checks:

- Preload Blue avatar pack.
- Preload one scene pack with multiple videos.
- Confirm `cache_state=hot` on subsequent attach-pack request.
- Confirm expired key rebuilds from Postgres.

## Gate 5 — API/CLI/UI parity

Acceptance:

- CLI commands and API endpoints return equivalent IDs/counts.
- Dashboard shows Postgres, Elasticsearch, Redis health, source sync status, outbox lag, and hot memory usage.
- API surfaces include provenance and fallback reason fields.

## Gate 6 — Music Viz integration

Acceptance:

- Existing local Avatar Builder bridge remains fallback.
- Feature flag enables Overwind path.
- Music Viz can request Avatar/Scene library from Overwind.
- Music Viz can call Overwind preload when selecting Avatar/Scene media.
- UI displays source badge: `Overwind hot`, `Overwind warm`, or `Local fallback`.
- No regression to existing `tests/run_smoke.py`.

Commands:

```bash
cd "$HAPA_MUSIC_VIZ_ROOT"
./scripts/launch_hapa_music_viz.sh --doctor
python3 tests/run_smoke.py
HAPA_MUSIC_VIZ_OVERWIND_URL=http://127.0.0.1:8788 python3 tests/run_smoke.py
```

## Gate 7 — Desktop launcher

Acceptance:

- `~/Desktop/Hapa Overwind.app` starts/reuses the API and opens dashboard.
- `~/Desktop/Launch Hapa Overwind.command` works.
- Launcher does not expose tokens in output.
- Desktop smoke verifies app opens health dashboard.

## Gate 8 — MVP demo script

Demo story:

1. Start Overwind.
2. Sync Avatar Dashboard + Avatar Builder stores.
3. Search `Blue systems architect`; show Blue entity + media relationships.
4. Preload Blue or a selected Scene into Redis.
5. Open Music Viz.
6. Enable Avatar/Scene media selection from Overwind.
7. Start a song, select avatar/scene pack, confirm media appears with low latency.
8. Show test report and Overwatch board.

The MVP gates passed and `ow-demo-mvp` is Done. Universal Hapa Card Plane v1 subsequently passed its independent security, SLO, chaos/load, disaster-recovery, documentation-parity, and four-promise golden gates.
