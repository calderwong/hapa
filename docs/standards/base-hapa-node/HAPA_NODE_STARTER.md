<!-- Current working starter. Keep 0.1.0-draft.1 pinned source bytes intact. -->
# Hapa Node adoption record — replace with this node's name

**Target:** Base Hapa Node Standard `0.1.0-draft.1`  
**Adoption:** unassessed / targeting / adopted / migration pending  
**Conformance:** not assessed; do not replace this with a pass without evidence  
**Scope:** exact node definition, repository role, platform(s), build(s), runtime profile(s)

This is a template. It creates no identity, registration, scheduler or certification. Preserve the existing `hapa-node.json` and actual node identities. Fill only observed facts and explicitly selected decisions. Mark unavailable evidence `unknown` or `pending`.

## Authority, visibility, and holds — required at creation and handoff

**Inventing a restriction, attributing it to an owner, or hiding it in a template, README, board, or agent handoff is unacceptable.** A template grants no permission and creates no hold. A prototype label, local runtime, failed attempt, old pause, or pending public release is not by itself a stop on authorized private source sync.

- **Code and documentation always sync, at once, to the GitHub home, public or private, without a question.** See [Code, documentation and data](../../CODE_DOCS_AND_DATA.md). Verify by remote URL, branch and SHA. Making a repository public is a separate decision of Calder's.
- **Write the data rule** in `.hapa/sync.json`: for each kind of data this node keeps, `open`, `cleaned`, `snapshot` or `stays`.
- If recommending a limit, label it a **recommendation**, not an instruction. If a tool denies an action, record a **tool denial**, not a standing owner prohibition. An inferred risk is a review item, not a hidden hold.
- For any real hold, record the **exact authority/source and date, affected artifact, operation, destination/audience, reason, and unblock or review condition**. Put it on the visible work record with the next action, and keep all unaffected lanes moving. Resolve against the latest specific instruction. Preserve historical notes only as provenance.
- Protect genuinely restricted data. Never upload credentials, or data that the rule keeps here, and never change who can see a repository. If requirements conflict, show that exact conflict rather than inventing a blanket rule.

| Artifact | Operation and audience | Authority/source | State | Verification or exact next action |
| --- | --- | --- | --- | --- |
| Source repo | Discovery | — | Unverified | Locate native checkout and stable identity |
| Code and documentation | Sync to the GitHub home | Calder, 2026-12-25 | Always | Push at every commit; `overwatch sync` shows what is missing |
| Instance data | By `.hapa/sync.json` | The node's rule | Stays until a rule says otherwise | Write the rule |
| Repository | Make it public | Calder decides | — | Only this needs a yes; updates never do |
| License and Credit Card | Written with the first commit | Calder, 2026-12-27 | Missing until `hapa-license check` passes | `node bin/hapa-license.mjs put SHELF` in the front door |

## License and credit — required with the first commit

Every new node has a `LICENSE`, a Credit Card (`.hapa/credit.json`) and a `NOTICE.md` before its second commit, also a private one. Nobody asks Calder which. Seven questions in [Licenses and credit](../../LICENSING.md) sort it, and one command writes it:

```bash
node "$HAPA_DESKTOP_ROOT/hapa/bin/hapa-license.mjs" put engine --name "This node's name"
```

The shelves are `orchestration` (AGPL-3.0-or-later), `engine` (MPL-2.0), `connector` (Apache-2.0), `prototype` (MIT) and `words` (CC BY-SA 4.0, for everything that is no code). Then fill in the Card: who holds it, who made it, what is in it from others, who taught it. Whatever is taken in later is named there in the same commit. `check` has to pass at every handoff, and `check --public` before anything is made public. The pinned draft 0.1.0 of the standard says nothing about licenses; until its next version does, this section holds.

## Purpose and boundaries

Explain the need this node addresses, who uses it, the capabilities it owns, and which owners/services it depends on. Classify this repository as a single node, multiple nodes, supporting package, documentation, or archive. Link its README, agent instructions, architectural source and current assignment.

## Standard pin

Link `hapa-standard.json`, the local bundle, its `release.json`, and the immutable source reference after publication. Keep target and adopted versions separate. Record how the bundle was verified, its source/ledger acceptance state, and the last update check. Documentation presence does not certify implementation.

## Seven-pillar mapping

| Pillar | Existing implementation and source | Evidence | Gap / next work |
| --- | --- | --- | --- |
| Persistence and recovery | Unknown | Not assessed | Inventory stores, ledgers, original assets and recovery |
| Kanban and Quest Keeper | Unknown | No receipt recorded | Reconcile actual owner records |
| UI, CLI, API, desktop parity | Unknown | Not assessed | Inventory semantic capabilities and mappings |
| Documentation and 0-to-1 provenance | Unknown | Not assessed | Link requirements, decisions, source and verification |
| Telemetry | Unknown | No receipt recorded | Map terminology, coverage and privacy |
| Second Brain and Wiki | Unknown | No receipt recorded | Create/reconcile scoped real entries and triggers |
| I/O Bar | Unknown | Not assessed | Instrument observations, expose query, then add UI |

## Persistence map

For every relevant store: name, authority/staging/projection/cache/secret class, owner, schema, source cut, durability guarantee, recovery/export path, disclosure and retention policy. Explicitly describe original-media custody and pending-write recovery.

## Capability parity

Map every meaningful capability to UI, CLI, API and desktop shell. Include the common health/capabilities, provenance, ledger, I/O, settings, registrations, standard status and support operations. Mark real gaps; a presentation profile does not waive the full node's four surfaces.

## Registry bindings

For Kanban, Quest Keeper, Telemetry, Second Brain and Wiki: real subject/service ID, accepted record reference or pending intent, content/revision binding, privacy scope, last verification, reachability and next reconciliation. Do not publish private endpoint values or secrets.

## History from 0 to 1

Link the originating need and available source turns, selected requirements/decisions, first working source/build, verification, acceptance and later corrections. Record missing source material without inventing a narrative. Keep current pointers small and preserve older reports.

## I/O and telemetry policy

Declare observed boundaries, metric units/windows, sampling/coverage, durable versus ephemeral records, storage limits, redaction/export policies, and local settings. State which transport/domain receipts each observation can support.

## Adoption work and evidence

Use the 42 requirement IDs in the catalog. Group work by coherent dependency boundary. Reuse valid evidence and add focused failure/recovery cuts. Link the real node board and implementation issues. Maintain exact source/build/artifact/environment and separate reviewer versus human acceptance.

## Updates and retirement

Record scheduler owner and actual configured/active state, last attempts/success, next due time and manual recovery. Preserve the latest trusted complete bundle offline. Define migration, key recovery, portable export and decommissioning without silent identity or history reset.

## Git and verified remote before implementation

Required for every new or resumed Hapa implementation lane. Start with an initialized Git checkout and a verified source-safe remote mirror. For an existing node, resolve its canonical identity and reuse its owner repo; get an isolated branch/worktree, not a new node or repo. For a new standalone node, initialize Git and verify its owner-authorized private remote and first safe commit; monorepo capability work uses the existing repo. Record node ID, repo ID/URL and visibility, base SHA, work branch and working path in the visible board/handoff. A local Git init, a configured but unverified origin, or a cloud-only clone does not count as backed up. If a real blocker prevents the remote, surface the exact constraint and keep unrelated lanes moving; never silently build another untracked checkout. Do not put credentials, personal assets, machine-local configuration or uncensored runtime/history into a mirror. Code and documentation then sync without a question, on a public repository too: [the rule](../../CODE_DOCS_AND_DATA.md).

Push scoped source checkpoints to the same task branch during work, at handoff, and before pausing or retiring a checkout. Confirm the remote SHA by reading it back. Use the checkout ledger and cleanup sequence in the Git and Remote First guide; never count a worktree as a new node.
