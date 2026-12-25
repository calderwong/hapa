# Quest Keeper board sync

Quest Keeper is the operational view of the Overwatch append-only board ledger. GitHub is a read-only projection for discovery and continuity, not a second place to edit cards.

## Start, work, hand off

- Resolve the canonical node ID, owner repository and stable board ID from the current registry. Reuse an existing board, including an alias or a board linked to multiple capabilities where that ownership is explicit. Do not count avatars, roles, forks or worktrees as separate nodes. If a verified node has no board, register one in the ledger with stable source linkage and verify it in the overall Quest Keeper view.
- At start or resume, claim or update the existing task. While working, append changes to status, blockers and next action at meaningful checkpoints. At handoff add the exact source commit or artifact, what was tested, and what remains. Close only after checking the live evidence. No duplicate card or event because a task was retried.
- If the ledger is unavailable, keep a bounded pending update associated with the original IDs and reconcile on return. If the mirror is unavailable, keep the ledger authoritative and show the last verified revision and reason. Absence in a partial source is not deletion.

## GitHub access and verification

- One owner-private GitHub index with Markdown and machine-readable board links gives authorized reviewers access without the Nexus. Public repos may link to an approved public summary; do not commit private board bodies, personal material, credentials or local runtime configuration to public history. A private board remains a private board even when its node source is public.
- Use the existing private publisher, not a second writer, with a stable ID per board, source revision or digest, card counts, projection digest, last successful publish and latest read-back. Allowlist paths, fields and access. Keep non-board files untouched. Repeated unchanged exports should not create commits.
- Verify the chain when claiming sync: same live board/card revision, complete source window, exact remote commit and projection digest, working index link, and correct audience. Test one allowed real or disposable edit through publication, read-back and an unchanged rerun. Track missing, unlinked, stale, split, excluded and unknown separately. Never let a failed lane block unrelated boards.

## Read-only board discovery at boot

Startup may read the canonical node-to-board binding and current trusted Quest Keeper audit/project views. Cloud agents can read the pinned owner-private GitHub projection if authorized. Do **not** run `npm run audit:boards` or `npm run refresh:boards` during discovery: despite its name, the legacy audit seeds or repairs boards, and refresh also enriches them. Mutating repair is an explicit, scoped action for verified missing or partial boards. A normal startup using an alias must find the existing board without creating a board or appending events before an explicit claim.

The latest GitHub commit records the last change, not the last successful scan. Use the existing publisher's successful check receipt for freshness; unchanged polls must not write heartbeat commits.

## Startup check

Given an authorized and verified coverage JSON export, run
`node bin/hapa-quest-board.mjs <verified-coverage.json> <stable-node-id>` to resolve the
existing board. Use the stable ID even when the node display name or board slug differs.
On the owner host, add `--live` to check the overall project list using GET only.
Without `--live`, this proves only that the pinned projection names a board. An
unlinked, stale, missing, or ambiguous result is a follow-up, not permission to create a board.
