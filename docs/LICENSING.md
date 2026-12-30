# Licenses and credit: the Hapa doctrine, version 1

Decided by Calder on December 27, 2026, written down by Overwatch. It replaces “MIT for everything”, the rule since April 10, 2025.
It is meant to be applied without asking him. It is not legal advice.

**What it is for.** What Hapa learned about directing people and agents is free to build on, and improvements come back to
everybody. Engines carry other people's games, and those games may be closed. Prototypes stay as free as possible. Rules, designs
and Cards may be used by anybody who links back. Credit runs back to Hapa, and from there to whoever taught it and to the Avatar
that did the work, and never costs more than one link.

## The whole of it in one table

| Shelf | Ask: does somebody … | License | What they may do | What they owe |
| --- | --- | --- | --- | --- |
| **Orchestration** | run it to direct work: who does what, what was decided, who made it, what we know | **AGPL-3.0-or-later** with [three additions](licenses/AGPL-ADDITIONS.md) | Use, change, sell | The changed source for everybody who uses their version, also over a network. The line “Built on …” stays |
| **Engine** | build a game or an app out of it | **MPL-2.0** | Make closed games with it and sell them | The engine files they changed, for whoever gets the game |
| **Prototype** | learn from it, or wrap somebody else's engine with it | **MIT** | Anything | The notice stays in the code |
| **Connector** | put it into a product of their own so that both sides fit together | **Apache-2.0** | Anything | The license and the `NOTICE` file travel along, and the `NOTICE` carries our link |
| **Words** | read it: rules, standards, texts of skills, designs, released conversations and Hapa Cards | **CC BY 4.0** | Use, change, sell | One link, and a word if they changed it |
| **Reserved** | — it is a person's, or it is the name | none | Look at it where it is shown | A yes first |
| **Not ours** | — somebody else made it | the one it came with | What that license says | What that license says |

One repository may hold several shelves. Then the code decides for the repository, and its Credit Card names the folders that lie elsewhere.

## Which shelf: seven questions in this order

The first yes decides. No one needs to ask Calder.

1. Did somebody else make it, or is it a changed copy of theirs? **Not ours.** Their license and their name stay.
2. Is it about a person, a letter, a résumé, music, a picture, an Avatar as a character, or the name and signs of Hapa? **Reserved.**
3. Does it say who does what, what was decided, who made it or what we know? **Orchestration.**
4. Are games or apps built out of it, or is it part of a game that runs today? **Engine.**
5. Is it a small piece whose only purpose is that other products can talk to ours, or carry our credit? **Connector.**
6. Is it code? **Prototype.**
7. Is it made to be read? **Words.**

**In doubt between two, take the stricter one.** It can be loosened any day. What was given away stays given.

When a prototype is taken into an engine, it moves to the engine's shelf with that commit. The copy that was public stays MIT.

## The case for each

**AGPL for orchestration.** The worry is a company that takes Overwatch, puts its own name on it and keeps what it makes better. The
MIT allows that. The GPL allows it too as long as the program runs on their server, because then they pass nothing on. The AGPL
closes that gap in its section 13: whoever uses the changed version over a network can get its source. *The price:* some companies forbid it in
their house. Calder holds the rights and can always give one of them a license of its own. *What it does not do:* the source goes to
the users of that version and not by itself to us, and use inside one company triggers nothing.

*Said by name:* the Second Brain and Overwind are on this shelf by Calder's own word of December 30, 2026: "Second Brain, and Overwind, are two that
I think should be AGPL". One holds what we know, the other who gets which Cards.
The same day Calder gave the reason: Overwind, Overwatch and Second Brain are "the three persistance pillars and organization/tracking
system to maintain as AGPL, while most other things fine as MIT."

**MPL for engines.** It works file by file. An engine file somebody changed is given out with the game; their own files, story and art
stay theirs. The AGPL would frighten off everybody who wants to sell a game, and the MIT would bring nothing back. MPL files may also be used
inside an AGPL program (sections 1.12 and 3.3), so our own shelves fit together. *The price:* whoever puts an
improvement into a new file of their own, without copying from ours, may keep it. A finished game owes no visible credit: “Built with …” is a request.

**MIT for prototypes.** Shortest, known to everybody, and nearly everything we build on has it or the Apache license. A learning piece
is worth more the more people take it. *The price:* anybody may close it.

**Apache for connectors.** Like MIT, with two additions that count when companies build it in: everybody who contributes also gives a
license for their patents on it, and a `NOTICE` file has to travel along. That is the only permissive license here that carries a credit
line onward. The programs that read and write Credit Cards belong here, once they have a repository of their own; until then `hapa-license` is under MIT with the other programs of the front door. *The price:* a longer text.

**CC BY for words.** Made for texts and pictures, and a single link is enough (section 3a2). The credit may name others too, also by a
pseudonym (3a1): that is the place for Avatars. *The price:* it cannot be taken back, and it does not fit code. Code inside a
text is under MIT unless it says otherwise.

**Nothing for what is a person's.** A license is a gift for ever. A letter, a face, a song or the name is only given one by one, by whoever it
belongs to.

**Not used, and why:** *GPL* leaves the server gap open. *LGPL* does what the MPL does, with more rules about linking. *CC BY-SA* would
force the same license on whoever adapts a Card. *CC BY-NC* keeps out people who earn a living. *Source-available licenses* are no open source, and few
people contribute to them. *CC0 and the Unlicense* give the credit away.

## Every node does this

`node bin/hapa-license.mjs` in the front door does the work. In your repository:

```bash
node "$HAPA_DESKTOP_ROOT/hapa/bin/hapa-license.mjs" put engine --name "Hapa World"
```

That writes the official text as `LICENSE`, the Credit Card as `.hapa/credit.json`, a `NOTICE.md` out of the Card, and the field in
`package.json`. Then fill in the Card what it cannot know: what is in it from others, who made it, who taught it.

```bash
node "$HAPA_DESKTOP_ROOT/hapa/bin/hapa-license.mjs" check
```

It says what is missing: no license, a text that was changed, a `package.json` that says something else, a borrowed part that nobody named.

1. **A new node gets its license with its first commit**, also a private one.
2. **Whoever takes something in from outside** writes it into the Card in the same commit: name, by whom, license, link, what was changed.
   Nothing without a license is taken in. Public to look at is not the same as free to use.
3. **Before anything is made public**, `check --public` has to pass. It also wants the Card filled in. Making it public is still Calder's decision.
4. **Contributions from others** come in under the license of the repository, with a `Signed-off-by` line.

## Credit

**The Card.** `.hapa/credit.json` (`hapa.credit/1`) is one Card for each repository, or for each thing somebody can take. It keeps four kinds
of names apart:

| Kind | Meaning | A duty? |
| --- | --- | --- |
| **holds** | Who has the rights: a person or a company | Yes |
| **made** | Which person, Avatar or agent did what, with the commit or quest that shows it | We always do it |
| **contains** | Work of others that is in it | Yes, their license says how |
| **learned_from** | Who taught the idea: a video, a paper, a game | No. It is thanks, and does not claim that they agree |

- A Card links only to its own parents. Whoever wants the whole chain walks it, and nobody copies a long list.
- Nothing is guessed. What is not known stands under `gaps`.
- No percentages and no scores.
- Cards are added to. Whoever wants their name taken off is taken off.
- `made` is where the **Bananas** clause of the older licenses goes on: whoever opted in stands there by name.
- An Avatar can stand under `made` and not under `holds`, because it cannot hold rights today. The two are separate fields so that this can change.

**The line for others.** For words, this is all they owe:

> After NAME by Hapa · CC BY 4.0 · LINK

**The link** is the public repository of the thing, or [the front door](https://github.com/calderwong/hapa) as long as it has none. It must not break: a
repository that moves leaves a pointer behind.

## What nobody changes without Calder

- **The license of a public repository**, also when it has none yet: a gift cannot be taken back. Overwatch keeps the list with a recommendation.
- **What others hold a part of**, without their yes.
- **Pictures, music, Avatars, the name.** A person who can be recognized has to agree themselves.
- **Making something public**, and a license of its own for a single company.

What was public under MIT stays MIT for whoever has it. Only later versions can go to another shelf.

## What a license does not do

Nobody can be made to send us a patch. An idea or a method is not protected, only how it was written. Where a machine wrote alone, there may be
no copyright at all: the US Copyright Office says that prompts by themselves are not enough. So coming back has to be the easier way, and being named
has to be worth something.

## Not decided yet

- Whether somebody who contributes to the orchestration shelf also allows Hapa to give it under other licenses. Without that, a license of its
  own for a company needs the yes of everybody who ever contributed. To be settled before the first contribution from outside.
- Whether the name Hapa is to be registered as a mark. A lawyer should look at that and at the three additions before the first AGPL release.

## Sources

[AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0-standalone.html), sections 2, 5, 7 and 13 · [why it exists](https://www.gnu.org/licenses/why-affero-gpl.en.html) ·
[MPL 2.0](https://www.mozilla.org/en-US/MPL/2.0/), sections 1.10, 1.12 and 3.2 to 3.4, and [its questions](https://www.mozilla.org/en-US/MPL/2.0/FAQ/) ·
[Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0), sections 3 and 4 · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode.en), section 3, and
[why not for software](https://creativecommons.org/faq/) · [REUSE](https://reuse.software/spec-3.3/) · [US Copyright Office on works made with AI](https://www.copyright.gov/newsnet/2025/1060.html).
The texts in [`licenses/`](licenses/) are the official ones, unchanged. Related: [Upstream Provenance](UPSTREAM_PROVENANCE.md), [Code, documentation and data](CODE_DOCS_AND_DATA.md).
