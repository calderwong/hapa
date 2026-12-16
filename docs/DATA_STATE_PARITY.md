# Hapa data-state parity

UI, CLI, API and agent entry points must give humans and agents the same answer from the same permitted data for the same query. Expose one canonical reading contract. Presentation can differ; metric definitions, query defaults, filters, inclusion rules, edition selection and availability cannot drift. Do not use shared data access as a reason to broaden authorization.

## Read contract

- Return an edition ID, source revision or digest, metric key, value, unit, population and filters, and source coverage/as-of cutoff. Where sources refresh separately, expose a cutoff per source and make each metric's source explicit. A build date or successful job time does not establish freshness.
- Label current, archive, stale last-known, offline and unavailable explicitly. Never silently substitute an old cohort, treat missing data as zero or claim an archived release is current. Visualization and narration can summarize but must link back to the exact reading. Document intentional edition pinning and independently refreshed projections.
- Use shared lookups and calculations where feasible. Versioned projections must carry their canonical source and edition with a parity test; a separate human or agent copy is not a second authority. Public browser routes should discover substantive plain HTML, JSON or equivalent without JavaScript; hash navigation alone is not a raw agent entry.

## Verify and report

1. Identify canonical repo, branch, local HEAD and tracked-file state, GitHub commit, and distinct deployed URL and artifact identity. A local commit, push, workflow success or HTML shell alone is not live verification.
2. Read back canonical GitHub and public deployment independently. Match exact body digests or a build manifest and generated artifact digest; check the relevant data payloads independently of HTML. Document proved and unproved boundaries.
3. Exercise the actual UI route and the raw agent fetch or CLI/API route, using the same user scope, filters, default and edition. Compare canonical meanings and values, not layout. Add a regression with differing current and archived counts, independent source cutoffs, and stale/offline/missing cases. Test browser navigation and no-JS deep-link discovery separately. Absent access or mismatch is an observed failure or unknown, not a pass.
4. Record evidence on the existing Quest Keeper card. In agent updates separate local, GitHub, deployed, rendered UI, agent route and metric edition status. Include observed UTC, exact ref or artifact digest, exact URL or command, expected and observed values/coverage, and the next action for any unchecked or mismatching state. Recheck relevant surfaces before saying synced. Apply the existing authorized release workflow; this adds no separate approval gate.

Example receipt: `surface | URL/command | SHA or artifact digest | edition and per-source cutoff | normalized values | verified/mismatch/unavailable | checked UTC | next action`.
