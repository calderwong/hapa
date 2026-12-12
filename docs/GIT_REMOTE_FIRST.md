# Git and Remote First

Applies to new and resumed Hapa coding lanes. Direction: Calder, 2026-12-12.

## Git and verified remote before implementation

Required for every new or resumed Hapa implementation lane. Start with an initialized Git checkout and a verified source-safe remote mirror. For an existing node, resolve its canonical identity and reuse its owner repo; get an isolated branch/worktree, not a new node or repo. For a new standalone node, initialize Git and verify its owner-authorized private remote and first safe commit; monorepo capability work uses the existing repo. Record node ID, repo ID/URL and visibility, base SHA, work branch and working path in the visible board/handoff. A local Git init, a configured but unverified origin, or a cloud-only clone does not count as backed up. If a real blocker prevents the remote, surface the exact constraint and keep unrelated lanes moving; never silently build another untracked checkout. Do not put credentials, personal assets, machine-local configuration or uncensored runtime/history into a mirror. This is not public-release authority.

Push scoped source checkpoints to the same task branch during work, at handoff, and before pausing or retiring a checkout. Confirm the remote SHA by reading it back. Use the checkout ledger and cleanup sequence in the Git and Remote First guide; never count a worktree as a new node.

## One node, one canonical line of development

Parallel work is a branch in that same canonical repository, not another main, repo, detached demo, or Git-less checkout. Publishing is independent: private data stays outside tracked source; cloning from a public remote does not authorize publishing unreviewed material. If a permitted source checkpoint cannot safely be sent, show the exact local state and review needed on the same board, plus a direct owner update for new or material divergence. Keep unrelated lanes moving. An agent may not silently route around an unverified remote, a rejected push, or an advanced base. Preserve Git history; never force-push or remove a checkout to make the alert disappear.

For Astra and Sol, start, resume after compaction or host changes, handoff, and completion all use the same receipt: node ID, canonical owner/repo and visibility, board link, branch, base SHA, head SHA, and remote readback. Read these from the registry and board, not the directory name. Run `bin/hapa-git-lane-check --repo OWNER/REPO --board CARD_ID --branch BRANCH --cwd CHECKOUT` against that receipt. A new lane opens a permitted branch at the known base before edits. A fresh `verified` is required to say checkpointed or done. During a normal edit, ahead or dirty is expected, but at handoff, pause, or blockage it must be written visibly with next action, not labeled synced. `lane_base_advanced` calls for integration or owner-visible coordination, not recreation. This checks Git topology, not privacy, tests, or publish permission. No model-wide software switch is presumed; wire this into the launcher or check it explicitly. Never emit raw repository contents, personal paths, or credentials in public status.

## Fresh checkout checklist

1. Match by manifest ID, repo identity and accepted owner; a matching folder name is not enough. If several checkouts claim one node, choose the maintained remote as the base and link alternatives rather than creating a replacement repository.
2. Before implementation: verify Git root, canonical remote identity and private/public state, checked-out base, authorized branch, and remote presence/readback of a safe starting source checkpoint. New nodes start with minimal safe skeleton and private mirror; proposals and imported archive evidence are not new nodes. Report a missing or inaccessible remote visibly rather than treating local work as synced.
3. Name one branch/worktree per lane and give it an owner, goal, and reuse plan. Resume the existing lane when directed. Do not put runtime state in Git. Publish checkpoints only to their authorized destination and record exact remote tips so another agent can pick up without this machine.
4. Definition of handoff: a new agent can fetch the remote SHA and reconstruct the source setup from the README and safe fixtures; private dependencies are named as such, without shipping private payloads or machine configuration.

## Cleanup: reconcile before removing

1. Group checkout paths by stable node ID, then Git common directory, actual remote repo ID, branch and SHA. Separate pointer worktrees, independent clones/forks, historical exports and app instances. Keep unmatched and intentionally distinct identities visible.
2. For each group record owner, active sessions, worktree/branch protection, local-only commits, tracked/untracked edits, ignored/generated deliverables, runtime references and full source-safe remote readback. A clean status ignores some files; same SHA is not enough to retire a checkout. An alternate commit may be already reachable from another remote branch; prove it rather than assuming.
3. Integrate or preserve unique intentional work on a named recovery branch. Verify that branch remotely. Save permitted non-source deliverables in their owner-private archive, not Git, with hashes and a pointer. Keep historical traces/permissions and checkpoint state.
4. Only after a group is confirmed inactive and fully recoverable, list removal candidates for CJ with exact checkout path, retained branch/SHA, artifacts retained and expected disk savings. Remove only within confirmed destructive scope, preferably Git-native worktree removal or a reversible archive first. Never bulk delete, reset, force-push, prune, or rewrite histories to make the inventory smaller.
5. Maintain separate denominators for verified nodes, repos, checkouts, runtime instances, board configs and event dirs. Assign a visible next action to every unmatched node. Recheck when a worktree is linked or retired.
