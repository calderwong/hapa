# Hapa Record Identity: Assign Once and Lock

**Normative Hapa protocol.** Applies to every durable entity and any identifier other records can reference, including conversations, turns, messages, skills, evidence, artifacts, and public addresses.

## Non-negotiable rule

The owning system **MUST assign an opaque identifier once, persist it before use, and lock it for the lifetime of the record**. Never calculate a canonical identifier from content or mutable context, including text, titles, paths, source positions, ordinal indexes, timestamps, model outputs, branch selection, reply membership, or hashes of those fields. Do not use content hashes, deterministic derived keys, or recomputable lookup keys as canonical record identities. Minting an opaque value is permitted; reconstructing it later from record attributes is prohibited.

Reimport, rebuild, replay, reordering, enrichment, edits, provider changes, branching, parser fixes, audit, storage migration, and restore **MUST NOT rename, recycle, or silently replace an issued ID**. Components resolve the existing persisted identity; they do not mint a new one because an index, row, or association changed. Persist the identifier and an owner-controlled mapping before returning IDs or writing dependents. Export, back up, and restore that mapping with records. If a known record’s mapping is missing or ambiguous, stop that record and report the issue; do not guess, overwrite, or mint a replacement.

## Identity is not evidence

- **Canonical ID:** the locked address owned by Hapa.
- **Provider ID or locator:** separately stored provenance. Namespace it to the provider/account scope. A source line number, pagination cursor, or file path is a locator, not an identity. Reconcile only supported matches. Ambiguous matches remain unresolved.
- **Digest, order, selection, display text:** integrity or view metadata. Such values can change, or be calculated, but never change an issued canonical ID.
- **Revision, branch, alias, tombstone:** record changes by appending evidence and relationships. A distinct new object can receive a distinct locked ID; never redefine an existing ID to refer to it. Merges, splits, and corrections preserve existing addresses and historical references; record the mapping, ambiguity, or retired state explicitly. Never silently redirect a historical citation to different evidence.

## Adoption and verification

If a legacy ID was issued under a derived scheme, **freeze the exact issued string**; never rerun the old formula to repair history. Preserve old IDs and links. Audit collisions, ambiguity, and reference coverage before proposing any compatibility mapping or implementation change. A protocol update is not authority to rewrite records or run a migration.

An implementation is not compliant until tests prove unchanged IDs and reference resolution after: inserting an earlier record, editing body text, changing selected branch or primary reply, importing twice, rebuilding projections, and backing up/restoring. Also test two distinct records with identical text and a missing or ambiguous registry mapping. Assert identity, completeness, and content integrity separately.
