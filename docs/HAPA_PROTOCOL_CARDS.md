# Hapa Protocol Cards

Generated thumbnail art for complex Hapa protocols lives in:

`$HAPA_DESKTOP_ROOT/hapa/site/generated/protocol-cards`

## Series Intent

These images are lore-forward protocol thumbnails. Each card uses the same visual language while encoding the function of a protocol: parity, memory, sharpening, vectors, inter-node flow, agent delegation, avatar lineage, and Second Brain deployment.

The images intentionally avoid baked-in readable text so the app, wiki, or card renderer can overlay titles consistently.

## Cards

- `protocol-spine-ui-api-cli-parity.png` - one feature spine feeding UI, CLI, and API.
- `roll-the-tapes-sovereign-memory.png` - append-only durable memory and replayable truth.
- `continuous-sharpening-bruce-lee-compression.png` - absorb useful context, drop noise, add lived context, record feedback.
- `love-truth-conviction-vectors.png` - context, validation, and execution converging into one protocol engine.
- `inter-node-control-data-plane.png` - node routing through control-plane beams and durable data rails.
- `hermes-delegation-agent-harness.png` - safe long-running agent delegation with profile, tools, memory, schedule, and writeback.
- `avatar-lineage-trellis-gate.png` - avatar identity provenance and Trellis-safe 3D prep.
- `second-brain-enrichment-deployment-map.png` - retrieval, lineage, node skills, agents, bridges, and deployment opportunities.

## Machine Index

Use `site/generated/protocol-cards/index.json` for titles, IDs, functional descriptions, and filenames.

Preview sheet: `site/generated/protocol-cards/hapa-protocol-cards-contact-sheet.png`

## Operating Card Library

Use `site/generated/protocol-cards/protocol-card-library.json` for first-class Protocol Card records. This library points to:

- wiki card pages under `$HAPA_DESKTOP_ROOT/Hapa_Worldbuilding_Wiki/Cards/Protocol Cards/`;
- canonical protocol pages and Flow Explainers;
- Second Brain article slugs;
- card verbs and functions for app/game usage.

The current operating cards include the three sequential pass cards:

- `for-the-throat` - speed/deadline pass for minimum acceptable output with future-ready foundations.
- `every-which-way` - alternatives pass for local/remote, open/paid, append/replace decisions.
- `with-flair` - production-value pass for teaching, retention, and ecosystem wisdom.

They also include the primary Hapa protocol cards for parity, sovereign memory, sharpening, Love/Truth/Conviction, inter-node flow, Hermes delegation, avatar lineage, and Second Brain enrichment.

## Universal Card Plane Boundary

The Protocol Card library is a publishing/authoring surface, not a competing subscriber database. When a Protocol Card is emitted into the fleet, its owning node keeps native authoring custody and publishes immutable monotonic events through a durable outbox. Overwind Postgres becomes subscriber truth after acknowledgement; Redis serves hot heads/streams and Elasticsearch serves search/sort/facets. See `docs/UNIVERSAL_HAPA_CARD_PLANE.md` and `hapa-overwind-node/docs/UNIVERSAL_HAPA_CARD_PLANE_V1_RELEASE.md`.
