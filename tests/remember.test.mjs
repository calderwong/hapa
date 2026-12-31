// Hapa, (c) 2026 Hapa.ai / Calder Wong. SPDX-License-Identifier: MIT
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { digest, home, mind, next, recall, said, take, wake, walk } from '../bin/remember.mjs';

const tool = fileURLToPath(new URL('../bin/remember.mjs', import.meta.url));
const row = (i, words, more = {}) => JSON.stringify({ type: i % 2 ? 'assistant' : 'user', uuid: `u${i}`, timestamp: `2026-12-31T00:${String(Math.floor(i / 60)).padStart(2, '0')}:${String(i % 60).padStart(2, '0')}Z`, message: { content: i % 2 ? [{ type: 'text', text: words }] : words }, ...more });
const words = (i) => `Message ${i} is about lantern-${i}, and says more than anybody would need, so that a digest can be shorter`;
const fresh = (t, n) => { const d = mkdtempSync(join(tmpdir(), 'remember-')); t.after(() => rmSync(d, { recursive: true, force: true })); const f = join(d, 'talk.jsonl'); writeFileSync(f, Array.from({ length: n }, (_, i) => row(i, words(i))).join('\n')); const h = home(join(d, '.memory')); if (n) take(h, [f]); return { d, f, h }; };
const low = (k) => ({ address: `${k}x`, name: `Lanterns ${k}`, by: 'Lantern', points: [{ says: `One was lantern ${k * 10 + 3}`, to: `${k * 10 + 3}`, cue: `lantern-${k * 10 + 3}` }] });

test('what people and the agent said is taken in once, and nothing else', (t) => {
  const { h, f } = fresh(t, 12); assert.equal(mind(h).said.length, 12); assert.equal(take(h, [f, f]), 0, 'a fork brings the same messages along'); assert.equal(readFileSync(join(h.dir, '.gitignore'), 'utf8'), '*\n');
  for (const x of [{ isMeta: true }, { isSidechain: true }, { isCompactSummary: true }]) assert.equal(said(row(2, 'x', x)), null); assert.equal(said(row(2, '<task-notification>done')), null); assert.equal(said(JSON.stringify({ type: 'user', uuid: 'a', message: { content: [{ type: 'tool_result', content: 'x' }] } })), null); assert.equal(said('no json'), null);
  assert.equal(said(row(2, 'x', { turnOrigin: 'human' })).who, 'person'); assert.equal(said(row(2, 'x', { turnOrigin: 'sdk' })).who, 'command line', 'a program may have asked, so it is not called a person'); assert.equal(said(row(2, 'x', { turnOrigin: 'cron' })), null);
  const k = said(row(2, `my key is ${'sk-'}${'a1b2c3d4'.repeat(4)}`)); assert.doesNotMatch(k.words, /a1b2/); assert.match(k.words, /its words stay out/);
});
test('a digest is refused when a hook does not hold', (t) => {
  const { h } = fresh(t, 25); assert.equal(digest(h, low(1)).n, 0);
  for (const [p, why] of [[{ cue: 'lantern-99' }, /does not stand in 13/], [{ to: '3', cue: 'lantern-3' }, /does not lie in 1x/], [{ cue: ' ' }, /no words to hold on to/]]) assert.throws(() => digest(h, { ...low(1), points: [{ ...low(1).points[0], ...p }] }), why);
  assert.throws(() => digest(h, low(2)), /not full yet/); assert.throws(() => digest(h, { ...low(1), by: '' }), /who read it/); assert.throws(() => digest(h, { ...low(1), name: 'word '.repeat(400) }), /longer than what it stands on/);
});
test('a digest of digests leads down to the words', (t) => {
  const { h } = fresh(t, 105); assert.equal(next(mind(h)), '9x', 'the newest first'); assert.throws(() => digest(h, { address: '0xx', name: 'All', by: 'L', points: [{ says: 'Many', to: '3x', cue: 'Lanterns 3' }] }), /has no digest yet/);
  for (let k = 0; k < 10; k++) digest(h, low(k)); assert.equal(next(mind(h)), '0xx'); digest(h, { address: '0xx', name: 'All lanterns', by: 'Lantern', points: [{ says: 'There were many', to: '3x', cue: 'Lanterns 3' }] }); assert.equal(next(mind(h)), null);
  const m = mind(h); assert.match(recall(m, '0xx').join('\n'), /All lanterns[\s\S]+3x {2}Lanterns 3/); assert.match(recall(m, '3x').join('\n'), /33 agent: Message 33/); assert.match(recall(m, '33').join('\n'), /lantern-33/); assert.match(recall(m, 'LANTERN-77').join('\n'), /^1 messages\n77 agent/);
});
test('the page fits its room, names what is missing, and is empty when there is nothing', (t) => {
  assert.equal(wake(mind(fresh(t, 0).h)), ''); const { h } = fresh(t, 230); for (let k = 5; k < 22; k++) digest(h, low(k)); const m = mind(h);
  for (const room of [2000, 4000, 9000]) { const p = wake(m, { room }); assert.ok(p.length <= room, `${p.length} of ${room}`); assert.match(p, /No digest leads to messages 0 to 49, 220 to 229/); assert.match(p, /229 agent/); } assert.match(wake(m, { forked: true }), /^You were forked, and you are somebody new/);
});
test('surgery shows, and nothing is added to a broken line', (t) => {
  const { h, f } = fresh(t, 12), was = readFileSync(h.said, 'utf8'); writeFileSync(h.said, was.replace('lantern-4', 'lantern-5')); assert.match(walk(h.said).wrong, /entry 4 was changed/); assert.match(wake(mind(h)), /IT DOES NOT HOLD ANY MORE/); writeFileSync(f, row(40, 'new')); assert.throws(() => take(h, [f]), /Nothing was added/);
  writeFileSync(h.said, was.split('\n').filter((_, i) => i !== 4).join('\n')); assert.match(walk(h.said).wrong, /entry 4/);
});
test('as a harness calls it: the page comes out, what is held stands on it, and the memory lies in the project', (t) => {
  const { d, f } = fresh(t, 0), p = join(d, 'project'); mkdirSync(p); writeFileSync(f, [0, 1, 2].map((i) => row(i, words(i))).join('\n')); const run = (args, input = '') => spawnSync(process.execPath, [tool, ...args], { cwd: p, input, encoding: 'utf8' });
  assert.equal(run(['hold', 'We ship on Fridays', '--why', 'the team is awake']).status, 0); const r = run(['hook'], JSON.stringify({ session_id: 's', transcript_path: f, cwd: p, source: 'startup' })); assert.equal(r.status, 0, r.stderr); assert.match(r.stdout, /memory of 3 messages[\s\S]+We ship on Fridays \(why: the team is awake\)[\s\S]+lantern-2/); assert.match(run(['check']).stdout, /Every line holds: 3 messages, 0 digests, 1 things/); assert.equal(run(['hold', 'no reason']).status, 1);
});
