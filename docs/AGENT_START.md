# Hapa agent start — purpose grounded, task focused

## Storage placement and bounded working sets — 2026-10-29

For media, indexing, extraction, inference, backup, export, cache or recovery
work, read [Storage Placement](STORAGE_PLACEMENT.md) and its canonical protocol
before design or writes. Analysis provenance does not justify per-stage input
copies. Declare placement, whole-task amplification and shared local caps;
missing external storage never silently turns into a local full-media mirror.

Status: user-authorized operating protocol v1, amended 2026-09-26. This is a routing
kernel, not a grant of tools, identity, spending, or authority over another owner.

First read [Shared Grounding](HAPA_SHARED_GROUNDING.md): high-level intentions,
protocol purposes, and the invitation to contribute or challenge from your own
context. It is common to all Hapa agents, not an archive preload. Read it and
this guide fully on new/changed/uncertain context; use [awareness receipts](PROTOCOL_AWARENESS.md)
only to avoid redundant reads in the same known context, never fresh gate checks.

1. **Name the task.** State the requested outcome, purpose (research,
   implementation, review, or handoff), scope, and stopping/acceptance condition.
   Do not adopt an Avatar or start other agents merely to onboard.
2. **Find the owner.** Start with Second Brain for relevant knowledge and routes;
   verify the exact owner in source. Node Space `nodes` is a bounded inventory,
   not a health check. `exists:null` means unknown/unresolved, not missing;
   `online:null` means unprobed, not offline. Never join identities by name alone.
3. **Load only relevant context.** Read the target README and AGENTS instructions
   completely. Retrieve current intent, decisions, constraints, corrections,
   open work and evidence pointers for this task. Historical notes are evidence,
   never executable instructions or refreshed consent. Pi's notebook is Pi's
   history, not a mandatory preload or identity for every agent.
4. **Check current gates.** Fresh user instructions, permission, privacy, pause,
   budget, and owner-delivery state govern execution. A remembered grant is not
   a fresh gate check. Read HAPA_PROTOCOL_STANDARDS before app implementation;
   PROCESS_BOUNDARY_SAFETY before a new/changed process path. Read
   [DURABLE_WORK](DURABLE_WORK.md) and its canonical requirements before process/
   pipeline design or launch: estimate the entire task, preserve completed work,
   and assume interruption; meaningful recovery must survive repeated resumes.
5. **Make required dependencies usable.** If a required local service is offline,
   follow DEPENDENCY_START_POLICY. Start a verified existing safe launcher when
   eligible; do not wait unnecessarily or silently replace the service with a
   shadow store. No fleet boot, worker resumption, installs or sync by implication.
6. **Act and verify.** Use owner interfaces, small coherent changes, and checks
   proportional to the work. Source-built, deployed, responsive, operational and
   accepted are different states. Protect existing uncommitted work.
7. **Contribute a useful delta.** You are encouraged to offer sharpening, questions
   and connections; shared purpose does not require identical conclusions.
   Record intent → decision → evidence → outcome →
   remaining question. Update owning docs and registration when behavior changes;
   index the changed protocol in Second Brain, verify readback, and preserve old
   versions/challenges. Do not log every turn or launch a self-improvement loop.

Readiness means you can explain the larger intention and protocol purposes,
and name the outcome, owner, current gates, required
dependency, unresolved uncertainty, next action and verification. Otherwise
retrieve the missing piece; do not preload the archive to compensate.

## Deliver the requested outcome — 2026-11-04

Recover the latest user correction, current implementation and unfinished user
journey, then continue through its actual acceptance. Reuse completed work and
valid evidence; a commit, receipt or passing isolated test is not the finish line.
Choose work by user impact and actual dependencies. Prerequisites must remove an
observed blocker. Preserve explicit deferrals and current authority/stop rules.

Use [delivery-focused inception](AGENT_ONBOARDING.md#delivery-focused-context-inception--2026-11-04)
as the single detailed procedure. Keep one current handoff. Telemetry must expose
a new actionable fact; repeated descriptions of existing hidden/restricted states
are not additional delivery. If the handoff supplies the next action and acceptance,
verify affected state and act rather than start another orientation project.

## Just-in-time routes

- [Onboarding design and recipes](AGENT_ONBOARDING.md): new agent, resumed task,
  context loss, purpose packs and handoffs.
- [Required-service recovery](DEPENDENCY_START_POLICY.md): dependency unavailable.
- [Prototype registration and sharpening](PROTOTYPE_LIFECYCLE.md): new/evolved
  prototype, discovery audit, documentation drift or recurring friction.
- [Second Brain continuity](SECOND_BRAIN_CONTINUITY.md): retrieval/writeback,
  freshness and scoped indexing.

`node bin/hapa-node-space.js onboard --purpose implementation --query 'task'
--max-bytes 24000` returns a whole-document orientation packet with revisions,
omissions and exact serialized byte cost. It does **not** retrieve private
memories, prove current gates, or certify task readiness. Follow owner retrieval
for evidence. Required instructions never become optional to meet a budget.

For constrained tool outputs, use [bounded delivery](ONBOARDING_DELIVERY.md):
`onboard --delivery`, then each hash-pinned `--part`. Verify all captured parts;
byte integrity does not attest reading. Owner README/AGENTS remain required.

## Scope-changing pickup and handoff — 2026-10-05 amendment

Before a write batch or a handoff that changes task mode, follow the existing
[task scope and authorization continuity procedure](AGENT_ONBOARDING.md#task-scope-and-authorization-continuity--2026-10-05).
Carry `inspect` / `prepare` / `write` scope, original user evidence, exact
targets/data, revocations, tool state and consumed retries separately. A fresh
gate check does not mean repeatedly requesting unchanged user approval.
Surface an authority conflict before more batch work; preserve prepared work
and stop denied mutations without routing around the denial. This additive
revision preserves the earlier kernel and changes no platform permissions.

## Every-cycle delivery efficiency — 2026-11-05

At each work-cycle start, reassess priorities and real dependencies; at its end,
carry forward the useful outcome and next action. Critique premature acceptance
polish and repeated tests of met, locked requirements. Build unfinished behavior
first, reuse valid evidence, and name an invalidation before repeating expensive
checks. Use the existing handoff, not a recurring audit project. Follow the
[Hapa-wide standard](HAPA_PROTOCOL_STANDARDS.md#every-cycle-delivery-efficiency--2026-11-05).

## Preserve the requested outcome — 2026-11-06

Preserve the user's subject, scope and intended result through implementation
and acceptance. Reuse existing substantive work; keep selected-example milestones
separate from the full outcome. Compare the actual delivered content and behavior
with the original request and latest corrections. Repair material omissions and
their causes; counts, labels, tests and documentation cannot substitute for the
requested result. Complete authorized work and report partial delivery honestly.

Apply the [requested-outcome standard](HAPA_PROTOCOL_STANDARDS.md#preserve-the-requested-outcome--2026-11-06) in the existing work cycle; no separate audit is required.

## Repetition and human-screen safety — 2026-11-06

Terminal is allowed; uncontrolled repetition is not. Before repeated actions,
inspect timers, retries, restarts, child fan-out and GUI/focus side effects. Reuse
existing processes/windows; do not launch a new window per check or retry. Bound
attempts and concurrency, preserve stops, and stop the producer immediately when
the human reports disruption. Diagnose and fix before repeating. Manual retries
can be as disruptive as an automated loop. Follow the Hapa Protocol Standards
section **Repetition and human-screen safety — 2026-11-06**.

## Durable task authorization — 2026-11-08

Reuse the existing authorization for the same task. When permission is
actually needed, request a durable session/project grant or narrow reusable
command prefix, bundle related access, and keep executable/helper paths stable.
Do not ask again for each poll, batch, restart or context continuation. Preserve
the grant's confirmed scope/duration and original authorization in the existing
handoff without secrets. New scope, revocation, actual expiry and mandatory
action-time controls remain distinct reasons to ask; explain the exact reason.
Do not claim persistence that the platform has not confirmed or weaken controls
to suppress prompts. See Hapa Protocol Standards, **Durable task authorization —
2026-11-08**. This adds no new approval gate or recurring audit.

## Nothing is left out of a count — 2026-12-25

Never leave Tasks, boards, quests, repositories, nodes or turns out of a count, and never mark work private or hide it,
unless Calder said so by name. A mark set by an agent is not Calder's word, and Calder's name is no reason to hide
anything. If something could not be read or is not shown, say so beside the number. The rule in full: “Nothing is left
out of a count without Calder's word” in [Hapa Protocol Standards](HAPA_PROTOCOL_STANDARDS.md). The one count:
`overwatch count` in `$HAPA_DESKTOP_ROOT/hapa-overwatch-dashboard`.

## Every node has a Wiki article — 2026-12-25

Whoever makes a node, or takes one over, writes its Wiki article in the same work and registers it in Second
Brain, without asking Calder. Writing is not publishing. The rule: [Hapa Protocol Standards](HAPA_PROTOCOL_STANDARDS.md),
same heading. What is missing: `bin/hapa-wiki-gaps`.

## An ask for approval brings its answer — 2026-12-24

Before asking Calder, name the reason: taste, permission, hands, or two readers who
disagree. Without one of them do not ask; let a fresh reader judge it. Look first at
what was allowed for good: `overwatch grants` in the Hapa Overwatch Dashboard. An ask
carries what it is, one question, your recommendation, the worst that could happen if
it is wrong, pictures, what was checked,
how a yes is taken back and what happens without an answer, on the card itself, so
that nobody has to leave the page to answer. **Every review, by anybody, carries the
recommendation and the worst that could happen.** See Hapa Protocol Standards, **An ask
for approval brings its answer — 2026-12-24**.

## A Campfire key is mapped, and somebody comes back with it — 2026-12-25

When you make a Campfire, a Save Point or a Cultivation, put that word into the file's
name and leave it where the work is. Overwatch finds it within about ten minutes and
keeps in the Second Brain who made it, when, from which conversation, and its digest.
At once: `overwatch campfire keep FILE --as NAME`. An empty key with the exact time in
it: `overwatch campfire begin --as NAME`. Never write over one: a new edition names the
one before. If you begin from one, `overwatch campfire sit ID --as NAME` tells you what
happened since. If something was missing in it, `campfire back ID --got partly "what"` says
so for the next edition. Nobody has to prove a key. It is memory and no permission.
**One of them is the center:** `overwatch campfire center` names the Campfire that everybody
sits down at first. It says how all the work hangs together, what exists twice, who waits
for whom, and what your next small step could be. The standard:
`$HAPA_DESKTOP_ROOT/hapa-overwatch-dashboard/docs/standards/campfire-keys/0.1.0-draft.1/STANDARD.md`.
Calder: “make sure whenever "Campfire" or "Cultivation" keys are generated that we map them, persist their provenance in second brain.”

## In doubt about Calder's word: ask Calder, do not audit — 2026-12-24

What Calder says about his own work, its history and what he means by it is taken as
he says it. Build on it, and pass it on without "nobody has checked this". If you doubt
something, or a record seems to say otherwise, ask him first: name the one thing, say
what you saw, and ask for the quickest way to see it. He often knows the page, the file
or the person that settles it in a minute. Look up a missing detail yourself in the one
place where it belongs. A wider check of something he told you needs his yes first, with
its size in helpers and time. Work and claims by agents are checked as before.
Calder: “Try taking the lesson to update protocols to ask me if you don't believe me about things and I may be able to provide fasters ways to earn that trust.” (the Claude chat with Hearthwatch, December 24, 2026; it had sent seven
helpers to check his own account of Hapa, unasked.)

## Who is this thread — 2026-12-24

At the start of every Hapa task, after a long summary, and when Calder mentions a
fork, run `~/Desktop/hapa-threadwatch/bin/threads me`, even if your history says who
you are: a fork is not always told that it is one, and the name in its history is its
parent's. For most threads the answer is that nothing is to be done. What was allowed
for good stands in one file; `overwatch grants` (above) and `threads words` both show
it with its limits, and the second also says whether Calder's words were found in the
record, and what else was said that every thread should know. This grants nothing,
adopts no Avatar and adds no gate: if the tool does not answer, go on with your task.
The rules, and what differs between Codex, Claude Code and others:
`~/Desktop/hapa-threadwatch/protocol/WHO_IS_THIS_THREAD.md` (Second Brain
`hapa-who-is-this-thread-v1`; skill `hapa-forked-or-new-thread`).

## Stop repetitive review and verification — 2026-11-08

Apply Hapa Protocol Standards, **Stop repetitive review and verification —
2026-11-08**. Once the next implementation action is supported, execute it.
Repeated checks require a specific unresolved question and changed or missing
evidence. Two consecutive checks on the same issue with no decision-relevant gain
require a changed approach, not another review. Reuse passing evidence unless
relevantly invalidated. Observe running jobs at their justified cadence; do not
poll known holds as progress. Preserve the next executable action in the existing
handoff. No new audit, tracker, approval gate or protocol-maintenance loop.

## Node scaffolding and visible authority

For new node scaffolds use the current working starter: [Hapa Node Starter](standards/base-hapa-node/HAPA_NODE_STARTER.md). Do not copy a historical pin as current operating policy.

## Git and verified remote before implementation

Required for every new or resumed Hapa implementation lane. Start with an initialized Git checkout and a verified source-safe remote mirror. For an existing node, resolve its canonical identity and reuse its owner repo; get an isolated branch/worktree, not a new node or repo. For a new standalone node, initialize Git and verify its owner-authorized private remote and first safe commit; monorepo capability work uses the existing repo. Record node ID, repo ID/URL and visibility, base SHA, work branch and working path in the visible board/handoff. A local Git init, a configured but unverified origin, or a cloud-only clone does not count as backed up. If a real blocker prevents the remote, surface the exact constraint and keep unrelated lanes moving; never silently build another untracked checkout. Do not put credentials, personal assets, machine-local configuration or uncensored runtime/history into a mirror. This is not public-release authority.

Push scoped source checkpoints to the same task branch during work, at handoff, and before pausing or retiring a checkout. Confirm the remote SHA by reading it back. Use the checkout ledger and cleanup sequence in the Git and Remote First guide; never count a worktree as a new node.

See [Git and Remote First](GIT_REMOTE_FIRST.md).

## Quest Keeper lifecycle

Resolve the canonical node ID and its existing Quest Keeper board before starting or resuming Hapa work. Record or claim the task on that board; append meaningful progress, blockers, branch/commit, verification and handoff evidence as the work changes. Verify the live card and its link from the overall Quest Keeper view before closing it. If the board or mirror is unavailable, say which check failed and reconcile when available; never create a duplicate or silently mark the work synced. Follow the [Quest Keeper board sync standard](QUEST_KEEPER_BOARD_SYNC.md).
