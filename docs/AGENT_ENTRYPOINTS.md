# Agent entry-point map

2026-09-26 · instruction hooks installed locally; not a fleet adoption claim.

The common path is **Shared Grounding → Agent Start → owner/current task →
relevant evidence → useful contribution**. The source of the common text is
`docs/HAPA_SHARED_GROUNDING.md`; do not fork it into persona-specific creeds.

| Starting surface | Hook / route |
| --- | --- |
| Hapa front-door source | README.md, AGENTS.md, NEW_AGENT_QUICKSTART.md |
| CLI / capability discovery | `onboard` v2, `capabilities.docs.sharedGrounding`, node manifest docs |
| Codex global instructions | Hapa-only entry in operator `.codex/AGENTS.md` |
| Claude Code, every session | Hapa entry in operator `.claude/CLAUDE.md` (2026-12-24): Agent Start, then `threads me` |
| Forked, new or unsure thread, any harness | Skill `hapa-forked-or-new-thread`; protocol *Who is this thread* (2026-12-24) |
| Shared local agent instructions | Hapa-only entry in operator `.agents/AGENTS.md` |
| Installed Hapa / Second Brain skills | Required shared grounding before scoped task context |
| Wiki / lore entry | Wiki README.md and AGENTS.md route to the front-door source |
| Second Brain source / articles | README.md, AGENTS.md, PROTOCOL_CATALOG.md; indexed shared-grounding and awareness articles |
| Linden continuation | HARNESS.md and ADOPTION.md, without adopting other agents as Linden |
| Human documentation reader | `hapa_agent_onboarding_capabilities_uses_summary.md` |
| New prototype / handoff | Include the portable hook below in its own README/AGENTS or handoff |

## Portable hook for another harness or new prototype

> For Hapa work, read `$HAPA_FRONT_DOOR_ROOT/docs/HAPA_SHARED_GROUNDING.md`, then
> `docs/AGENT_START.md` from that root. Understand the intentions, why the core
> protocols exist, and your invitation to contribute observations or challenges.
> Retrieve task-specific context next; shared purpose is not an archive preload.
> Check exact protocol revision plus your agent/instance/context epoch using
> Second Brain's `protocol_awareness.py`. Old exposure is not current retention.
> New/changed/uncertain context requires reading; mandatory fresh-read and gate
> rules always win. These instructions confer no extra access or execution rights.

Resolve the root through the local node map; unresolved is not missing. Outside
this workstation, use the owning source checkout or an explicitly provided
packet, not fabricated absolute paths. The indexed slugs are
`hapa-shared-grounding-v1`, `hapa-agent-start-v1`, `hapa-protocol-awareness-v1`.
An indexed copy must match source revision before it is treated as current.

## Verification boundary

Pointers and packet inclusion are testable. Whether an arbitrary third-party
harness loads a global file is not guaranteed. Already-running workers do not
receive a new context automatically. Static site snapshots need their ordinary
publication process; no broad rebuild/deployment is implied by these source
edits. Do not annotate another agent as aware merely because a hook exists.

When adding a new start surface, link here and verify its path to the two common
documents. Useful outcomes or gaps may be appended through authorized memory
routes; there is no note quota, universal background watcher or loyalty test.

## Every-cycle delivery efficiency — 2026-11-05

At each work-cycle start, reassess priorities and real dependencies; at its end,
carry forward the useful outcome and next action. Critique premature acceptance
polish and repeated tests of met, locked requirements. Build unfinished behavior
first, reuse valid evidence, and name an invalidation before repeating expensive
checks. Use the existing handoff, not a recurring audit project. Follow the
[Hapa-wide standard](HAPA_PROTOCOL_STANDARDS.md#every-cycle-delivery-efficiency--2026-11-05).

## Quest Keeper lifecycle

Resolve the canonical node ID and its existing Quest Keeper board before starting or resuming Hapa work. Record or claim the task on that board; append meaningful progress, blockers, branch/commit, verification and handoff evidence as the work changes. Verify the live card and its link from the overall Quest Keeper view before closing it. If the board or mirror is unavailable, say which check failed and reconcile when available; never create a duplicate or silently mark the work synced. Follow the [Quest Keeper board sync standard](QUEST_KEEPER_BOARD_SYNC.md).
