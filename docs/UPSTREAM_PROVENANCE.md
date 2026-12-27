# Upstream Provenance and Hapa Ownership

Status: active attribution register
Last audited: 2026-07-17
Owner: Hapa front door; each node remains responsible for its repo-local notices

This register separates Hapa-owned work from software that Hapa forks, adapts, wraps, or calls. It covers direct strategic dependencies and published Hapa forks; it is not a replacement for package lockfiles, license files, `NOTICE` files, or a full software bill of materials.

Which license something gets, and how credit travels on from there: [Licenses and credit](LICENSING.md). What is written here about one repository
belongs on its Credit Card (`.hapa/credit.json`, under `contains`) as well.

## Relationship labels

| Label | Meaning |
| --- | --- |
| **Owned** | Hapa authors own the named Hapa-specific implementation or documentation. This label never absorbs third-party dependencies used by that work. |
| **Adapted** | Hapa maintains a fork or derivative checkout. The original repository, authors, license, and inherited claims remain upstream. |
| **Integrated** | Hapa supplies wrappers, adapters, protocol surfaces, launchers, or ecosystem connectivity around an external project. Hapa does not claim the external engine or its benchmarks. |
| **Upstream** | The capability, release, benchmark, model, format, or algorithm comes from the linked external project. Attribute it there unless a separate Hapa-authored result is explicitly evidenced. |

## Direct provenance register

| Capability | Relationship | Hapa-owned scope | Original / upstream source | Claim boundary |
| --- | --- | --- | --- | --- |
| MTPLX | **Adapted + Integrated** | Hapa connectivity docs, launcher, related-node links, and ecosystem support in the [Hapa publication fork](https://github.com/calderwong/mtplx) | [MTPLX by Youssof Altoukhi](https://github.com/youssofal/mtplx) | The native-MTP runtime, v0.3.7 release evidence, and reported **~2.24x** Apple Silicon result are upstream MTPLX work. Say “Hapa integrates with and contributes ecosystem support around MTPLX.” Do not say Hapa developed the runtime or benchmark. |
| Open Notebook | **Adapted** | Hapa-cut node context, connectivity, docs surface, and local integration in the [Hapa publication fork](https://github.com/calderwong/open-notebook) | [Open Notebook by lfnovo and contributors](https://github.com/lfnovo/open-notebook) | Product features inherited from Open Notebook remain upstream. Identify Hapa-only additions separately. |
| Hermes Desktop | **Adapted + Integrated** | Hapa publication docs, local launch/integration context, and ecosystem routing in the [Hapa publication fork](https://github.com/calderwong/hermes) | [Hermes Desktop by Fathah and contributors](https://github.com/fathah/hermes-desktop) | Hermes Desktop and Hermes Agent capabilities remain upstream; Hapa owns only the labeled integration overlay. |
| SpriteSage | **Integrated** | `hapa-sprite` health, capabilities, CLI, dashboard, board, registry, and Hapa protocol wrapper | [SpriteSage by Keystone Intelligence](https://github.com/keystoneintelligence/spritesage) | Sprite generation application and GPLv3 code are upstream. Hapa owns the wrapper and must preserve the GPL boundary. |
| memvid MV2 | **Integrated** | Hapa capsule schema, source inventory, restore plans, Avatar packaging, node UI/API/CLI, and bridge code | [memvid](https://github.com/memvid/memvid) | The MV2 format and `memvid-core` are upstream. Hapa owns its capsule conventions and integration, not the base format. |
| Mesh2Motion | **Adapted design** | Source-safe Hapa asset/rig/animation records, manifests, UI/API/CLI, and protocol spine | [Mesh2Motion](https://github.com/Mesh2Motion/mesh2motion-app) | The current MVP does not vendor the application and does not claim feature parity. Upstream MIT code and CC0 art retain their attribution. |
| Aholo Viewer | **Integrated design** | Source-safe splat inspection, registry, preview, runtime package, UI/API/CLI, and Hapa embedding contract | [Aholo Viewer by Manycore Tech](https://github.com/manycoretech/aholo-viewer) | Hapa does not vendor or redistribute the upstream proprietary transform tooling and does not claim the upstream renderer as Hapa-authored. |
| Apple LiTo | **Integrated** | Queue, auth, Cards, telemetry, UI/API/CLI, and adapter seam in `hapa-lito` | [Apple ml-lito](https://github.com/apple/ml-lito) | LiTo research, model, demo code, and model/license constraints are upstream Apple work. Hapa owns the surrounding node contract. |
| Trellis Mac | **Integrated** | Hapa queue, auth, persistence, Cards, telemetry, UI/API/CLI, and engine adapter in `hapa-trellis` | [trellis-mac by Shivam Kumar](https://github.com/shivampkumar/trellis-mac), itself a Mac port around [Microsoft TRELLIS.2](https://github.com/microsoft/TRELLIS.2) | 3D generation quality, algorithms, and engine benchmarks belong to the relevant upstream project unless Hapa publishes a separately labeled replication. |
| OpenGame | **Integrated** | Hapa service, auth, task store, UI/API/CLI, artifact packaging, and bridge injection | [OpenGame by leigest519 and contributors](https://github.com/leigest519/OpenGame) | Game-generation engine behavior is upstream. Hapa owns the adapter and generated-bundle connectivity layer. |
| image-blaster | **Integrated** | Optional adapter, Hapa task tracking, packaging, and protocol bridge | [image-blaster by Neilson K-S](https://github.com/neilsonnn/image-blaster) | Image-to-scene engine behavior is upstream. Hapa must not present its generation pipeline as Hapa-invented. |
| ltx-2-mlx | **Integrated** | Hapa video-node service, auth, queue, asset resolution, UI/API/CLI, and adapter | [ltx-2-mlx by Damien Grauet and contributors](https://github.com/dgrauet/ltx-2-mlx) | MLX video runtime, model support, and performance claims are upstream. Hapa owns the node wrapper and integration. |
| Hapa Drama optional engines | **Integrated** | Hapa routing, voice profiles, command envelope, persistence, fallback engines, UI/API/CLI, and Cymatica bundles | [DramaBox](https://github.com/resemble-ai/DramaBox), [Chatterbox](https://github.com/resemble-ai/chatterbox), [MLX-Audio](https://github.com/Blaizzy/mlx-audio), and [Piper](https://github.com/rhasspy/piper) | Voice models and engine capabilities remain with their upstream projects. A backend being present locally is not proof that Hapa created or verified it. |
| ComfyUI local integration | **Integrated** | Hapa-local workflows, docs, prompts, node wrappers, and integration glue | [ComfyUI](https://github.com/comfyanonymous/ComfyUI) | ComfyUI remains GPL-licensed upstream software. Hapa-local additions do not relicense or absorb it. |
| Lance dataset layer | **Integrated** | Hapa ingestion, projection ownership rules, Card-plane adapter, auth, telemetry, UI/API/CLI, and deterministic local embeddings | [Lance](https://github.com/lancedb/lance) | The Lance format and `pylance` library are upstream. Hapa owns its projection/index node and data contracts, not the storage format. |
| LLaDA 2.0 / MLX models | **Integrated + locally implemented adapter** | Hapa service, auth, UI/API/CLI, lifecycle, local sampler/model-loading code, and ecosystem routing | [LLaDA 2.0](https://github.com/inclusionAI/LLaDA2.0), [base model](https://huggingface.co/inclusionAI/LLaDA2.0-mini), [MLX conversion](https://huggingface.co/mlx-community/LLaDA2.0-mini-4bit), [MLX](https://github.com/ml-explore/mlx), and [MLX LM](https://github.com/ml-explore/mlx-lm) | Hapa does not own the research, architecture, base weights, converted weights, or MLX frameworks. Separate Hapa adapter/runtime code from those upstream assets and claims. |
| Hapa Red Team / Strix design influence | **Adapted design** | Original Hapa policy, evidence, Cards, Avatar memory, XP, reward-proposal, UI/API/CLI, and deterministic adapters | [Strix](https://github.com/usestrix/strix) | Hapa reviewed Strix ideas at a pinned commit but does not vendor Strix. Strix retains its source, Apache-2.0 license, and project claims. |

## Required README block for forks and wrappers

Any Hapa repo that forks, vendors, adapts, or wraps an external project must put a provenance block before its feature claims:

```markdown
## Ownership and upstream attribution

| Role | Source | What it owns |
| --- | --- | --- |
| Hapa | [this Hapa repo](...) | Wrapper, adapters, protocol/UI/API/CLI, and Hapa-specific docs. |
| Upstream | [original repo](...) | Original engine, algorithms, releases, benchmarks, and inherited product features. |

Hapa relationship: **Integrated**. This repository does not claim upstream runtime or benchmark authorship.
```

For a fork, list both the Hapa fork and the original repository. Preserve upstream `LICENSE`, `NOTICE`, `CITATION.cff`, authorship, and release history.

## Benchmark and performance claims

1. Put the upstream project and author in the same paragraph as an upstream benchmark.
2. Link the original evidence, not only a Hapa summary or copied README.
3. Never change “upstream reports” into “we achieved” unless Hapa ran and preserved a separate reproducible benchmark.
4. Label a Hapa run as **Hapa replication**, including hardware, commit, command/configuration, date, raw evidence path, and whether the result reproduced or diverged from upstream.
5. Do not combine Hapa integration work with upstream runtime work into a single “developed by Hapa” claim.

## MTPLX wording rule

Approved:

> Hapa integrates with and contributes ecosystem support around MTPLX, an upstream native-MTP speculative-decoding runtime by Youssof Altoukhi.

Not approved:

> Hapa developed a 2.24x speculative-decoding runtime.

The benchmark may be described only as an upstream MTPLX result unless Hapa publishes a separately labeled replication with its own evidence.

## Audit method

This register was built from local Git remotes, commit authorship, repo `README`/`NOTICE`/`CITATION` files, nested `upstream/` and `vendor/` checkouts, and direct reachability checks for the linked original repositories. If those sources disagree, preserve the ambiguity and open an attribution review instead of guessing ownership.
