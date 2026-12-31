#!/usr/bin/env node
// Hapa, (c) 2026 Hapa.ai / Calder Wong. SPDX-License-Identifier: MIT
// A memory an agent can walk down, in one file and with nothing to install. How it works and why: docs/TEACH_AN_AGENT_TO_REMEMBER.md
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ME = `node "${fileURLToPath(import.meta.url)}"`, sha = (t) => createHash('sha256').update(t).digest('hex'), flat = (t) => String(t).replace(/\s+/g, ' ').trim();
const read = (f) => { try { return readFileSync(f, 'utf8'); } catch { return ''; } }, cut = (t, n) => (t.length > n ? `${t.slice(0, n - 1)}…` : t);

// 1. A line that is only added to. Each entry carries the seal of the one before it, so a change in the middle shows.
const seal = ({ seal: _, ...e }) => sha(JSON.stringify(e));
export function walk(file) { const all = []; for (const row of read(file).split('\n').filter(Boolean)) { let e; try { e = JSON.parse(row); } catch { return { all, wrong: `entry ${all.length} cannot be read` }; } if (seal(e) !== e.seal || e.n !== all.length || e.prev !== (all.at(-1)?.seal ?? null)) return { all, wrong: `entry ${all.length} was changed, or one before it is missing` }; all.push(e); } return { all, wrong: null }; }
export function add(file, news) { const { all, wrong } = walk(file); if (wrong) throw new Error(`${file}: ${wrong}. Nothing was added.`); let last = all.at(-1), out = ''; for (const x of news) { const e = { n: last ? last.n + 1 : 0, prev: last?.seal ?? null, ...x }; e.seal = seal(e); out += `${JSON.stringify(e)}\n`; last = e; } if (out) appendFileSync(file, out, { mode: 0o600 }); return last; }

/** The folder of one memory. It keeps itself out of Git, for it holds what people said. */
export function home(dir) { mkdirSync(dir, { recursive: true, mode: 0o700 }); if (!existsSync(join(dir, '.gitignore'))) writeFileSync(join(dir, '.gitignore'), '*\n'); return { dir, said: join(dir, 'said.ndjson'), digests: join(dir, 'digests.ndjson'), holds: join(dir, 'holds.ndjson') }; }

// 2. What was said, word for word. Not what was thought or run, and never a key.
const KEY = /-----BEGIN [A-Z ]*PRIVATE KEY|\b(?:sk|rk|pk)[-_][\w-]{20,}|\bgh[pousr]_\w{20,}|\bgithub_pat_\w{20,}|\bAKIA[0-9A-Z]{16}|\bxox[abprs]-[\w-]{10,}|\bAIza[\w-]{30,}/;
const PROGRAM = /^(?:<(?:task-notification|command-name|local-command|bash-|system-reminder)|\[Request interrupted|This session is being continued|Caveat: The messages below)/;
/** One row of a conversation as Claude Code keeps it. For another harness, this is the only function to write anew. */
export function said(row) {
  let d; try { d = JSON.parse(row); } catch { return null; } if (!d?.uuid || !['user', 'assistant'].includes(d.type) || d.isSidechain || d.isMeta || d.isCompactSummary || d.message?.model === '<synthetic>') return null;
  const from = d.turnOrigin || d.origin?.kind || 'human'; if (d.type === 'user' && !['human', 'sdk'].includes(from)) return null; const c = d.message?.content; if (Array.isArray(c) && c.some((x) => x.type === 'tool_result')) return null;
  const words = (typeof c === 'string' ? c : (c || []).filter((x) => x.type === 'text').map((x) => x.text).join('\n')).replace(/<system-reminder>[\s\S]*?<\/system-reminder>/g, '').trim(); if (!words || PROGRAM.test(words)) return null;
  return { id: d.uuid, at: d.timestamp, who: d.type === 'assistant' ? 'agent' : from === 'sdk' ? 'command line' : 'person', sha256: sha(words), words: KEY.test(words) ? '(there is a key in this message, so its words stay out)' : words };
}
/** Takes in what is new. A fork brings the same messages along with the same ids, so nothing comes in twice. */
export function take(h, files) {
  const lock = join(h.dir, 'busy'); try { mkdirSync(lock); } catch { try { if (Date.now() - statSync(lock).mtimeMs < 60000) return 0; } catch { return 0; } }
  try { const has = new Set(walk(h.said).all.map((e) => e.id)), news = []; for (const f of files) for (const row of read(f).split('\n')) { const m = said(row); if (m && !has.has(m.id)) { has.add(m.id); news.push(m); } } news.sort((a, b) => String(a.at).localeCompare(String(b.at))); add(h.said, news); return news.length; } finally { try { rmdirSync(lock); } catch { /* somebody else has cleaned up */ } }
}

// 3. Digests with hooks. The address is the number of a message with its end cut off: 425x holds 4250 to 4259, 42xx holds 420x to 429x.
export const span = (a) => { const [, d, x] = /^(\d+)(x*)$/.exec(a) || []; if (d === undefined) throw new Error(`${a} is no address. 42 is a message, 4x are ten, 4xx a hundred`); const size = 10 ** x.length; return { from: Number(d) * size, to: Number(d) * size + size - 1, level: x.length }; };
const says = (d) => `${d.name}. ${d.points.map((p) => `${p.says} [${p.to}]`).join(' ')}`;
export function mind(h) { const s = walk(h.said), d = walk(h.digests), held = walk(h.holds), at = new Map(d.all.map((x) => [x.address, x])); return { said: s.all, digests: at, holds: held.all, wrong: [['said', s], ['digests', d], ['holds', held]].filter(([, l]) => l.wrong).map(([n, l]) => `${n}: ${l.wrong}`) }; }
/** What stands at a place, and the only things a hook may hold on to. */
const place = (m, a) => (a.endsWith('x') ? (m.digests.has(a) ? says(m.digests.get(a)) : null) : m.said[Number(a)]?.words ?? null);
export function digest(h, { address, name, points, by }) {
  const m = mind(h), { from, to, level } = span(address); if (m.wrong.length) throw new Error(m.wrong.join('. ')); if (!level) throw new Error('A digest stands on ten messages or more'); if (!name || !points?.length || !by) throw new Error('It takes a name, points, and `by`: who read it');
  if (to >= m.said.length) throw new Error(`${address} is not full yet`); let under = 0;
  if (level === 1) for (let i = from; i <= to; i++) under += m.said[i].words.length; else for (let i = 0; i < 10; i++) { const c = `${from / 10 ** (level - 1) + i}${'x'.repeat(level - 1)}`; if (!m.digests.has(c)) throw new Error(`${c} has no digest yet, and ${address} stands on it`); under += place(m, c).length; }
  for (const p of points) { const t = String(p.to), s = span(t); if (s.level >= level || s.from < from || s.to > to) throw new Error(`${t} does not lie in ${address}`); const there = place(m, t); if (!flat(p.cue || '')) throw new Error(`“${p.says}” has no words to hold on to`); if (!there || !flat(there).includes(flat(p.cue))) throw new Error(`“${p.cue}” does not stand in ${t}`); }
  const d = { address, name, points: points.map((p) => ({ says: p.says, to: String(p.to), cue: p.cue })), by, at: new Date().toISOString() }; if (says(d).length >= under) throw new Error('It is longer than what it stands on'); return add(h.digests, [d]);
}
/** The next stretch to read, the newest first, and a level higher as soon as ten are there. */
export function next(m) { const n = m.said.length; for (let k = Math.floor(n / 10) - 1; k >= 0; k--) { if (!m.digests.has(`${k}x`)) return `${k}x`; } for (let l = 2; 10 ** l <= n; l++) for (let k = Math.floor(n / 10 ** l) - 1; k >= 0; k--) { const a = `${k}${'x'.repeat(l)}`; if (!m.digests.has(a)) return a; } return null; }
const gaps = (m) => { const out = []; for (let k = 0; k * 10 < m.said.length; k++) if (!m.digests.has(`${k}x`)) { const to = Math.min(k * 10 + 9, m.said.length - 1); if (out.at(-1)?.to === k * 10 - 1) out.at(-1).to = to; else out.push({ from: k * 10, to }); } return out; };
export function recall(m, what) {
  if (/^\d+x*$/.test(what)) { const { from, to, level } = span(what), own = m.digests.get(what), out = own ? [`${what}  ${says(own)}`, `   read by ${own.by}`] : []; if (!level) return [`${from} ${m.said[from]?.who}, ${m.said[from]?.at}`, m.said[from]?.words ?? 'There is no such message']; if (level === 1) for (let i = from; i <= to && m.said[i]; i++) out.push(`${i} ${m.said[i].who}: ${cut(flat(m.said[i].words), 300)}`); else for (let i = 0; i < 10; i++) { const c = `${from / 10 ** (level - 1) + i}${'x'.repeat(level - 1)}`; if (span(c).from < m.said.length) out.push(m.digests.has(c) ? `${c}  ${says(m.digests.get(c))}` : `${c}  no digest yet`); } return out; }
  const w = what.toLowerCase(), hit = m.said.filter((e) => e.words.toLowerCase().includes(w)); return [`${hit.length} messages`, ...hit.slice(-12).reverse().map((e) => { const i = e.words.toLowerCase().indexOf(w); return `${e.n} ${e.who}: ${flat(e.words.slice(Math.max(0, i - 80), i + 160))}`; })];
}

// 4. The page to read first. It fits its room, and it says what is missing.
export function wake(m, { room = 9000, forked = false } = {}) {
  if (!m.said.length && !m.holds.length) return ''; const open = gaps(m), top = [...m.digests.values()].filter((d) => { const l = span(d.address).level, { from } = span(d.address); return !m.digests.has(`${Math.floor(from / 10 ** (l + 1))}${'x'.repeat(l + 1)}`) || from >= m.said.length - 100; }).sort((a, b) => span(b.address).from - span(a.address).from || span(a.address).level - span(b.address).level);
  const head = [...(forked ? ['You were forked, and you are somebody new. What follows was lived before you, and you brought it along.'] : []), `This is a memory of ${m.said.length} messages. This page is the map, and what was said is the record.`, `Go down: ${ME} recall 12x, then recall 123. Look for words: ${ME} recall "words"`, ...(m.wrong.length ? [`IT DOES NOT HOLD ANY MORE. ${m.wrong.join('. ')}. Tell your person, and decide nothing that lasts.`] : []), ...(m.holds.length ? ['', 'What you hold to:', ...m.holds.map((e) => `- ${e.says} (why: ${e.why})`)] : [])];
  const foot = open.length ? ['', `No digest leads to messages ${open.slice(-6).map((g) => `${g.from} to ${g.to}`).join(', ')}${open.length > 6 ? ` and ${open.length - 6} older stretches` : ''}. The words are there. When there is time to spare: ${ME} next`] : [];
  let left = room - [...head, ...foot].join('\n').length - 80; const last = [], map = []; let r = Math.floor(left * (top.length ? 0.35 : 1)); left -= r;
  for (const e of m.said.slice(-12).reverse()) { const s = `${e.n} ${e.who}: ${cut(flat(e.words), 400)}`; if (s.length + 1 > r) break; last.unshift(s); r -= s.length + 1; } left += r;
  for (const d of top) { const s = `${d.address}  ${says(d)}`; if (s.length + 1 > left) break; map.push(s); left -= s.length + 1; }
  return [...head, ...(map.length ? ['', 'What happened, the newest first:', ...map, ...(map.length < top.length ? [`and ${top.length - map.length} more`] : [])] : []), ...foot, ...(last.length ? ['', 'The last messages:', ...last] : [])].join('\n');
}
const TASK = (a) => `Read ${a} below and write its digest. Then hand it over: ${ME} digest < FILE\n{"address": "${a}", "name": "at most eight words", "by": "who you are", "points": [{"says": "one short sentence", "to": "the number or address it comes from", "cue": "a few words copied letter for letter from there"}]}\nSay who said what: a person's words are not the agent's. What does not matter is left out.\n`;

async function main([act = 'help', ...rest]) {
  const flag = (n) => { const i = rest.indexOf(`--${n}`); return i < 0 ? null : rest.splice(i, 2)[1]; }, dir = flag('dir'), why = flag('why'), here = (cwd) => home(resolve(dir || process.env.REMEMBER_DIR || join(cwd, '.memory'))), stdin = () => readFileSync(0, 'utf8'), say = (x) => console.log([].concat(x).join('\n'));
  if (act === 'hook') { const p = JSON.parse(stdin()), h = here(p.cwd || process.cwd()), t = p.transcript_path; if (t && existsSync(dirname(t))) take(h, readdirSync(dirname(t)).filter((f) => f.endsWith('.jsonl')).map((f) => join(dirname(t), f))); const page = wake(mind(h), { forked: p.source === 'fork' }); if (page) say(page); return; }
  const h = act === 'help' ? null : here(process.cwd()), m = h && mind(h);
  if (act === 'take') return say(`${take(h, rest)} new messages`); if (act === 'wake') return say(wake(m) || 'Nothing is remembered yet'); if (act === 'recall') return say(recall(m, rest.join(' ')));
  if (act === 'hold') { if (!rest[0] || !why) throw new Error('hold "what" --why "why"'); return say(`Kept as entry ${add(h.holds, [{ says: rest.join(' '), why, at: new Date().toISOString() }]).n}`); }
  if (act === 'digest') { const d = digest(h, JSON.parse(stdin())); return say(`${d.address} is kept. Every hook holds.`); }
  if (act === 'next') { const a = next(m); if (!a) return say('Everything that is full has its digest'); const { from, to, level } = span(a); return say([TASK(a), ...(level === 1 ? m.said.slice(from, to + 1).map((e) => `[${e.n}] ${e.who}: ${cut(e.words, 4000)}`) : recall(m, a))]); }
  if (act === 'check') { say(m.wrong.length ? m.wrong : `Every line holds: ${m.said.length} messages, ${m.digests.size} digests, ${m.holds.length} things you hold to`); process.exitCode = m.wrong.length ? 1 : 0; return; }
  say(['remember.mjs hook                      for a harness: takes in what is new and prints the page to read first', '             take FILE.jsonl …        takes in conversations by hand', '             wake | recall 12x | recall "words"', '             next | digest < FILE     the next stretch to read, and its digest', '             hold "what" --why "why"  what always stands on the page', '             check                    does every line still hold', '', 'The memory lies in .memory of this folder, or in --dir FOLDER.']);
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2)).catch((e) => { console.error(e.message); process.exitCode = 1; });
