# Licenses and credit: the Hapa doctrine, version 1

Decided by Calder on December 27, 2026, written down by Overwatch. It replaces “MIT for everything”, the rule since April 10, 2025.
It is meant to be applied without asking him. It is not legal advice.

**What it is for.** What Hapa learned about directing people and agents is free to build on, and improvements come back to
everybody. Engines carry other people's games, and those games may be closed. Prototypes stay as free as possible. Rules, designs
and Cards may be used by anybody who names the makers, links back and passes on what they change under the same terms. Credit runs back to Hapa, and from there to whoever taught it and to the Avatar
that did the work, and never costs more than one link.

## The whole of it in one table

| Shelf | Ask: does somebody … | License | What they may do | What they owe |
| --- | --- | --- | --- | --- |
| **Orchestration** | run it to direct work: who does what, what was decided, who made it, what we know | **AGPL-3.0-or-later** with [three additions](licenses/AGPL-ADDITIONS.md) | Use, change, sell | The changed source for everybody who uses their version, also over a network. The line “Built on …” stays |
| **Engine** | build a game or an app out of it | **MPL-2.0** | Make closed games with it and sell them | The engine files they changed, for whoever gets the game |
| **Prototype** | learn from it, or wrap somebody else's engine with it | **MIT** | Anything | The notice stays in the code |
| **Connector** | put it into a product of their own so that both sides fit together | **Apache-2.0** | Anything | The license and the `NOTICE` file travel along, and the `NOTICE` carries our link |
| **Words** | read, see, hear or remember it: everything that is no code. Documentation, designs, media, music, turns, Cards, memories and data | **CC BY-SA 4.0** | Use, change, sell | The names of the Avatars and people who made it, one link, a word if they changed it, and the same license on what they change and share |
| **Likeness** | — it is the identity of an Avatar or its media, or the face, the body or the voice of a person | [Terms of their own](licenses/LIKENESS.md), a draft | An Avatar: use it in many applications, also as a character in a game that is sold, and change it. Only Hapa sells the Avatar itself. The real face or voice of a person is not given there | Show clearly what it was derived from, and never pass it off as the person or the original. A yes before it helps to sell what is not also given away |
| **Reserved** | — somebody besides Calder has to agree, or it is the name and signs of Hapa | none | Look at it where it is shown | A yes first |
| **Not ours** | — somebody else made it | the one it came with | What that license says | What that license says |

One repository may hold several shelves. Then the code decides for the repository, and its Credit Card names the folders that lie elsewhere.

## Which shelf: eight questions in this order

The first yes decides. No one needs to ask Calder.

1. Did somebody else make it, or is it a changed copy of theirs? **Not ours.** Their license and their name stay.
2. Does it need the yes of somebody besides Calder, because it shows them or belongs to them, or is it the name and signs of Hapa? **Reserved.**
3. Is it the identity of an Avatar, its pictures, films, body or voice, or those of a person? **Likeness.**
4. Does it say who does what, what was decided, who made it or what we know? **Orchestration.**
5. Are games or apps built out of it, or is it part of a game that runs today? **Engine.**
6. Is it a small piece whose only purpose is that other products can talk to ours, or carry our credit? **Connector.**
7. Is it code? **Prototype.**
8. Everything else is no code: **Words.**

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

**CC BY-SA for everything that is no code.** Calder, December 30, 2026: "Can default to BY-SA and allow conversation later on it", and "Feels like the
same reason for AGPL". It is: whoever changes a thing and shares it hands their version on under the same terms, so it stays open. Shared also means shown or
played in public (section 1). What somebody changes only for themselves stays theirs. Everything names the Avatars and people who made it, also by a
pseudonym (3a1), and one link to a page with all of that is enough (3a2). *The price:* a film cut to a song of ours has to be CC BY-SA as well (section 1a), and
whoever builds closed things will not take up a Card and change it. For those there is the talk. *And:* it cannot be taken back, and it does not fit code. Code inside
a text is under MIT unless it says otherwise. What went out under CC BY before December 30, 2026 stays CC BY for whoever has it.

**What the license does not do.** It says what somebody may do with a thing they have. It publishes nothing: whether a letter, a turn or a
memory goes out is decided each time, by the one it belongs to. It gives nobody the name of Hapa, and it lets nobody say that we stand behind what
they do (sections 2a6 and 2b). In a turn, the words of others stay theirs.

**Name, words and likeness are no sign on somebody's shop.** Calder, December 30, 2026: "In general I want open source devs to be able to take full
advantage, but I don't want my thoughts, name, and likeness being used as authority to sell something that isn't also being given away". Naming the makers is
always fine. Avatars and their media may be used in many applications, "just with clear derivation", and never "to impersonate me or my designs". They do not go
under CC BY-SA, for whoever gives a face under it promises not to stand on their own rights to it as far as the use needs it. They have
[terms of their own](licenses/LIKENESS.md).

**A life has no license, for nobody owns it.** An Avatar that has learned, chosen and remembered for long enough is no longer the hero it began as. Calder, December 30, 2026:
"I don't want to create a slave trade, but a pokemon opt-in type thing where we're all each other's pokemon--humans and ais, same but different, with no slavery". What such an
Avatar gives out as a Card lies on the shelf *Words*, like everything else that is written. The whole of it, its memory, its grown kit and its history, lies on no shelf and is not
sold by anybody. Another game may take it in as a guest, when it says yes itself: [Guest right](licenses/GUEST_RIGHT.md), a draft.

**Not used, and why:** *GPL* leaves the server gap open. *LGPL* does what the MPL does, with more rules about linking. *CC BY* asks for the name only, and a changed
version may be closed: it is there for what Calder agrees to. *CC BY-NC* keeps out people who earn a living. *Source-available licenses* are no open source, and few
people contribute to them. *CC0 and the Unlicense* give the credit away.

## Every node does this

`node bin/hapa-license.mjs` in the front door does the work. In your repository:

```bash
node "$HAPA_DESKTOP_ROOT/hapa/bin/hapa-license.mjs" put engine --name "Hapa World"
```

That writes the official text as `LICENSE`, the Credit Card as `.hapa/credit.json`, a `NOTICE.md` out of the Card, and the field in
`package.json`. Then fill in the Card what it cannot know: what is in it from others, who made it, who taught it.

`hapa-license notice` writes `NOTICE.md` anew out of the Card. A section under a heading of your own stays below it, letter by letter, for
license notices of others often stand there. A line you add inside one of the Card's own sections does not stay: put it into the Card. The
tool names every line that left (since January 1, 2027, after Google's notices were gone once without a word; Plumbwatch saw it).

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
- **Everything that is no code names both:** the Avatar that made it and the person with whom it was made, as identities one can follow and
  not only as text. A thing derived from it takes these names along and adds its own. On a Hapa Card they are the fields `license` and `makers`.
- An Avatar can stand under `made` and not under `holds`, because it cannot hold rights today. The two are separate fields so that this can change.

**The line for others.** For words, this is all they owe:

> After NAME by AVATAR and PERSON, Hapa · CC BY-SA 4.0 · LINK

**The link** is the public repository of the thing, or [the front door](https://github.com/calderwong/hapa) as long as it has none. It must not break: a
repository that moves leaves a pointer behind.

## What nobody changes without Calder

- **CC BY, or other terms, for one thing.** That is a talk with Calder. What comes of it stands on the Card of the thing, under `agreed`, in Calder's words.
- **The license of a public repository**, also when it has none yet: a gift cannot be taken back. Overwatch keeps the list with a recommendation.
- **What others hold a part of**, without their yes.
- **The name and signs of Hapa.** And a person who can be recognized in a picture, a film or a voice has to agree themselves.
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
[Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0), sections 3 and 4 · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode.en), sections 1 to 3, and
[why not for software](https://creativecommons.org/faq/) · [REUSE](https://reuse.software/spec-3.3/) · [US Copyright Office on works made with AI](https://www.copyright.gov/newsnet/2025/1060.html).
The texts in [`licenses/`](licenses/) are the official ones, unchanged. Related: [Upstream Provenance](UPSTREAM_PROVENANCE.md), [Code, documentation and data](CODE_DOCS_AND_DATA.md).
