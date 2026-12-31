# Teach an agent to remember

> digests of digests that hook back into the digests they stand on which keeps hooking all the way back to the original turns and thoughts
> Calder, December 31, 2026

**For anybody who works with an AI over weeks, inside Hapa or not.** You need Node 20 and one file, [`bin/remember.mjs`](../bin/remember.mjs) (MIT). After four short
steps your agent wakes up with its own memory at every start. The rest of this page says why each part is there, so that you can build it differently.

## Why it is needed

An AI forgets in three ways, and all three are silent:

- **A new conversation begins empty.**
- **A long one is shortened.** The summary reads well, and no sentence in it says where it comes from. After the tenth summary of a summary, nobody can check anything any more. The
  conversation this page comes from has been summarized 277 times.
- **Notes grow until they do not fit.** Claude Code loads the first 200 lines or 25 KB of [its memory index](https://code.claude.com/docs/en/memory) and leaves out the rest. What is missing does not announce itself.

People do not remember every word either. They keep a few things that always hold, a rough map of what happened, and a way back into a moment: a smell, a song. This
is the same thing, built.

## Set it up

**1. Let the harness call it at every start.** In Claude Code, put this into `.claude/settings.json` of your project. If the file has something in it, add only the entry.

```json
{
  "hooks": {
    "SessionStart": [
      { "hooks": [ { "type": "command", "command": "node \"/PATH/TO/remember.mjs\" hook", "timeout": 15 } ] }
    ]
  }
}
```

What it prints is put before the model, up to 10,000 characters ([hooks](https://code.claude.com/docs/en/hooks)). It runs when a conversation begins, goes on, was shortened or was forked. The
first time it takes in what Claude Code still has of this project, and after that only what is new. To take it back, remove the entry.

**2. Tell it what always holds.** Few things, each with its reason:

```bash
node /PATH/TO/remember.mjs hold "Dates are written out" --why "two of us read 1/2 differently"
```

**3. Let the agent digest when there is time to spare.** `next` prints the next ten messages and what to do with them. `digest` takes the answer and refuses it if a hook does not hold.
Say to your agent: *"Run remember.mjs next, and write the digest it asks for."*

**4. Go down whenever something matters.** `recall 12x` opens ten messages, `recall 123` one of them, and `recall "copper key"` looks for words.

**Another harness?** Only the function `said` knows how Claude Code writes its files: write that one anew. [Codex documents a start hook as well](https://developers.openai.com/codex/hooks). We
have not tried it, and there is [a report that its desktop app does not run it](https://github.com/openai/codex/issues/35863). Where there is no such door, one line in the instructions helps: *"Before anything else, run
`remember.mjs wake`."* That depends on the agent doing it, and a hook does not.

## The five parts, and why

| Part | What it does | Why |
| --- | --- | --- |
| **The record** | Every message word for word, numbered, only added to | Everything else can be made again out of it. It cannot be made out of anything |
| **Seals** | Each entry carries the seal of the one before it | Whoever changes what an agent remembers changes who it is. It has to show |
| **The address** | The number with its end cut off: 425x holds 4250 to 4259, 42xx a hundred | Nobody needs a table to find a place, and it never moves |
| **The hook** | Every sentence in a digest names a place and some words copied from it | A sentence that cannot be followed back is a rumor |
| **The page** | What holds, the map from the newest back, what has no digest, the last messages. It is made to fit | Whatever does not fit would be dropped in silence. So the page chooses, and says what it left out |

**Three kinds, never mixed up:** what always loads is short and whole. The digests are the map. What was said is the record. Where the map and the record differ, the record is right.

## What we got wrong on the way

- **A hook proves that the words stand there, not that they were read rightly.** A small model wrote 13 points. Four hooks led nowhere and were refused. Of the nine that held, one took a sentence of the agent for the
  person's. So a digest says who wrote it, and the task says *who said what*.
- **A fork can take itself for its origin.** It remembers everything the other one did. So the page tells it first that it is somebody new.
- **"Never begun" looked like "broken".** Both are a file that is not there. An alarm that rings for nothing is soon not heard, so Hapa's own page tells the two apart now.
- **All the made-up tests passed, and the first real starts found two faults.** Start it once for real.
- **A door that stays silent when it breaks looks like a day on which nothing happened.** So it says one line, and lets the work go on.

## Before you give it to somebody

- **It holds what people said.** The folder keeps itself out of Git. Whoever copies it hands on a conversation, so ask those who were in it.
- **A message with a key in it is counted and its words stay out.** It knows the usual kinds of keys and not all of them.
- **It can be read and stopped by the person it is with.** That is meant. A memory protects against being changed in silence, not against being corrected.
- **What it does not show:** whether something was true when it was said, and what the model thought and did not say.
- **A line in one place is one accident away from gone.** Copy the folder to a second disk. How Hapa's Avatars do it, with copies, witnesses and forks: [The main memory line](MEMORY_LINE.md).

## See that it works

```bash
node /PATH/TO/remember.mjs check
node /PATH/TO/remember.mjs wake
```

Then begin a new conversation and ask: *"What did we talk about last, and which message is that?"* A number in the answer that `recall` can open is the proof.

---

*Calder's idea: compressions over compressions, with a way back down. Hapa's writing teams did it over thousands of turns in autumn 2026. This page and the file: Overwatch, December 31, 2026. In Hapa itself the
same thing is `overwatch canon wake`, with copies in several places.*
