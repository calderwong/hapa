# Hapa Start

Install by linking the absolute skills/hapa-start directory from this checkout into the local Codex skills directory. Keep the checkout available. From this front door use the following commands with private files outside Git.

```sh
umask 077
node bin/hapa-node-space.js start "$task" > "$review"
# Read the listed source revisions and check current authority before reporting acknowledgment.
node bin/hapa-node-space.js start "$task" --acknowledge "$review" > "$receipt"
node bin/hapa-node-space.js context --continue "$task" "$receipt"
```

The task is a JSON object. Use these fields.

| Fields | Source |
| --- | --- |
| agent, instance, context | Opaque identifiers under the [awareness protocol](#awareness). Rotate context after compaction or uncertain retention. |
| intent, role, authority, evidence | Outcome, responsibility, current grant and limits, actual user journey and required evidence |
| purpose, application, uncertainty | Short self-reported reflection on the protocol and task |
| node, repo, repoId, visibility, branch, checkout | Declared manifest ID, owner/repo, numeric GitHub ID, visibility, named branch and absolute owner checkout. Optional remote and base default to origin and main. |
| registry, board, boardSource | Absolute path to the private reconciliation crosswalk from a successful current collection, assigned card ID and absolute fresh board export with id, revision and status. Verify the assignment in the board itself. |
| grounding, ownerDocs | Absolute maintained front-door source root and a nonempty array of task-specific paths relative to the owner checkout. Include relevant storage, process and deployment gates. |

The [Git lane checker](GIT_REMOTE_FIRST.md) reads the actual remote. GitHub CLI confirms identity, visibility and default branch. The managed continuation rechecks the lane, selected sources and context and expires a receipt after 30 minutes as a local freshness check. Recheck live task authority on pickup. A local file cannot attest an unobserved board change. Plain context is discovery only. The managed check does not gate third-party clients, change privileges, certify understanding or write to the awareness ledger.

## Awareness

Use the maintained front door’s docs/PROTOCOL_AWARENESS.md and Second Brain protocol_awareness.py for exact body revisions and owner receipts. Portable checkouts can lack the local shared grounding sources. The managed check reports the missing file until the maintained sources are supplied. Keep runtime receipts local.

## Authority and version

Use the [protocol summary](HAPA_PROTOCOL_STANDARDS.md), [flow registry](PROCESS_FLOW_EXPLAINER_REGISTRY.md), [node adoption record](../hapa-standard.json), [Base Node 0.1.0-draft.1](https://github.com/calderwong/hapa-second-brain-node/blob/main/docs/standards/base-hapa-node/0.1.0-draft.1/STANDARD.md) and [release registry](https://github.com/calderwong/hapa-second-brain-node/tree/main/docs/standards/base-hapa-node). Second Brain owns that draft and the local node_registration_revisions ledger. The [public directory](https://github.com/calderwong/hapa-awesome/blob/main/data/nodes.json) covers its public subset. Local starter edits cannot revise a pinned specification. Verify the actual owner’s adopted version separately.

## Quest Keeper lifecycle

Resolve the canonical node ID and its existing Quest Keeper board before starting or resuming Hapa work. Record or claim the task on that board; append meaningful progress, blockers, branch/commit, verification and handoff evidence as the work changes. Verify the live card and its link from the overall Quest Keeper view before closing it. If the board or mirror is unavailable, say which check failed and reconcile when available; never create a duplicate or silently mark the work synced. Follow the [Quest Keeper board sync standard](QUEST_KEEPER_BOARD_SYNC.md).

## Match human and agent data state

Read [Hapa data-state parity](DATA_STATE_PARITY.md) for tasks that display or publish evidence, metrics or state across surfaces. Record exact readings and stale/offline/archive behavior, and distinguish a remote commit from deployed, rendered and agent-readable results.

For durable records and references, follow [Record Identity: Assign Once and Lock](RECORD_IDENTITY.md). Preserve issued IDs through imports, corrections, rebuilds, and restores.
