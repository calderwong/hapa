# Hapa

Hapa is a local-first artist kit for people and AI agents: cooperating apps,
Cards, creative tools and attributable memory. This repository is the **front
door and Node Space desktop host**, not the owner of every capability.

<!-- HAPA_NODE_ATLAS_DEMO:START -->
## See It In Action

<a href="https://calderwong.github.io/hapa-node-atlas/">
  <img src="https://calderwong.github.io/hapa-node-atlas/assets/atalas-hero-loop-poster.jpg" alt="Hapa Node Atlas live demo" width="360">
</a>

[Open the Hapa Node Atlas demo](https://calderwong.github.io/hapa-node-atlas/)
<!-- HAPA_NODE_ATLAS_DEMO:END -->

## Start with purpose

Read [Shared Grounding](docs/HAPA_SHARED_GROUNDING.md), then
[Agent Start](docs/AGENT_START.md), then the task owner's README and AGENTS.
Understand the intentions, protocol purposes and invitation to contribute or
challenge. Load task-relevant evidence; don't preload the archive or adopt
another identity. [Awareness receipts](docs/PROTOCOL_AWARENESS.md) distinguish
reported exposure from current context, not internalization or authority.

[Delivery-focused inception](docs/AGENT_ONBOARDING.md#delivery-focused-context-inception--2026-11-04)
keeps resumed work centered on finishing the requested outcome, reusing what
works and following the latest user correction.

This concise entry replaces the former long README on 2026-09-26 under Calder's
onboarding-improvement request. The **complete prior body is preserved in
[REFERENCE.md](REFERENCE.md)** with its links intact. Reference commands are
not permission to execute them; consult current source and gates.

## Stage, ownership and boundaries

Hapa is **First Pass / Prototype Stage** unless an owning capability declares
a narrower evidence-backed state. Core means important, not production-ready;
public source is not evidence of live runtime, compatibility, endorsement or
a repository-wide license. Reuse the nearest useful app/Card/protocol, preserve
upstream ownership, licenses, attribution and lineage, verify outcomes, and
write useful learning back. Which license stands for what, and how credit is
given: [Licenses and credit](docs/LICENSING.md). The [open invitation to collaborators](docs/ECOSYSTEM_STAGE_AND_PARTICIPATION.md)
is exploratory, not a promise of partnership, funding or commercial outcome.

Native owners retain truth: source repositories own executable contracts; Wiki
owns canon; boards own tasks; Avatar Builder owns identity/media; Second Brain
owns its private evidence and retrieval projections. Universal Card Plane v1's
acknowledged subscriber history belongs to Overwind. Per-Card Hypercore adoption
is staged, not fleet-wide. See [the contract](docs/UNIVERSAL_HAPA_CARD_PLANE.md).

Read [AGENTS.md](AGENTS.md) completely before editing. Current user, privacy,
budget, pause, permission and publication controls govern execution. Starting
a required service does not authorize imports, sync/export, inference or other
held workloads. Code and documentation always sync to GitHub without a question;
data follows its node's rule: [Code, documentation and data](docs/CODE_DOCS_AND_DATA.md).

## Use the existing local checkout

```sh
npm run cli -- health
npm run cli -- capabilities
npm run cli -- nodes
node bin/hapa-node-space.js onboard --purpose implementation --delivery
# Optional desktop, when requested/eligible:
npm run desktop
```

Health and node inventory are distinct: unresolved roots are not missing, and
unprobed services are not offline. The additive [bounded delivery CLI](docs/ONBOARDING_DELIVERY.md)
returns a manifest and separately requested hash-pinned parts. It detects
incomplete/corrupt captured bytes, not actual reading or comprehension.
The existing single-envelope onboarding command remains available.

[Evidence-aware onboarding](docs/ONBOARDING_EVIDENCE.md) links selection,
delivery, reported reading and scoped review through Second Brain. Omission
defaults off; mandatory instructions and fresh gates remain required.

## Task routes

| Need | Owner documentation |
| --- | --- |
| Find an existing capability | [Node map](docs/NODE_MAP.md), [public Hapa Awesome directory](https://github.com/calderwong/hapa-awesome), [architecture](docs/ECOSYSTEM_ARCHITECTURE.md) |
| Onboard, resume or hand off | [Purpose-shaped onboarding](docs/AGENT_ONBOARDING.md), [entry-point hooks](docs/AGENT_ENTRYPOINTS.md) |
| Recover a required offline service | [Dependency policy](docs/DEPENDENCY_START_POLICY.md); inspect exact owner/stop provenance first |
| Implement or change execution | [Protocol standards](docs/HAPA_PROTOCOL_STANDARDS.md), [process safety](docs/PROCESS_BOUNDARY_SAFETY.md), [durable work](docs/DURABLE_WORK.md) |
| Register a prototype / sharpen documentation | [Lifecycle](docs/PROTOTYPE_LIFECYCLE.md), [Second Brain continuity](docs/SECOND_BRAIN_CONTINUITY.md) |
| Give an agent a memory that lasts, in Hapa or outside | [Teach an agent to remember](docs/TEACH_AN_AGENT_TO_REMEMBER.md), [the main memory line](docs/MEMORY_LINE.md) |
| Choose a direction without losing the center | [Cultivate](docs/CULTIVATE.md): seven steps before a choice that gives something its shape |
| Operate Node Space | [CLI](docs/CLI.md), [API](docs/API.md), [desktop](docs/NODE_SPACE_DESKTOP.md), [honest parity gaps](docs/FEATURE_PARITY.md) |
| Broader examples and tutorials | [Preserved reference](REFERENCE.md), [new-agent quickstart](docs/NEW_AGENT_QUICKSTART.md), [glossary](docs/GLOSSARY.md) |

The canonical feature spine is `electron/hapa-local.js`; desktop IPC and the
CLI share it. The optional read-only HTTP service is `npm run api`. Do not
silently start a fleet to make an inventory look healthy. Missing sibling roots
must remain visible. No new dependency installation is implied by this guide.

## Public capability jump-off set

These links and source-declared states are discovery, not fresh runtime probes.
Consult each owner before action; preserve its licensing and private-data limits.

| Repository | Artist-kit role | Bounded current state |
| --- | --- | --- |
| [Hapa Wisdom Studio](https://github.com/calderwong/hapa-wisdom-studio) | Card-guided writing, story evidence, and reversible revision workbench | Working MVP; Overwind publication adapter planned |
| [Hapa Avatar Builder](https://github.com/calderwong/hapa-avatar-builder) | Avatar/media embodiment, Tarot Library/Draw, and Song Card authoring | Canonical local checkout; not a stable release |
| [Hapa Overcard](https://github.com/calderwong/hapa-overcard) | Shared Hand/Deck/Placement/Formation/attachment/responsibility capability | `0.1.1` private pre-release; implementation in progress |
| [Hapa Second Brain](https://github.com/calderwong/hapa-second-brain-node) | Private memory, retrieval, turn mining, provenance, and capability discovery | Active local/private; public repo excludes the private corpus |
| [Hapa Overwind](https://github.com/calderwong/hapa-overwind-node) | Acknowledged Card subscriber history and rebuildable serving projections | Universal Card Plane v1 released; other surfaces remain bounded |
| [Hapa Red Team](https://github.com/calderwong/hapa-red-team) | Authorized defensive observation, evidence, Findings, and repair memory | Lovable local MVP; no general remote attack surface |
| [Hapa Roomlet](https://github.com/calderwong/hapa-roomlet) | Lightweight participant client for Avatar Builder Tarot rooms | Working local prototype; public-network/signing proof pending |
| [Hapa Subscriber App](https://github.com/calderwong/hapa-subscriber-app) | Static subscriber-experience UI sketch | First-pass static prototype; no service or Card connection |
| [Hapa Trellis](https://github.com/calderwong/hapa-trellis) | Image-to-3D queue/adapter with provenance-bearing Asset Cards | Phase 0/1 prototype; stub parity is not model-quality proof |


## Verification before handoff

```sh
npm run check
npm run smoke:cli
npm run smoke:desktop
```

Desktop smoke exercises the feature spine, not the Electron window. Inspect
actual UI for visual changes. Preserve unrelated edits; commit only verified
source-safe task changes locally. Keep private runtime data out of Git and
code and documentation always sync ([the rule](docs/CODE_DOCS_AND_DATA.md)); a deployment is a decision of its own. Full developer rules remain in AGENTS.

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

Follow [the every-cycle standard](docs/HAPA_PROTOCOL_STANDARDS.md#every-cycle-delivery-efficiency--2026-11-05).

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

## Public ecosystem directory

For a complete, audited route through all 50 currently registered public Hapa repositories, use [Hapa Awesome](https://github.com/calderwong/hapa-awesome). Its [human-readable catalog](https://github.com/calderwong/hapa-awesome/blob/main/docs/NODES.md) and [machine-readable registry](https://github.com/calderwong/hapa-awesome/blob/main/data/nodes.json) are the canonical public discovery surfaces. Its [repository-scope ledger](https://github.com/calderwong/hapa-awesome/blob/main/docs/REPOSITORY_SCOPE.md) accounts for all 61 public repositories on the `calderwong` account without falsely treating supporting forks or unrelated account projects as Hapa nodes.

Nine recently published capability repositories provide focused jump-off points within that larger 50-repository catalog. This is a spotlight, not the complete directory. A public repository is still prototype-stage unless its own evidence says otherwise, and public visibility is not automatically a license grant:

| Repository | Artist-kit role | Bounded current state |
| --- | --- | --- |
| [Hapa Wisdom Studio](https://github.com/calderwong/hapa-wisdom-studio) | Card-guided writing, story evidence, and reversible revision workbench | Working MVP; Overwind publication adapter planned |
| [Hapa Avatar Builder](https://github.com/calderwong/hapa-avatar-builder) | Avatar/media embodiment, Tarot Library/Draw, and Song Card authoring | Canonical local checkout; not a stable release |
| [Hapa Overcard](https://github.com/calderwong/hapa-overcard) | Shared Hand/Deck/Placement/Formation/attachment/responsibility capability | `0.1.1` private pre-release; implementation in progress |
| [Hapa Second Brain](https://github.com/calderwong/hapa-second-brain-node) | Private memory, retrieval, turn mining, provenance, and capability discovery | Active local/private; public repo excludes the private corpus |
| [Hapa Overwind](https://github.com/calderwong/hapa-overwind-node) | Acknowledged Card subscriber history and rebuildable serving projections | Universal Card Plane v1 released; other surfaces remain bounded |
| [Hapa Red Team](https://github.com/calderwong/hapa-red-team) | Authorized defensive observation, evidence, Findings, and repair memory | Lovable local MVP; no general remote attack surface |
| [Hapa Roomlet](https://github.com/calderwong/hapa-roomlet) | Lightweight participant client for Avatar Builder Tarot rooms | Working local prototype; public-network/signing proof pending |
| [Hapa Subscriber App](https://github.com/calderwong/hapa-subscriber-app) | Static subscriber-experience UI sketch | First-pass static prototype; no service or Card connection |
| [Hapa Trellis](https://github.com/calderwong/hapa-trellis) | Image-to-3D queue/adapter with provenance-bearing Asset Cards | Phase 0/1 prototype; stub parity is not model-quality proof |

Visual and graph entry points:

- [Hapa Node Atlas](https://calderwong.github.io/hapa-node-atlas/) — public visual atlas and embedded app-surface brochure.
- [Hapa Graphify](https://github.com/calderwong/hapa-graphify) — bounded graph exploration across repositories, protocols, boards, and memory systems.
- [Hapa Scroll Site](https://calderwong.github.io/hapa-scroll-site/) — live cinematic ecosystem tour with explorable Cards ([source](https://github.com/calderwong/hapa-scroll-site)).

Local workspace root assumptions in this guide:

- Master repo: `$HAPA_DESKTOP_ROOT/hapa`
- Canon/wiki vault: `$HAPA_DESKTOP_ROOT/Hapa_Worldbuilding_Wiki`
- Operations spine: `$HAPA_DESKTOP_ROOT/.Overwatch`
- Main app: `$HAPA_DESKTOP_ROOT/hapa-dev-proto`
- Media node: `$HAPA_MLX_STATION_ROOT`

## Base Hapa Node Standard

This repository now carries the [Base Hapa Node Standard draft and local adoption record](docs/HAPA_NODE.md), including the seven pillars, common I/O Bar, conformance cases, and Second Brain update protocol. Status: **targeting; not assessed**. The source-only specification does not certify this node or activate registrations, telemetry export, or recurring jobs.


Hapa is a local-first AI/worldbuilding ecosystem: a canon wiki, a set of small cooperating nodes, creative media pipelines, card/agent systems, and operator tools for turning Calder's Hapa universe into usable software and living lore.

This repository is the front door. It does not replace the individual source repos or the Hapa Worldbuilding Wiki. It explains how the pieces fit together, where to start, and which node owns which responsibility.

## Node thumbnail gallery

The GitHub-rendered visual gallery in [`docs/NODE_THUMBNAILS.md`](docs/NODE_THUMBNAILS.md) preserves 41 illustrated repositories from an earlier packaging pass, using repo-local thumbnails copied from existing Hapa site demo stills, Second Brain generated node heroes, or clearly labeled representative screenshots. It is not the completeness source; use Hapa Awesome for the audited 50-repository public catalog.

<p>
  <a href="docs/NODE_THUMBNAILS.md"><img src="docs/assets/node-thumbnails/hapa-dev-proto.jpg" alt="hapa-dev-proto thumbnail" width="180"></a>
  <a href="docs/NODE_THUMBNAILS.md"><img src="docs/assets/node-thumbnails/hapa-worldbuilding-wiki.jpg" alt="hapa-worldbuilding-wiki thumbnail" width="180"></a>
  <a href="docs/NODE_THUMBNAILS.md"><img src="docs/assets/node-thumbnails/hapa-mlx-station.jpg" alt="hapa-mlx-station thumbnail" width="180"></a>
  <a href="docs/NODE_THUMBNAILS.md"><img src="docs/assets/node-thumbnails/hapa-space.jpg" alt="hapa-space thumbnail" width="180"></a>
  <a href="docs/NODE_THUMBNAILS.md"><img src="docs/assets/node-thumbnails/hapa-character-sheet.png" alt="hapa-character-sheet thumbnail" width="180"></a>
  <a href="docs/NODE_THUMBNAILS.md"><img src="docs/assets/node-thumbnails/hapa-chat-app.jpg" alt="hapa-chat-app thumbnail" width="180"></a>
  <a href="docs/NODE_THUMBNAILS.md"><img src="docs/assets/node-thumbnails/hapa-anvil-node.jpg" alt="hapa-anvil-node thumbnail" width="180"></a>
  <a href="docs/NODE_THUMBNAILS.md"><img src="docs/assets/node-thumbnails/hapa-lance-node.jpg" alt="hapa-lance-node thumbnail" width="180"></a>
  <a href="docs/NODE_THUMBNAILS.md"><img src="docs/assets/node-thumbnails/hapa-telemetry-node.jpg" alt="hapa-telemetry-node thumbnail" width="180"></a>
</p>

## Local setup prerequisites

Read the source documentation in any Markdown reader. For the static website
preview, use the Python 3 command under [Website](#website). The Electron
Node Space and optional loopback HTTP API are separate surfaces.

Use Node.js 18 or newer for the standard-library CLI. Running
`node bin/hapa-node-space.js help` does not require the desktop dependencies.
Use `npm ci` to install the locked Electron dependency if you intend to run
`npm run desktop`.

Before local probes or writes, check the documented `HAPA_*_ROOT` overrides and
resolved roots. The default paths may point at sibling Desktop checkouts.
Dated maps and audits describe the scope and time of their evidence.

## License

[CC BY-SA 4.0](LICENSE): free to use, change and sell. Name who made it with one link back, and share what you change under the same terms. Avatars and their media have [terms of their own](docs/licenses/LIKENESS.md). What was taken from here under CC BY 4.0 before December 30, 2026 stays CC BY. The programs are under [MIT](LICENSES/MIT.txt). What was taken from here under MIT before December 27, 2026 stays MIT. Who made it, what is in it from others and what is not given: [NOTICE.md](NOTICE.md). Why this license: [Licenses and credit](https://github.com/calderwong/hapa/blob/main/docs/LICENSING.md).
