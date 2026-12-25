# Hapa Aholo Viewer Capability

Status: MVP verified on 2026-06-06.

`hapa-aholo-viewer` is the Hapa splat viewing and embedding node. It gives Hapa users and agents a local-first way to inspect, register, preview, and embed Gaussian splat assets across UI, CLI, API, runtime, and desktop surfaces.

## Node Identity

- Node id: `hapa-aholo-viewer`
- Local path: `$HAPA_AHOLO_VIEWER_ROOT`
- UI: `http://127.0.0.1:8789/`
- API: `http://127.0.0.1:8789/v1`
- CLI: `node bin/hapa-aholo-viewer.mjs`
- Runtime package: `packages/hapa-aholo-runtime`
- Desktop shell: `desktop/main.cjs`
- Overwatch board: `hapa-app-hapa-aholo-viewer`

## What It Does

- Inspects `.splat` and ASCII `.ply` files, including hashes, point counts, sample points, and bounds.
- Recognizes Aholo parity formats: `.spz`, `.ksplat`, `.lcc`, `.sog`, `.esz`, and `lod-meta.json`.
- Registers local splat asset manifests with provenance and optional vault pointers.
- Creates viewer sessions for other Hapa apps.
- Embeds a viewer into other surfaces through `<hapa-aholo-viewer>` or `mountHapaAholoViewer`.
- Provides a desktop-ready Electron shell around the same loopback service.

## Source-Safe Boundary

The reviewed upstream Aholo Viewer commit was `8c41ec16f0ab266b12712adaba4737b85b7a9d74`. The MVP does not vendor or redistribute upstream proprietary transform tooling. It keeps a source-safe wrapper, contract spine, local parser, and canvas preview until a full license-safe renderer integration is approved.

## Agent Use

Inspect a local asset:

```bash
cd "$HAPA_AHOLO_VIEWER_ROOT"
node bin/hapa-aholo-viewer.mjs inspect /path/to/asset.splat --json
```

Register an asset:

```bash
node bin/hapa-aholo-viewer.mjs register /path/to/asset.splat --vault-pointer hapa://vault/item --json
```

Embed from another app:

```html
<script type="module" src="http://127.0.0.1:8789/packages/hapa-aholo-runtime/index.js"></script>
<hapa-aholo-viewer base-url="http://127.0.0.1:8789" asset-id="hapa-splat-..."></hapa-aholo-viewer>
```

## Verification

Latest MVP verification:

- `npm run check`: 8 tests passing plus smoke `ok: true`.
- `node bin/hapa-aholo-viewer.mjs desktop --smoke --json`: `ok: true`.
- Browser UI smoke loaded `hapa-splat-5b78fb6ad126ca57` with `format=splat`, `points=2`, and `status=parsed_mvp`.
- Overwatch board smoke: `hapa-app-hapa-aholo-viewer` projected 9/9 cards done, progress `100`.

## Ecosystem Links

- Wiki node page: `Hapa_Worldbuilding_Wiki/Nodes/Existing/hapa-aholo-viewer.md`
- Operations page: `Hapa_Worldbuilding_Wiki/Operations/Hapa Aholo Viewer Capability.md`
- Flow explainer: `Hapa_Worldbuilding_Wiki/Operations/Flow Explainers/Hapa Aholo Viewer Splat Display.md`
- Generated flow sidecar: `site/generated/protocol-flows/hapa-aholo-viewer-splat-display.json`
- Second Brain refresh target: `hapa-aholo-viewer`, `splat`, `gaussian`, `viewer`, `dependency runtime`
