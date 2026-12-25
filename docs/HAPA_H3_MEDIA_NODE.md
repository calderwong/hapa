# Hapa H3 Media Node

H3 belongs to Hapa MLX Station. Open [H3 in Media Forge](http://127.0.0.1:8723/media/h3) or run `hapa media h3 doctor`. The local service exposes `POST /v1/media/h3/jobs` and a generated contract at `GET /v1/media/h3/schema`.

The browser, shell CLI and graph clients submit the same canonical job to the same durable queue. The backend registry isolates VPIPE execution. Verified video artifacts carry hashes, frame timing, seed, model revision and input lineage, and can be reused as reference inputs or exported as portable editor packets.

- Owning source: `$HAPA_MLX_STATION_ROOT/hapa_media_node/h3/`.
- Operator guide: `$HAPA_MLX_STATION_ROOT/docs/h3/README.md`.
- Runtime evidence and limitations: `$HAPA_MLX_STATION_ROOT/docs/h3/ACCEPTANCE.md`.
- Flow: [Hapa H3 Media Generation](<../../Hapa_Worldbuilding_Wiki/Operations/Flow Explainers/Hapa H3 Media Generation.md>).
- Node Space sidecar: `site/generated/protocol-flows/hapa-h3-media-generation.json`.

Readiness comes from the live doctor endpoint. A static registry entry is discovery, not an online or model-quality claim. h3.c/MLX remain backend extension points. The supplied graph consumer proves its portable package contract; external editors need their own importer. Artifacts have station-local custody; this feature does not mint Cards or publish to the fleet.

The source remains subject to Hapa's First Pass / Prototype Stage scope. VPIPE and MiniMax retain upstream ownership and licensing; see the station provenance record.
