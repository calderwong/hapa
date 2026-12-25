# Hapa Desktop Bundle Identity Registry

This registry prevents desktop launchers, app bundles, historical backups, and canonical implementation roots from being counted as separate Hapa apps. An app bundle proves a UI artifact exists; it does **not** prove a network API or product CLI.

| Observed label | Canonical identity / disposition | Evidence | Wave 1 parity truth |
| --- | --- | --- | --- |
| Hapa Asset Viewer | `hapa-asset-viewer` — standalone launcher artifact; source root needs re-homing | `Hapa Asset Viewer.app` bundle; executable embeds its Codex project root | UI bundle observed; API/CLI unverified |
| Hapa Brochure Node | `hapa-brochure-node` | bundle launcher JSON points to `$HAPA_BROCHURE_ROOT` | launcher UI observed; canonical root owns future surface claims |
| Hapa Character Sheet | `hapa-character-sheet` — desktop implementation root | bundle executable embeds the 2026-06-01 desktop workspace root | UI bundle observed; API/CLI unverified |
| Hapa Marlin | `hapa-marlin` — packaged local app | `Hapa Marlin.app` bundle; runtime data root is `ruff-cut-export-card-fodder` | UI bundle observed; API/CLI unverified |
| Hapa Music | `hapa-song-registry` alias | `Launch Hapa Music.command` starts `hapa-song-registry` | no independent app; use Song Registry surfaces |
| Hapa YuE2 Music | `hapa-music-node` | `Hapa YuE2 Music.app` invokes the canonical node launcher's finite start/health/open lifecycle | UI/API/CLI are owned by `hapa-music-node`; BF16 and 8-bit are both YuE2-3B profiles |
| Hapa Node Space | `hapa` / Hapa Node Space alias | `Launch Hapa Node Space.app` runs `Desktop/hapa` Electron desktop | no independent app; use canonical Hapa Node Space surfaces |
| Hapa Space UI.app backup 20260623-140119 | archival `hapa-space-ui` bundle | backup bundle beside active `hapa-space-UI.app` | historical UI artifact, not a current independent node |
| Hapa-Ship | `hapa-ship` packaged Electron node | bundled app resources contain the Hapa-Ship Node MVP implementation/readme | UI bundle observed; API/CLI unverified from package scan |
| HapaAudio | `hapa-space` Unity application alias | bundle Info.plist names `hapa-space`, Unity identifier | UI bundle observed; no independent API/CLI claim |
| Launch Hapa Game Node Desktop | `hapa-game-generation-node` alias | launcher script invokes `.../hapa-game-generation-node/scripts/launch_hapa_game_node.sh --desktop` | no independent app; canonical root owns surface claims |
| Notebook LLM Hapa Mod | `notebook-llm-hapa-mod` | source root `$HAPA_NOTEBOOK_LLM_ROOT`; existing Second Brain records | API source observed; CLI/UI remain unverified |

## Operator rule

Search and registration must resolve the observed label to the canonical identity above. Do not create a new board, API route, or CLI contract for a launcher/backup unless the corresponding canonical implementation root supplies it.
