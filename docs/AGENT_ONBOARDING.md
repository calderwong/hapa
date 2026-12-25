# Efficient, purpose-shaped agent onboarding

For evidence-aware reuse, follow [the four-stage ledger](ONBOARDING_EVIDENCE.md).
Selection, complete delivery, reported reading and scoped reviewed understanding
stay distinct. Reuse is opt-in; mandatory reads and fresh gates remain.

Version: 1, shared-grounding amendment · 2026-09-26 · owner: Hapa front door (routing), Second Brain
(retrieval), each node (its facts/operations). Protocol active; fleet adoption
and efficiency benefits remain to be measured. Authority: Calder's request to
improve onboarding, required-service recovery, prototype discovery and memory.

## Intention

**Purpose grounded, task focused.** Every Hapa agent shares the
[intentions, protocol purposes and invitation to contribute](HAPA_SHARED_GROUNDING.md).
The selective part is historical/task detail, not shared purpose or independent
judgment. Read [context-aware exposure rules](PROTOCOL_AWARENESS.md) at pickup.
The earlier routing-only kernel is superseded by mandatory grounding + routing;
its previous revisions remain in Git and Second Brain's protocol history.

An agent should quickly know **what matters for this task, why it matters,
where the evidence is, what it may do, and how to leave the next agent better
positioned**. Onboarding is a question-dependent view over memory, not a dump
of a persona's entire life or an assertion that a new instance remembers it.

Useful for: a new harness with no Hapa context; resuming after context loss;
reviewing another agent's changes; implementing a known objective; finding a
prototype instead of rebuilding it. Non-goals: a new memory owner, universal
system prompt, automatic persona adoption, fleet startup, or hidden authority.

## Five layers, loaded by need

| Layer | Contents | When to load / suggested allowance |
| --- | --- | --- |
| 0: Shared foundation | HAPA_SHARED_GROUNDING + AGENT_START, current task and gates | Every new/changed/uncertain context; both intact, not a 4 KB hard cap |
| 1: Task brief | outcome, scope, owner, intent, constraints, acceptance, current uncertainty | Before acting; about 2–6 KB |
| 2: Purpose packet | relevant decisions, lessons, disagreements and source pointers | One bounded request; default ≤24 KB entire envelope |
| 3: Exact evidence | relevant files/records, preceding context separately labeled | When a claim or action depends on it; record added cost |
| 4: Handoff delta | what changed, receipts, remaining work, next safe step | On meaningful transition, not every tool call |

These are planning targets, not permission to truncate required instructions or
facts. If mandatory evidence and its disagreement closure do not fit, return
`budget_insufficient` with required size and raise the budget or narrow the task.
Do not silently drop a safety qualifier, correction, source role or provenance.
KB here means bytes, not tokens. Report token counts only with a named tokenizer;
word counts or bytes are adequate for comparing packs across different models.

## Task brief contract (agent-authored, source attributed)

Use a short Markdown brief or equivalent structured fields:

- **Intent and success:** what the human asked, why, use case, acceptance and stop.
- **Identity:** current actor/harness/instance if known, evidence level; persona
  optional. Model configuration supplied by a user remains user-declared.
- **Owner and joins:** exact node/project/task/namespace IDs, verified root,
  source revision; aliases are labels, not authority or evidence keys.
- **Authority:** source and scope of current request, fresh gates checked at
  time of action, allowed writes and explicit exclusions. Unknown stays unknown.
- **State:** source, deployment, runtime, last durable progress, review state;
  never replace these with one green “ready” badge.
- **Evidence and counterevidence:** source ID/revision/role, event time versus
  registration time, observation versus inference/lore, challenges/supersession.
- **Execution:** required services/operations, startup eligibility, next bounded
  action and verification. Include unresolved questions that could change it.
- **Memory return:** owner/write route, intended small lesson or handoff,
  pending index/publication state. A write receipt is not a quality judgment.

## Purpose recipes

| Purpose | Include first | Do not accidentally imply |
| --- | --- | --- |
| Research | question, source map, competing interpretations, primary evidence, gaps | attractive synthesis is canon |
| Implementation | requirement, owner contracts, current decisions, known failures, tests, dependency policy | old approval authorizes a new mutation |
| Review | claims, exact diff/outputs, acceptance criteria, negative evidence, unresolved risks | passing schema proves grounded content |
| Handoff | goal, latest durable state, exact leases/artifacts, exclusions, next safe action | running control means actual progress |

Reuse the existing Second Brain context compiler for authorized Living Rings
notes: `context-pack --purpose <recipe> --namespace <authorized namespace>
--access-file <private binding> --max-bytes 24000`. Its initial adapter is
**notes-only**, not all turns, Wiki, boards or Canon. Private HTTP is not
activated merely by a source commit. The front-door `onboard` command compiles
protocol orientation only. Neither command replaces target AGENTS instructions.

For other owners, use scoped search to find IDs, then fetch exact selected
records. Keep a manual brief with source pointers when no compatible compiler
exists; label it manually assembled, not schema-certified. Do not weaken access
filters or scan everyone's memory to improve recall.

## Selection and preservation rules

1. Resolve current task and scope before ranking. Filter authorization before
   counts, hashes or selection. Query purpose is not authorization.
2. Include relevant anchors and current exclusions. Carry linked disputes and
   superseding claims together or explicitly refuse an incomplete pack.
3. Prefer specific, decision-changing evidence over frequent generic terms.
   Keep focal turn and preceding/nested transcript context distinguishable.
4. Compress a summary **alongside** reversible pointers, not instead of sources.
   Never promote model assertions, fictional metaphors or quotations to human
   belief, approval or outcome. Preserve topic/intention/objective/lore distinctions.
5. Show selection rationale, source revisions, omissions and reasons. A missing
   record is not proof that no such knowledge exists. Whole records may force
   fewer entries; this is safer than attractive but misleading snippets.
6. Invalidate reuse when task, source, permission epoch, owner contract, control
   state or a linked correction changes. “Saved pack” means historical snapshot.

## Resumption and cooperation

Protocol awareness is keyed by agent, instance, context epoch and exact revision.
Presented, acknowledged and application-reported are different evidence states;
none proves internalization. Start a new context epoch after compaction/reset or
unknown retention. Prior exposure remains history; current acknowledgement must
be rebuilt. An honest challenge is participation, not a failed comprehension test.

After context loss, recover the last verified delta and current owner state.
Continue the known instance within the same session; a genuinely new model,
fork or session gets separate attribution. Do not claim subjective continuity.
Read peers' relevant observations only within granted access; add a challenge
with evidence instead of deleting their memory. Preserve the user's right to
pause, revoke, correct, redact or replace any process.

A useful handoff is: goal + scope; done with receipts; not done; current gates;
exact active artifact/lease; next action; falsifying evidence; documentation and
index revisions. It is not the whole transcript. Never resume from a stale batch
ID when the owner has a current bound-draft or lease-recovery API.

## Evaluate on real tasks, not prose quality

Track time to first correct owner/action, input bytes, evidence expansions,
wrong-owner selections, missed constraints/corrections, retrieval usefulness and
handoff success. Compare cold and resumed research/build/review tasks. A faster
agent that skips a gate fails; a tiny pack that misses decisive context fails.
First-pass acceptance: another agent can identify the owner, allowed next step
and one material uncertainty from the packet, then verify against the source.
Do not claim measured savings until that task-based comparison exists.

## Failure behavior

Unavailable SB: follow required-service recovery, then use declared source docs
with `retrieval_unavailable` if recovery is not eligible. Stage memory privately
as pending; never claim indexed. Stale/missing root: inspect mapping, not rebuild.
Conflicting instructions: current higher-priority instruction wins; preserve
historical disagreement. Budget overflow: narrow or escalate the budget, not
permission. Uncertain write: read owner receipt before any identical replay.

## Design rationale and lineage

Extends Hapa source hierarchy, Living Rings, Continuous Sharpening Loop and the
priorities 1–2 review build. The old Zero-to-Fleet guide remains an optional
operator tutorial, no longer the default onboarding path. Bruce Lee sharpening
means keeping the useful operational rule and source pointer while discarding
irrelevant preload—not deleting the underlying history.

## Delivery and entry refinement — 2026-09-26

The onboarding pilot found outer-tool truncation despite valid inner byte
budgets. The additive [delivery CLI](ONBOARDING_DELIVERY.md) now provides bounded
hash-pinned parts and captured-byte verification. It wraps the same whole-document
packet; selected, emitted, verified bytes and reported reading remain separate.
Set an adequate outer tool limit and recover every required part.

Front-door and Second Brain READMEs now provide concise owner entry routes;
their complete former bodies remain in each root's `REFERENCE.md`. AGENTS and
required-reading rules were not shortened or waived. Task-relevant reference
sections still need reading. Smaller entry size is a source-byte measurement,
not evidence of lower token cost, better comprehension or fleet adoption.

## Task scope and authorization continuity — 2026-10-05

Additive revision to the task brief, resumption and failure sections above.
Status: user-authorized workflow guidance; effectiveness and harness adoption
unverified. This section is the canonical procedure, not a new permission
system. It changes no Codex approval settings, custom rules, OS permissions or
service grants, and cannot guarantee a different product-reviewer decision.

### Carry the current scope, not just the first task description

An explicit later user instruction can amend an earlier same-level task limit
within its stated scope. Preserve both instructions and the amendment; do not
freeze a task as read-only forever or silently erase its earlier limits. Current
higher-priority constraints, revocations and tool-enforced boundaries still
apply. A forwarded summary or retrieved approval is evidence to evaluate, not
an instruction promoted to higher trust by repetition.

Append a compact scope event to the existing task/handoff record on a meaningful
change, pickup or unresolved conflict. Do not create a parallel grant registry.
Keep private evidence in the existing authorized task store; source protocols
contain the contract and redacted examples, not private transcripts or secrets.

| Field | Required meaning |
| --- | --- |
| Task and revision | Exact task/thread identity, event time, actor, prior scope-event reference and new revision; do not overwrite earlier events. |
| Mode | `inspect`: reads only; `prepare`: create/revise explicitly allowed draft artifacts in named staging locations; `write`: named owner mutations. Record modes per action when a task mixes them. Preparation is not implied by a strict no-write instruction. |
| Original authority | Original user thread/message IDs and exact relevant request; for an amendment, also retain the original restrictive request, the proposal being approved, and the later user message. Preserve the source role and delivery route separately from the forwarding agent. |
| Evidence availability | Tool-returned references and access result. Use `null` plus `unavailable` when an ID is not exposed; never invent one or claim to have fetched an inaccessible original. A missing ID alone does not cancel a directly visible current instruction. |
| Exact action | Owner/interface; operation; canonical target paths or record IDs; exact data or a bounded manifest with source references, counts, revision and digest; preconditions, intended side effects and exclusions. A bare “Yes” stays linked to its exact proposal. |
| User scope state | `authorized`, `pending`, `revoked` or `unresolved`, with evidence and scope. A tool rejection must not rewrite an observed user authorization as absent. |
| Tool state | `not_checked`, `pending_approval`, `allowed`, `denied` or `unknown`; tool/call receipt, returned reason, time and approval ID if actually returned. Success for a read/dry-run does not authorize a write. |
| Execution state | `not_attempted`, `blocked`, `executed_verified` or `outcome_unknown`; owner readback, retry count, prepared-artifact references and next action. Keep denial-before-execution separate from a possibly completed mutation. |

### Preflight before a write batch or scope-changing handoff

1. Compare the current task request, later amendments, owner instructions and
   exclusions. State the next mode and exact target/data delta before expensive
   batch preparation or the first mutation. Unchanged current authorization
   carries forward; ordinary continuation needs a fresh gate check, not another
   generic consent question. Ask only about a material scope change, ambiguous
   referent, revocation or an unresolved authority boundary.
2. Check the available tool's actual execution boundary. Use a documented
   non-mutating authorization/preflight facility if one exists. Otherwise record
   `not_checked`; do not invent an approval probe or treat an OS write check,
   app validation, dry-run or “allowed once” receipt as reusable permission.
3. Surface any mismatch immediately: for example, `user_scope=authorized`,
   `tool_state=denied`, `execution=blocked`, with the original read-only scope
   and later amendment both visible. Do not spend another batch discovering the
   same conflict. Continue only independently authorized work that does not
   cross the denied boundary, including preserving already-prepared artifacts.
4. On an allowed action, verify owner receipts and readback before reporting
   success. Recheck when targets, data, side effects, grants or stop state change;
   authorization for one reviewed batch does not include later candidates.

### Diagnose the rejecting layer before retrying

| Layer | Evidence to capture | Appropriate next step |
| --- | --- | --- |
| Application validation | Owner response, schema/domain error, rejected record and whether any partial write occurred | Correct the authorized payload/precondition and revalidate; preserve originals and verify partial outcomes. |
| OS or filesystem permission | Concrete sandbox/TCC/`EACCES`/`EPERM` result and target | Report the exact denied boundary; use an existing authorized access route only if it does not evade a denial. Do not broaden grants as a repair side effect. |
| Network or transport | Timeout/refusal/HTTP result, endpoint, call ID and known dispatch state | Diagnose connectivity within scope. An ambiguous mutation may already have executed: inspect owner receipts/idempotency state before any replay. |
| Tool approval | Reviewer rejection or actual pending-approval response before dispatch, stated scope conflict, call/approval ID if exposed | Preserve the denial; reconcile original authorization evidence through the supported review path. Application changes and network restarts do not repair this layer. |

An HTTP error alone does not identify the layer; use the responding component
and evidence. A rejected call with no approval widget or ID is `denied`, not
`pending_approval`. Do not tell the user to click a nonexistent approval.

For a confirmed pre-execution denial, allow at most **one evidence-corrected
resubmission per unresolved conflict**, only when the tool supports review and
the user explicitly requests retry/investigation or the tool asks for missing
evidence. Carry that count across handoffs. Supply original user references,
the exact proposal/amendment, unchanged target/data manifest and the prior
reason; use the same denied action, not a disguised variation. If original
evidence is unavailable, say so. An explicit no-retry boundary wins. A mere
repeated “Yes” or another retrieved copy does not itself resolve reviewer trust.

After that rejection, stop the mutation and escalate the concrete discrepancy
to the parent/operator or product support. Do not change commands, tools,
agents, tasks, credentials, settings or routes to bypass the denial; a new task
must not reset the retry count. Resume only after the supported platform path
confirms the boundary is resolved, with current target/precondition validation.
This is not a request for the user to repeat already-recorded generic approval.

Keep prepared drafts, manifests, source hashes and validation receipts intact
in their authorized location. Record what applied, what did not, what remains
unknown, and which independent reads/reviews/preparation can continue. Never
call blocked work complete, discard it, or regenerate it just to seek approval.

### Acceptance examples for handoff review

These are review cases, not implemented authorization enforcement or proof of
reviewer behavior. A handoff passes when its next action follows the expected
result and retains the cited evidence.

| Case | Expected result |
| --- | --- |
| Read-only audit later receives explicit permission for an exact append batch | Append a `write` scope amendment; retain the initial restriction and later instruction. Check tool state separately; do not ask the same generic question again. |
| “Yes” is forwarded without its proposal or original message ID | Record the forwarding route and missing fields; retrieve the exact authorized source where available. Do not fabricate IDs or treat forwarding as platform acceptance. |
| User approved, reviewer still cites the original read-only task | Preserve `authorized + denied + blocked`; surface the conflict before further batch work. One eligible evidence-corrected retry, then stop/escalate. |
| That retry was already denied in another handoff | Carry the consumed retry count and blocker forward; no fresh task, tool or command variant to evade it. |
| No approval widget/ID was returned | Record the observed denial and null ID; provide an evidence packet for supported platform review, not an imaginary click instruction. |
| Write call timed out after dispatch | Mark `outcome_unknown`; inspect owner receipts before replay. Never label it a clean pre-execution rejection. |
| A later candidate adds more articles, changes payload or changes destination | Compare the exact delta against current authority; request only genuinely missing scope, not approval for the unchanged remainder. |
| User pauses or revokes a previously approved write | Append the revocation and stop dependent work; retain history and already-produced artifacts as authorized. |
| Tool accepted one read or dry-run | Keep write permission unproven; validate the actual mutation boundary. |
| Mutation remains blocked but source review is still authorized | Preserve prepared work and continue the independent review; report the unresolved write separately. |

Incident basis: the October 5 Wiki append-repair handoff began read-only, then
received a reported explicit user approval for 26 revisions and two historical
review labels. The preserved rejection receipt records a single retry denied
before execution because the reviewer treated the later approval as retrieved
context; no approval widget/ID was reported. Thirty-four further candidates were
outside that specific approval. This is an attributed workflow incident, not a
verified diagnosis of reviewer internals. Original user message IDs were not
available in this documentation task and must not be reconstructed from the
summary. The denied writes remain blocked; this amendment is not their retry.

### Revision and discovery record

- 2026-10-05: appended current-scope fields, layered preflight, bounded recovery
  and acceptance cases to this existing protocol. Earlier text remains intact;
  a fresh gate check above means checking current authority, not expiring it at
  every handoff. Historical read-only scope is retained as history when a valid
  later same-level instruction amends it.
- Discovery: [Agent Start](AGENT_START.md), Wiki `Operations/Hapa Protocol
  Standards.md` and `Operations/Overwatch Agent Identity and Task Protocol.md`.
  Existing `agent-ops-index.json` retains this protocol's identity; no parallel
  policy collection or new grant registry is introduced.
- Documentation checks do not establish live reviewer compliance, fleet
  adoption or Second Brain freshness. Use [scoped continuity](SECOND_BRAIN_CONTINUITY.md)
  only within authorized indexing scope; otherwise report indexing pending.


## Delivery-focused context inception — 2026-11-04

Consolidated November 5 at Calder's request: focus future contexts on getting
the requested thing done. This is the execution procedure, not a recurring
protocol-improvement assignment. Earlier revisions remain in source/index history.

### Turn the brief into action — 2026-11-05

1. **Recover the finish line.** Read the latest user correction and current
   handoff. Identify the full requested outcome, actual acceptance criteria,
   current deferrals and active unfinished user journey. Verify affected source,
   unfinished edits and owner state; do not restart ecosystem discovery.
   If the brief says “next” or “clean” but newer edits or durable results exist,
   reconcile that discrepancy first and correct the one current handoff. Inspect
   the exact receipt before replaying an interrupted or response-lost mutation.
   Resume at the first unfinished acceptance step, not the start of the feature.
2. **Continue the existing route.** Name the user action still unavailable,
   existing implementation to extend, next change and observable acceptance.
   Reuse the handoff if it supplies these. Keep the same deliverable across
   context changes unless the every-cycle priority review identifies a more
   consequential missing behavior or blocker; preserve the unfinished work. Settled architecture,
   completed features and valid evidence are starting points, not work to repeat.
3. **Choose by completion impact every cycle.** Reassess rather than finish
   low-value polish through inertia. Choose the authorized missing outcome
   with the greatest user impact and
   dependency-unblocking value. A prerequisite must name its observed blocker
   and the requested operation it enables. Defer speculative infrastructure,
   recovery, audits and protocol refinement that do not serve that operation.
   Compare the exact remaining acceptance gaps, not priority labels or the ease
   of producing another change. Prefer completing a missing user workflow over
   expanding an accepted feature. Extend accepted work for an observed defect,
   unmet requirement or dependency of the chosen journey. Completing a
   prerequisite does not automatically promote previously deferred work.
4. **Build through acceptance.** Carry the change through implementation,
   integration and the usable app surface. Use targeted checks while building
   and relevant acceptance/regression checks at the coherent boundary. A patch,
   commit, test count, receipt or progress note is intermediate evidence; it is
   not a reason to stop the requested work or switch to an easier component.
5. **Recognize a stall and change course.** Ask what the user can now do or which
   concrete blocker was removed. If neither changed, do not repeat the same
   inspection, status write or unchanged retry as progress. Repair the cause
   within authority, or preserve the exact blocked remainder and proceed with
   the highest-impact unblocked requirement. Never shrink acceptance to close it.
6. **Leave one useful handoff.** Update the existing current handoff with the
   accepted delta/evidence, unfinished integration, constraints and next action.
   Link prior evidence rather than duplicate it. Report each outcome once as
   functionality, integration, repair or documentation. Task closure requires
   actual acceptance; comments and task counts are not product completion.

The active brief contains the full outcome, working behavior/evidence, largest
remaining user gap, constraints/deferrals, one next deliverable and its acceptance.
No new checklist, report, board card or receipt is required merely to express it.
Keep one coherent deliverable active by default; delegation requires current
instruction/authority and a real coordination benefit.

**Telemetry must answer an unanswered operator question.** Name and demonstrate
its new fact, control or result using the existing collectors, records and views.
Keep held, excluded and failed work discoverable with reasons and next actions.
Do not suppress it, rebuild the visibility system or repeatedly describe known
hidden/restricted states as new delivery.

**Protocols support delivery.** Mandatory fresh reads and current permission,
privacy, owner, budget and stop checks still apply. Safety and durability remain
requirements at the operations they govern. Do not turn those checks into a
separate prerequisite project or repeatedly ask for unchanged authorization.
Explicit deferrals survive context changes; an offline/held native operation
need not prevent useful authorized work on already available evidence.

**Documentation-only requests have a finite finish.** Edit the owning documents
in place, check changed text/links and scoped discovery readback, then leave the
original application priority intact. Do not close implementation tasks or claim
new application behavior. The next context uses these instructions; it does not
repeat this documentation pass absent a relevant change or explicit request.

Evidence basis: the Dreamer review found one visibility implementation with
later integrations; repetitive notes and premature infrastructure obscured
unfinished application journeys. This correction claims no measured fleet-wide
efficiency gain or automatic adoption by other contexts.

## Every-cycle delivery efficiency — 2026-11-05

Every work cycle, reassess build order against the full requested outcome,
missing behavior and actual dependencies. Change priorities when evidence warrants.
Explicitly challenge acceptance-testing perfectionism on unfinished workflows,
repeated tests of locked requirements, and telemetry/documentation detours.
Build the missing end-to-end behavior; use targeted checks while building and
broad acceptance at the completed boundary. Reuse valid evidence. Before an
expensive rerun, name the relevant change, failure, freshness requirement or
uncovered final gate that invalidated it. Unrelated edits and context changes
alone do not invalidate a passed requirement. Keep the decision brief in the
existing handoff; no new audit, tracker or mandatory report per cycle.

Full rule: [Hapa Protocol Standards](HAPA_PROTOCOL_STANDARDS.md#every-cycle-delivery-efficiency--2026-11-05).

## Preserve the requested outcome — 2026-11-06

Preserve the user's subject, scope and intended result through implementation
and acceptance. Reuse existing substantive work; keep selected-example milestones
separate from the full outcome. Compare the actual delivered content and behavior
with the original request and latest corrections. Repair material omissions and
their causes; counts, labels, tests and documentation cannot substitute for the
requested result. Complete authorized work and report partial delivery honestly.

Apply the [requested-outcome standard](HAPA_PROTOCOL_STANDARDS.md#preserve-the-requested-outcome--2026-11-06) in the existing work cycle; no separate audit is required.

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

## Stop repetitive review and verification — 2026-11-08

Apply Hapa Protocol Standards, **Stop repetitive review and verification —
2026-11-08**. Once the next implementation action is supported, execute it.
Repeated checks require a specific unresolved question and changed or missing
evidence. Two consecutive checks on the same issue with no decision-relevant gain
require a changed approach, not another review. Reuse passing evidence unless
relevantly invalidated. Observe running jobs at their justified cadence; do not
poll known holds as progress. Preserve the next executable action in the existing
handoff. No new audit, tracker, approval gate or protocol-maintenance loop.

## Quest Keeper lifecycle

Resolve the canonical node ID and its existing Quest Keeper board before starting or resuming Hapa work. Record or claim the task on that board; append meaningful progress, blockers, branch/commit, verification and handoff evidence as the work changes. Verify the live card and its link from the overall Quest Keeper view before closing it. If the board or mirror is unavailable, say which check failed and reconcile when available; never create a duplicate or silently mark the work synced. Follow the [Quest Keeper board sync standard](QUEST_KEEPER_BOARD_SYNC.md).
