# Storage placement and bounded working sets

Protocol: hapa-storage-placement-v1 · adopted requirement, 2026-10-29.
Canonical: `$HAPA_WIKI_ROOT/Operations/Storage Placement and Bounded Working Sets.md`.
Read that protocol before designing/changing media, indexing, extraction,
inference, backup, export, cache, migration or recovery storage.

- Preserve source-to-analysis lineage and accepted results, not a copy of the
  input per stage/attempt. Share identical content; preserve distinct occurrences.
- On Silicon Nexus, full-size media/evidence belongs externally. Keep local
  catalog/vectors/provenance and strictly bounded previews/cache/scratch.
- Declare whole-corpus and peak growth, shared per-class byte ceilings,
  reservations, lifetime, failure behavior and recovery before writes.
- Drive unavailable means hold media work. No SSD fallback, mount lookalike,
  permanent local corpus, unbounded cache or silent quota increase.
- Use verified object references, one resolver, incremental checkpoints and
  small latest pointers. Cache is not backup; same-drive copies are not
  independent protection. Count DB/WAL/SHM/log/control growth too.
- Migration preserves IDs, results, reviews and exact hashes; verifies external
  payloads before authorized local eviction; rolls back selectively within caps.
- Prove concurrent limits/dedup, repeated interruption, drive failure, offline
  catalog search and restore. Report policy separately from installed enforcement.

Raw Library owner design: `docs/STORAGE_CONTRACT.md` in its existing repository.
The October 29 publication does not retrofit its deployed workers or reclaim
disk space. Preserve existing pauses, jobs, budgets and required recovery points.


## One full rollback generation — 2026-11-01 amendment

Calder explicitly requires a complete reversible pre-change backup, then only
one full retained backup after the change is confirmed. This supersedes indefinite
timestamped snapshots and the earlier default wording about retaining both
recovery points for this change-rollback purpose. Independently required disaster
recovery replicas are a separately declared failure-domain requirement.

Declare one coherent project/owner recovery scope, including all related stores
and referenced payloads needed for restoration. Do not manufacture a separate
scope per file, job or retry. A complete manifest can share immutable objects by
hash: full recoverability does not require another physical copy of unchanged
media. Keep full-size media on the registered external store.

Before mutation, verify the candidate pre-change point and its restoration path.
Retain the previous point during the pending change. After exact owner validation
and durable readback confirm the change, atomically retain the candidate as the
single rollback generation (the state before the latest confirmed change), then
retire superseded backup payloads under the same owner lock. Keep compact history,
acceptance and retirement receipts, not full copies embedded in history.

Pending, failed or uncertain changes preserve required recovery evidence. Bound
that transient overlap and stop admitting further backup-producing changes if
cleanup/reconciliation cannot finish. A crash after promotion must resume cleanup
from its durable receipt rather than create another snapshot. Recheck current
references, the retained manifest, unresolved intents and reader pins before any
object retirement; shared objects remain once. Never remove the last valid point
before verifying its replacement. No new scheduled snapshot task is authorized.

Existing backups require a scope/reference audit and verified retained recovery
point before consolidation. Exact duplicate content alone is not a safe deletion
plan. Policy adoption is not installed fleet enforcement or proof of reclaimed
space. Existing live queues, pauses and protected incident history remain intact
until their owners qualify any migration. Avatar Builder's owner procedure is
`$HAPA_AVATAR_BUILDER_ROOT/docs/BACKUP_RETENTION.md`.
