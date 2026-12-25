# Make a Flow and Explainer Protocol

Use this protocol whenever a new Hapa action crosses multiple nodes and should become teachable, playable, narratable, or reusable for content production.

## Required Fields

- Flow name
- Action verb
- Objective
- Participating nodes
- Ordered route script using `source -> target [UI|API|CLI|DATA]: handoff`
- Blue Architect explainer text for TTS
- Card hooks, effect, risk, and stats
- Production notes for action images, audio, video, or later cards
- Record rule naming the source-of-truth layer

## Output Records

The Node Space Desktop bridge writes:

- Wiki protocol page: `Hapa_Worldbuilding_Wiki/Operations/Flow Explainers/<flow-id>.md`
- Machine-readable sidecar: `site/generated/protocol-flows/<flow-id>.json`
- Registry entry: `docs/PROCESS_FLOW_EXPLAINER_REGISTRY.md`

## Agent Skill

Codex skill installed at:

`$CODEX_HOME/skills/hapa-flow-explainer/SKILL.md`

Use `$hapa-flow-explainer` when documenting or generating any Hapa multi-node process flow, flow card, TTS-ready step narration, or protocol sidecar.

## Quality Bar

Every saved flow should answer:

- What does this action accomplish?
- Which node owns each handoff?
- What should a player/operator learn by watching or playing it?
- What can fail?
- Where does the durable record land?

## First visit to an app, node or role · 2026-12-12

Start from a decision a reader can make with no Hapa background. Read the
owning description and check the closest alternative before writing. Include
every entry a visitor can open, including components, older editions, companion
tools and roles. Keep one review per stable entry in the project’s existing
work record. A path through a few popular tools cannot establish full coverage.

1. **Identify it.** Name the kind of tool, the person it helps and the job in
   ordinary language. Define unfamiliar terms at their first useful appearance.
2. **Show the difference.** Name a choice the person can make here. Try swapping
   in the nearest tool’s name. If the explanation still fits, find the missing
   distinction in the owner’s source.
3. **Show use and value.** Give a specific starting situation, action and
   recognizable result. Say what the person can decide or do differently.
   “Tasks in, progress out” fails this check.
4. **Make the next step clear.** Explain why to open a neighboring tool and
   what passes between them. Separate comparison, planned exchange, observed
   behavior and working demonstration. Label illustrations and borrowed clips.
   Never turn a mockup, source link or example into a claim of live operation.
5. **Review the rendered journey.** Start on the actual card with no other
   context. The detail must add information. Check that a reader can follow
   the example, choose a next step, and get back on desktop and phone. Keep
   evidence and technical qualifications available without crowding the answer.

For a collection, reconcile visible entries, detail routes and review records
by exact ID. Record a specific weakness, the correction and its source for
each entry. Reject missing explanations, repeated overview text, broken links
and clipped examples. Distinguish automated coverage and author review from
evidence that a new person understood. When a correction exposes a pattern,
fix the shared template and check the affected entries.

For example, Quest Keeper helps a lead see which project still owes a demo.
Overwatch Kanban holds the individual task history that explains why the work
was reopened. A reader can choose where to start and where to investigate.
