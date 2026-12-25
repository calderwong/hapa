<!-- HAPA-CONNECTIVITY-DOC:BEGIN -->
# Hapa Connectivity

Generated: 2026-06-03T23:17:21.540Z

This file is a publication-safe cross-link for humans and AIs. It describes how this repo fits into the Hapa system without embedding private local paths, secrets, heavy assets, DB payloads, or generated media.

## Identity

- Node id: `hapa`
- Repo name: `hapa`
- Hapa system group: `apps/front-door` (Apps / Front Door)
- Target assembly path: `hapa-system/apps/front-door/hapa`
- Link mode: `vault_route_then_clean_import_or_private_reference`

## Role

This repo is the Hapa front door: it orients humans and AIs to the ecosystem and should point outward to nodes, wiki, quest boards, and vault-backed content.

## Reads From

- Hapa ecosystem docs and node manifests.
- Wiki pages or operations docs when this node needs canonical human context.
- Second Brain relation exports or memory summaries when this node needs durable recall.
- Private assets and generated media through `$HAPA_VAULT_ROOT`, not checked-in binaries.

## Writes To

- Source-safe docs, schemas, manifests, or small fixtures that can pass publication preflight.
- User-facing build artifacts only when they are intentionally release assets; generated caches stay ignored.

## Related Hapa Nodes

| Node | Relationship |
| --- | --- |
| `Hapa_Worldbuilding_Wiki` | Canonical wiki and operations knowledge. |
| `hapa_second_brain` | Durable memory, SQLite relation exports, and recall surface. |
| `hapa-overwatch-kanban` | Append-only project board and event protocol. |
| `hapa-quest-keeper` | Consolidated Quest board overview and board coverage audit. |

## Shared Control Surfaces

- `hapa`: front door, operator map, and ecosystem entry point.
- `Hapa_Worldbuilding_Wiki`: canonical human-readable lore, operations, and node documentation.
- `hapa_second_brain`: durable memory, relation exports, and local-first recall surface.
- `hapa-overwatch-kanban`: append-only board/event protocol for node work.
- `hapa-quest-keeper`: consolidated board overview and app coverage audit.
- `$HAPA_VAULT_ROOT`: private companion root for heavy assets, runtime DBs, generated media, and relation exports.

## What goes to GitHub

Code and documentation always sync, at once and without a question. Runtime databases, WAL/SHM files, tokens, generated media,
model weights, logs, app bundles and vault exports are data: they stay out of Git unless `.hapa/sync.json` says otherwise, and are
represented by pointers or rebuild instructions. The rule: [Code, documentation and data](CODE_DOCS_AND_DATA.md).

## Safe Next Commands

- `git status --short`
- `git push` after every commit

## Verification

Run the fastest local checks that exist for this repo before a commit:

```bash
git status --short
npm run check
```

<!-- HAPA-CONNECTIVITY-DOC:END -->
