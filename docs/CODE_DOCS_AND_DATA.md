# Code, documentation and data: what syncs by itself

In force since December 25, 2026, by Calder's word. It replaces every older line that says a commit needs a
separate permission before it is pushed.

| | What it is | What happens |
| --- | --- | --- |
| **Application code** | What makes a node work, and would be the same on anybody's machine: source, tests, build files, schemas, migrations, example configuration, the interface and its shipped assets, generated files that the application ships | **Always syncs, at once, to its GitHub home, public or private. Nobody is asked.** |
| **Application documentation** | What explains how it works or how we work: README, AGENTS, guides, standards, protocols, decisions, release notes, node manifests, skills, boards kept in the source | **Always syncs, exactly like code. Nobody is asked.** |
| **Instance data** | What one running copy collected or made while somebody used it: databases, chats and Turns, memories, captures, uploads, private media, exports, logs, receipts, sessions, keys | **The node's own data rule decides**, not a question to Calder |

If you are not sure which one it is, ask: *would a second person who installs this node need this file to run or
understand it?* Yes means code or documentation. *Did it come out of this one copy being used?* Then it is data.
A file does not become data because it stands on this Mac, names Calder, was written by an agent, or is a prototype.

## Code and documentation

1. **Commit, then push, in the same breath.** A commit is the permission to push it. Work that is committed and not on
   GitHub is unfinished work.
2. **An update to a public repository is an update.** The repository was made public once, on purpose. Sending the next
   version is not a new decision to publish, and needs no release evidence, no review for privacy and no word from Calder.
3. **Start from what GitHub has, and end there.** Fetch before you begin. If GitHub went on without you, join the two lines
   the same day, keep what both sides wrote, and push. Never force, never leave a second line for later.
4. **Only two things stop a file:** a key, password or token in it, or instance data in it that the node's rule keeps here.
   Then that one file stays, everything else goes, and one line says which file and why. It is never a reason to hold a branch,
   a repository or a sync.
5. **Never write a restriction that Calder did not give.** "Public, so it needs Calder's word", "local only", "not reviewed",
   "a commit does not authorize a push" are not reasons. If you find such a line, take it out and link this page.
6. **An old history that holds private data** is not pushed and not rewritten: its present content goes out as a new commit on
   top of what GitHub has, and the old line stays here under `archive/`.
7. **Not ours to give away stays out of every public repository.** Bought asset packs, and work of other people without a licence
   that allows it: name them, say where they come from, and let the next person get their own. A private home may hold them, named
   the same way.

Still a decision of Calder's, because each of them is a new act and no update: making a repository public or private, creating
a public repository, a release or a deployment that is not automatic, rewriting or deleting history, spending, and writing to
people outside.

## Instance data: one rule for each node

Each node that keeps data says once, in `.hapa/sync.json`, what may happen to each kind. After that nobody is asked:

```json
{
  "schema": "hapa.sync/v1",
  "node": "hapa-example-node",
  "data": [
    { "kind": "The database of this copy", "paths": ["data/**", "*.sqlite*"], "rule": "stays" },
    { "kind": "Demo decks", "paths": ["demo/**"], "rule": "open" },
    { "kind": "Turns about building Hapa", "paths": ["public/turns/**"], "rule": "cleaned",
      "how": "Shortened to what was asked, decided and built. No keys, home paths, contacts, or people other than Calder." },
    { "kind": "Demo state", "paths": ["snapshots/**"], "rule": "snapshot", "how": "tools/snapshot.mjs", "when": "with a release" }
  ]
}
```

| Rule | Meaning |
| --- | --- |
| `open` | Goes out with the code, as it is |
| `cleaned` | Goes out only in the shortened or cleaned form that `how` describes; the original stays |
| `snapshot` | One chosen state goes out when `when` says so; it does not follow every change |
| `stays` | Never leaves this machine. The sync skips it without a question |

- **No rule yet?** Data stays, code and documentation go. Write the rule when you next work on the node. Do not ask Calder for it:
  propose the obvious one, say it in one line, and Calder changes it if it is wrong.
- Data does not have to be complete or current in public, and may be abbreviated. Code and documentation must be both.
- Keys are always `stays`, in every node, whatever its file says.
- **An older history that has to stay?** Then the folder has no remote, and the node sends a fresh copy after each commit. Say where in the
  same file, `"home": "https://github.com/OWNER/NAME"`, and end each copy's commit with the words “is at COMMIT”, so that the sync can tell
  how far it is.
- An example in use: [the Second Brain](https://github.com/calderwong/hapa-second-brain-node/blob/main/.hapa/sync.json).
- "Stays" is about sending. It never makes a number smaller: see “Nothing is left out of a count without Calder's word” in
  [Hapa Protocol Standards](HAPA_PROTOCOL_STANDARDS.md).

## The sync that runs by itself

`overwatch sync` in the Hapa Overwatch Dashboard shows, for every repository on this Mac, what is on GitHub, what is not, and why.
The dashboard goes round by itself about every half hour while it runs: it fetches, looks for keys and for data, and pushes whatever
is a plain step forward. A branch with a key or with data in it waits, with the reason beside it, until whoever committed it takes that one
file out, the same day. It never forces, never commits in
anybody's folder, never creates a repository or changes who can see one. A line that shares no history with a public repository is
never pushed as it is: once its present content is out (point 6), what comes after goes out by itself, as one commit on top of GitHub's. What it cannot do alone,
two lines that both went on, is listed for whoever works on that node, and not for Calder. `overwatch sync join FOLDER` puts them
together without touching anybody's open files.

**A branch goes home under its own name.** Work on `NAME/what` is pushed as `NAME/what`, even if the branch was made from
`origin/main` and follows it. Into the main line comes only what somebody joins. Why: on January 1, 2027 three trials reached
a main line because their branch followed it. So trying something out on a branch is safe, and it is still saved on GitHub.

It is the net below you, not your way of pushing: push when you commit.

## Calder's words

In the Claude chat with Overwatch, December 25, 2026:

> Application code updates on public repositories should always get those updates. There is a difference between "application
> code" and "data that applications use". Every time we make application code updates, I NEED those to sync without waiting for me to
> trigger that because it keeps creating significant divergences that then need to be cleaned up. Wire that intention into ALL known
> protocols and documentation so we STOP creating needless out of sync problems over and over and over again.

> Application Code and Application Documentation updates SHOULD ALWAYS SYNC WITHOUT NEEDING TO ASK ME EVERY TIME TO DO THAT. And then
> data that is generated by an instance of that application running on my machine, can get protocols per Hapa Node that define what can
> sync without me, or how/if in needs to be cleaned, or denied automatically without asking me.

And about the Second Brain:

> In general, I DO want Hapa Turns that are related to application/node/protocol development available publicly via that method, but
> all second brain data on this instance does NOT need to sync all the time and CAN be abbreviated or cleaned up before it goes public.
