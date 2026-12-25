# Repository-linked board state

Protocol: `hapa.repository-board-policy/v1` · user-adopted 2026-12-02.
Canonical: `$HAPA_WIKI_ROOT/Operations/Hapa Repository Board State.md`.
Implementation owner: Hapa Overwatch Kanban, `docs/REPOSITORY_BOARDS.md`.

Every Hapa app/node Git repository must identify its canonical board in
`.hapa/board.json` and link a repository-accessible view from README and AGENTS.
A localhost link alone is insufficient. Carry stable project/task identity,
tracks, prerequisites, decisions, proposed development order, attribution and
source-watermark provenance. Kanban state and proposed strategy order stay
separate. A cloned repository must retain a usable discovery/portability route.

Expose source time, publication time and pending/paused/failed state honestly.
Updates publish through the existing authorized owner into a separate board
projection branch; never stage unrelated source or export private raw histories.
Access inherits repository visibility. A board kept in the source is documentation
and [syncs with it](CODE_DOCS_AND_DATA.md) without a question. No public hosting,
credential grant or automatic task execution is implied.

Harness is the first implemented pilot. The reusable owner provides saved and
compared linear strategies, source-safe JSON/Markdown/portable HTML, bounded
near-live GitHub publication, immutable Git history and pause/recovery controls.
Other nodes require explicit binding and qualification; this policy is not a
claim that their boards already synchronize. Full operating limits, schema,
UI/API/CLI routes and recovery are in the owner document.
