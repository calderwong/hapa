# Honest node discovery v1

First-pass implementation, 2026-09-26. Owner: Hapa Node Space. Part of Linden's
approved honest-discovery track; not an ecosystem health certification.

`npm run cli -- nodes`, `GET /v1/nodes`, and the `getNodes()` local feature
spine use `hapa.node-discovery/v1`. The node list no longer loads unrelated
music, ship, wiki or cost data through `getContext()`. The desktop's existing
whole-context view consumes the same discovery result.

| Field | Meaning |
| --- | --- |
| resolution=resolved | The expanded path was readable during this observation. |
| resolution=unresolved_root | A macro was unresolved or the path was not absolute. No missing-path claim. |
| resolution=missing | The filesystem reported ENOENT/ENOTDIR. Not a service outage. |
| resolution=inaccessible | Permission or another inspection failure; existence stays unknown. |
| runtime.status=unknown | This inventory did not probe runtime health. |
| online=null | No online count was measured. Not zero online. |
| sourceRevision | SHA-256 of the exact Markdown inventory bytes, not custody or a signed manifest. |
| observedAt | Time of this discovery read, not source-event time or ingestion time. |

Repeated Markdown headers and unrelated tables are excluded. Rows retain exact
name/path-derived discovery handles; duplicate display names do not merge
identities. These handles identify map rows, not Avatar/agent identities. An
inventory read failure is unavailable with unknown count, never an empty healthy
registry. Inspection is bounded to 1 MiB and 512 node rows; excess is explicit.

Compatibility: `exists` is now nullable. Consumers must use `exists === true`
for proven readability and inspect `resolution` for the rest. Unknown roots
are not guessed or expanded into arbitrary fallback directories. Operators may
provide the existing explicit HAPA_* root overrides. No roots were changed.

## Proof

`node --test scripts/test-node-discovery.js` covers repeated headers, duplicate
names, unresolved roots, permission failures, source revisions, missing maps,
and HTTP feature-spine isolation. It creates no child processes or network
requests and performs no live writes. Existing syntax and smoke gates also
remain required. The new pure module has no process/thread creation or retries.

Live CLI observation on 2026-09-26: 64 map rows, 54 readable roots, 10 unresolved
roots, zero repeated headers; runtime status unknown. This is an inventory
observation, not proof that all 64 nodes exist, are running, or are usable.

Limits: this does not add runtime probing, a launcher, authenticated remote
discovery, a complete capability negotiation protocol, or native Card revision
custody. Those remain distinct owner contracts. No fleet delivery was invoked.
