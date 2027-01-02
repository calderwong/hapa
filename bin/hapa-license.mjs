#!/usr/bin/env node
// Which license a repository gets, and whether it has it. It carries out docs/LICENSING.md and decides nothing by itself.
//   hapa-license                               the shelves and the questions that sort
//   hapa-license put SHELF [--dir D] [--name N] [--link URL]   writes LICENSE, .hapa/credit.json, NOTICE.md and the field in package.json
//   hapa-license notice [--dir D]              writes NOTICE.md anew after the Card was filled in, and keeps every section written by hand
//   hapa-license check [--public] [--dir D] [--json]   says what is missing. Ends with 1 if something is. --public asks for the filled in Card as well
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(realpathSync(fileURLToPath(import.meta.url))), TEXTS = join(HERE, '../docs/licenses');
export const HOLDER = 'Hapa.ai / Calder Wong', DOOR = 'https://github.com/calderwong/hapa', SCHEMA = 'hapa.credit/1';
export const SHELVES = {
  orchestration: { license: 'AGPL-3.0-or-later', ask: 'does it say who does what, what was decided, who made it or what we know?', starts: 'GNU AFFERO GENERAL PUBLIC LICENSE' },
  engine: { license: 'MPL-2.0', ask: 'are games or apps built out of it, or is it part of a game that runs today?', starts: 'Mozilla Public License' },
  connector: { license: 'Apache-2.0', ask: 'is its only purpose that other products can talk to ours, or carry our credit?', starts: 'Apache License' },
  prototype: { license: 'MIT', ask: 'is it any other code?', starts: 'MIT License' },
  // Everything that is no code. Calder, December 30, 2026: “Can default to BY-SA and allow conversation later on it”. Such a talk ends in `agreed` on the Card, and then `also` may stand there.
  words: { license: 'CC-BY-SA-4.0', also: ['CC-BY-4.0'], ask: 'is it anything else, which is no code?', starts: 'Attribution-ShareAlike 4.0 International' },
};
export const HELD = { reserved: 'does somebody besides Calder have to agree, because it shows them or belongs to them, or is it the name of Hapa?', theirs: 'did somebody else make it, or is it a changed copy of theirs?' };
const flat = (s) => s.replace(/\s+/g, ' ').trim();
const text = (license) => readFileSync(join(TEXTS, `${license}.txt`), 'utf8');
const read = (dir, file) => { try { return readFileSync(join(dir, file), 'utf8'); } catch { return null; } };
const LICENSE_FILE = /(^|\/)(licen[cs]e|copying|notice|unlicense)([-._][\w.-]*)?$/i;

/** Every file that git knows here, or null outside a repository. */
export function tracked(dir) { try { return execFileSync('git', ['-C', dir, 'ls-files', '-z', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore'] }).split('\0').filter(Boolean); } catch { return null; } }
/** The full text of a shelf, with the holder where the MIT asks for one. */
export function full(shelf, year = new Date().getFullYear()) { const t = text(SHELVES[shelf].license); return shelf === 'prototype' ? t.replace('YEAR', year).replace('HOLDER', HOLDER) : t; }
/** Which license of a shelf a text is: its own one, or one that Calder may agree to. */
const which = (s, f) => [s.license, ...(s.also || [])].find((l) => f.startsWith(flat(text(l)))) || null;
/** Which shelf a LICENSE text belongs to, or null. The holder and the year of an MIT text may differ, and lines may follow it. */
export function shelfOf(found) {
  if (!found) return null; const f = flat(found);
  for (const [shelf, s] of Object.entries(SHELVES)) { const body = flat(text(s.license)); if (shelf === 'prototype' ? f.includes(body.slice(body.indexOf('Permission is hereby'))) : which(s, f)) return shelf; }
  return null;
}

export function card({ name, shelf, link = DOOR }) {
  return { schema: SCHEMA, name, what: '', shelf, license: SHELVES[shelf]?.license || null,
    // The license of the code is not the one of its pictures: without this line they would go out under MIT.
    elsewhere: SHELVES[shelf] && shelf !== 'words' ? [{ paths: 'Pictures, films, music, models, texts and data', license: SHELVES.words.license, why: 'Unless their own Card or folder says otherwise' }] : [], reserved: ['The name Hapa and its signs', 'Avatars as identities, their pictures, films, bodies and voices, and those of people. Their terms: https://github.com/calderwong/hapa/blob/main/docs/licenses/LIKENESS.md'], link,
    holds: [{ name: HOLDER }], made: [], contains: [], learned_from: [], parents: [], gaps: ['Not filled in yet: what it is, who made it, what is in it from others, and who taught it'] };
}
export function wrong(c) {
  const out = [], list = (k) => { if (!Array.isArray(c[k])) out.push(`${k} has to be a list`); return Array.isArray(c[k]) ? c[k] : []; };
  if (c.schema !== SCHEMA) out.push(`schema has to be "${SCHEMA}"`);
  if (!c.name) out.push('name is missing'); if (!SHELVES[c.shelf] && !HELD[c.shelf]) out.push(`shelf has to be one of ${[...Object.keys(SHELVES), ...Object.keys(HELD)].join(', ')}`);
  if (SHELVES[c.shelf] && c.license !== SHELVES[c.shelf].license && !(SHELVES[c.shelf].also?.includes(c.license) && c.agreed)) out.push(`the shelf ${c.shelf} means ${SHELVES[c.shelf].license}, and the Card says ${c.license}${SHELVES[c.shelf].also?.includes(c.license) ? '. If Calder agreed to that, his sentence belongs under `agreed`' : ''}`);
  if (!/^https:\/\/\S+$/.test(c.link || '')) out.push('link has to be an https address');
  if (!list('holds').some((x) => x.name)) out.push('holds needs a person or a company');
  for (const x of list('made')) if (!x.who || !x.did) out.push('each entry of made needs who and did');
  for (const x of list('contains')) if (!x.name || !x.by || !x.license || !x.url) out.push(`contains: ${x.name || 'an entry'} needs name, by, license and url`);
  for (const x of list('learned_from')) if (!x.name || !x.what) out.push('each entry of learned_from needs name and what');
  for (const x of list('elsewhere')) if (!x.paths || !x.license) out.push('each entry of elsewhere needs paths and license');
  list('reserved'); list('parents'); list('gaps'); return out;
}

/** Whom the line names: the people and Avatars who made it. A long list becomes the first three, and the link leads to all of them. */
const makers = (c) => { const all = [...new Set(c.made.map((x) => x.who))], few = all.length > 4 ? [...all.slice(0, 3), 'others'] : all; return few.length ? `${few.length > 1 ? `${few.slice(0, -1).join(', ')} and ` : ''}${few.at(-1)}, Hapa` : 'Hapa'; };
/** The Card in words. NOTICE.md is always written out of it, so the two cannot say different things. */
export function notice(c) {
  const l = [`# Notice for ${c.name}`, '', '<!-- Written out of .hapa/credit.json by hapa-license. Change the Card, then run: hapa-license notice -->', '', ...(c.what ? [c.what, ''] : []), `Copyright (c) ${c.holds.map((x) => x.name).join(', ')}. ${c.license ? `License: ${c.license}, in the file \`LICENSE\`${c.shelf === 'orchestration' ? ', with the additional terms in `LICENSE-ADDITIONS.md`' : ''}.` : 'No license is given.'}`, ''];
  if (c.shelf === 'orchestration') l.push(`The line that stays: **Built on ${c.name}, from Hapa · ${c.link}**`, ''); else if (c.shelf === 'words') l.push(`The line that is owed: **After ${c.name} by ${makers(c)} · ${c.license.replace(/^CC-([A-Z-]+)-(\d.*)$/, 'CC $1 $2')} · ${c.link}**`, ...(c.agreed ? ['', `Agreed for this one: ${c.agreed}`] : []), ''); else if (c.license) l.push(`From Hapa · ${c.link}`, '');
  const part = (title, rows) => { if (rows.length) l.push(`## ${title}`, '', ...rows.map((r) => `- ${r}`), ''); };
  part('Under another license', c.elsewhere.map((x) => `\`${x.paths}\`: ${x.license}${x.why ? `. ${x.why}` : ''}`));
  part('Not given by this license', c.reserved);
  part('In it from others', c.contains.map((x) => `[${x.name}](${x.url}) by ${x.by}, ${x.license}${x.where ? `, in \`${x.where}\`` : ''}${x.changed ? `. Changed: ${x.changed}` : ''}`));
  part('Who made it', c.made.map((x) => `**${x.who}**: ${x.did}${x.shows ? ` (${x.shows})` : ''}`));
  part('Learned from', c.learned_from.map((x) => `${x.url ? `[${x.name}](${x.url})` : x.name}${x.by ? ` by ${x.by}` : ''}: ${x.what}`));
  part('Built on these Cards', c.parents); part('Not known', c.gaps);
  return `${l.join('\n').trimEnd()}\n`;
}

const TITLES = ['Under another license', 'Not given by this license', 'In it from others', 'Who made it', 'Learned from', 'Built on these Cards', 'Not known'];
/** The sections of a NOTICE.md that somebody wrote by hand: every `## heading` that does not come out of the Card. */
export const byHand = (old) => String(old || '').split(/^(?=## )/m).slice(1).filter((x) => !TITLES.includes(/^## (.*)/.exec(x)[1].trim())).map((x) => x.trimEnd());
/** The whole file: the Card in words, and below it what people wrote by hand, letter by letter. A license notice of somebody else is often there, and it must never get lost (found by Plumbwatch on January 1, 2027, when Google's was gone). */
export const whole = (c, old) => `${[notice(c).trimEnd(), ...byHand(old)].join('\n\n')}\n`;
/** Lines that were in the file and are no longer. Nothing leaves in silence. */
export const gone = (old, now) => { const has = new Set(now.split('\n').map((x) => x.trim())); return String(old || '').split('\n').map((x) => x.trim()).filter((x) => x && !has.has(x)); };

/** Whether package.json says what the Card says: its license, or, where folders lie elsewhere, all of them joined with AND. */
export function agrees(said, c) { if (said === c.license) return true; const all = String(said || '').split(' AND '), own = new Set([c.license, ...(c.elsewhere || []).map((x) => x.license)]); return all.includes(c.license) && all.every((x) => own.has(x)); }

/** Changes one field and leaves every other letter of package.json as it is. */
export function withLicense(pkg, license) {
  const j = JSON.parse(pkg); if (!pkg.trim().includes('\n')) { const put = Object.hasOwn(j, 'license') ? pkg.replace(/("license"\s*:\s*)"[^"]*"/, `$1"${license}"`) : pkg.replace(/("version"\s*:\s*"[^"]*")/, `$1, "license": "${license}"`); try { if (JSON.parse(put).license === license) return put; } catch { /* then as a whole, below */ } }
  // Only the outermost field counts: a script may be named license, too.
  const margin = /^([ \t]*)"/m.exec(pkg)?.[1] ?? '  ', own = new RegExp(`^(${margin}"license"\\s*:\\s*)"[^"]*"`, 'm');
  if (Object.hasOwn(j, 'license') && own.test(pkg)) return pkg.replace(own, `$1"${license}"`);
  const all = [...pkg.matchAll(new RegExp(`^(${margin})"(?:version|name)"\\s*:\\s*"[^"]*",?[ \\t]*$`, 'gm'))], m = all.find((x) => x[0].includes('"version"')) || all[0];
  if (!m) { return `${JSON.stringify({ ...j, license }, null, 2)}\n`; }
  const comma = m[0].trimEnd().endsWith(','), end = m.index + m[0].length; const out = `${pkg.slice(0, end)}${comma ? '' : ','}\n${m[1].replace(/\n/g, '')}"license": "${license}"${comma ? ',' : ''}${pkg.slice(end)}`; JSON.parse(out); return out;
}

export function put(dir, shelf, { name, link, replace = false } = {}) {
  const s = SHELVES[shelf]; if (!s) throw new Error(HELD[shelf] ? `${shelf}: nothing is written. ${shelf === 'theirs' ? 'Their license stays as it came.' : 'A yes comes first.'}` : `Which shelf? ${Object.keys(SHELVES).join(', ')}`);
  const now = read(dir, 'LICENSE') ?? read(dir, 'LICENSE.md') ?? read(dir, 'LICENSE.txt'), has = shelfOf(now), wrote = [];
  if (now && has !== shelf && !replace) throw new Error(`There is a ${has ? SHELVES[has].license : 'different'} license here already. If it was never public and nobody else holds a part, say --replace.`);
  const save = (file, body) => { if (read(dir, file) === body) return; mkdirSync(dirname(join(dir, file)), { recursive: true }); writeFileSync(join(dir, file), body); wrote.push(file); };
  let c = read(dir, '.hapa/credit.json'); c = c ? JSON.parse(c) : card({ name: name || basename(resolve(dir)), shelf, link }); if (name) c.name = name; if (link) c.link = link; c.shelf = shelf; const spoken = c.agreed && s.also?.includes(c.license); if (!spoken) c.license = s.license;
  if (has !== shelf) save('LICENSE', spoken ? text(c.license) : full(shelf)); else if (s.also && which(s, flat(now)) !== c.license) save('LICENSE', text(c.license));
  if (shelf === 'orchestration') save('LICENSE-ADDITIONS.md', readFileSync(join(TEXTS, 'AGPL-ADDITIONS.md'), 'utf8').replaceAll('NAME', c.name).replaceAll('LINK', c.link));
  save('.hapa/credit.json', `${JSON.stringify(c, null, 2)}\n`); const old = read(dir, 'NOTICE.md'); if (old && !old.includes('hapa-license notice')) c.gaps = [...new Set([...c.gaps, 'NOTICE.md was there before and was left alone: take over what it says'])], save('.hapa/credit.json', `${JSON.stringify(c, null, 2)}\n`); else save('NOTICE.md', whole(c, old));
  const pkg = read(dir, 'package.json'); if (pkg && !agrees(JSON.parse(pkg).license, c)) save('package.json', withLicense(pkg, c.license));
  return { shelf, license: c.license, wrote };
}

/** With `open` it also asks for what has to be known before others get to see it. */
export function check(dir, { open = false } = {}) {
  const out = [], raw = read(dir, '.hapa/credit.json'); let c = null; if (raw) try { c = JSON.parse(raw); } catch { out.push('.hapa/credit.json is not JSON'); }
  const file = ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'COPYING'].find((f) => read(dir, f) !== null), has = file ? shelfOf(read(dir, file)) : null;
  if (!raw) out.push('There is no Credit Card (.hapa/credit.json). `hapa-license put SHELF` writes one');
  if (c) {
    out.push(...wrong(c)); if (SHELVES[c.shelf]) { if (!file) out.push('There is no LICENSE'); else if (has !== c.shelf) out.push(`${file} is ${has ? SHELVES[has].license : 'not the official text'}, and the Card says ${c.license}`); else if (SHELVES[c.shelf].also && which(SHELVES[c.shelf], flat(read(dir, file))) !== c.license) out.push(`${file} is ${which(SHELVES[c.shelf], flat(read(dir, file)))}, and the Card says ${c.license}`); if (c.shelf === 'orchestration' && !read(dir, 'LICENSE-ADDITIONS.md')) out.push('LICENSE-ADDITIONS.md is missing'); }
    const n = read(dir, 'NOTICE.md'); if (!wrong(c).length && (!n || n.includes('hapa-license notice') && n !== whole(c, n))) out.push('NOTICE.md does not say what the Card says. `hapa-license notice` writes it anew');
    const p = read(dir, 'package.json'); if (p && c.license) { const l = JSON.parse(p).license; if (!agrees(l, c)) out.push(`package.json says ${l || 'nothing'} and the Card says ${c.license}`); }
  } else if (!file) out.push('There is no LICENSE');
  const named = (c?.contains || []).map((x) => x.where).filter(Boolean), own = (c?.elsewhere || []).map((x) => x.paths.replace(/\/?\*+$/, '')), known = (f) => [...named, ...own].some((w) => f === w || f.startsWith(`${w.replace(/\/$/, '')}/`));
  const files = tracked(dir); for (const f of ['LICENSE', 'NOTICE.md', '.hapa/credit.json', 'LICENSE-ADDITIONS.md']) if (files && read(dir, f) !== null && !files.includes(f)) out.push(`${f} is there, and git leaves it out (.gitignore): git add -f ${f}`);
  if (!files) out.push('This is no git repository, so nobody looked for borrowed parts'); else for (const f of files) if (f.includes('/') && LICENSE_FILE.test(f) && !/\.(test|spec)\.|\.(m?js|cjs|ts|tsx|py|css)$/i.test(f) && !/^(LICENSES|docs\/licenses)\//.test(f) && !known(f)) out.push(`${f}: somebody's license lies there, and the Card does not name whose (contains, with "where": "${dirname(f)}")`);
  if (open && c) { if (c.gaps?.some((g) => g.startsWith('Not filled in yet'))) out.push('The Card was never filled in: what it is, who made it, what is in it from others, who taught it. Then take that line out of gaps'); if (!c.what) out.push('The Card does not say what it is'); if (!c.made?.length) out.push('The Card does not name who made it'); }
  return { ok: !out.length, shelf: c?.shelf || has, license: c?.license || (has && SHELVES[has].license) || null, missing: out, gaps: c?.gaps || [] };
}

function main([cmd, ...rest]) {
  const opt = (k) => { const i = rest.indexOf(`--${k}`); return i < 0 ? undefined : rest.splice(i, 2)[1]; }, flag = (k) => { const i = rest.indexOf(`--${k}`); if (i >= 0) rest.splice(i, 1); return i >= 0; };
  const dir = resolve(opt('dir') || '.'), json = flag('json'), open = flag('public'), say = (o, lines) => console.log(json ? JSON.stringify(o, null, 2) : lines.join('\n'));
  if (cmd === 'put') { const r = put(dir, rest.find((x) => !x.startsWith('--')) && rest[0], { name: opt('name'), link: opt('link'), replace: flag('replace') }); return say(r, [`${r.license}. Written: ${r.wrote.join(', ') || 'nothing, it was all there'}`, 'Now fill in .hapa/credit.json: what it is, who made it, what is in it from others, who taught it. Then: hapa-license notice']); }
  if (cmd === 'notice') { const c = JSON.parse(readFileSync(join(dir, '.hapa/credit.json'), 'utf8')), bad = wrong(c); if (bad.length) throw new Error(bad.join('\n')); const old = read(dir, 'NOTICE.md'), now = whole(c, old), kept = byHand(old).length, lost = gone(old, now); writeFileSync(join(dir, 'NOTICE.md'), now); return say({ ok: true, kept, gone: lost }, [`NOTICE.md says what the Card says${kept ? `, and keeps ${kept} section${kept > 1 ? 's' : ''} written by hand` : ''}`, ...(lost.length ? [`No longer in it, because the Card does not say it (${lost.length}). If it belongs there, put it into the Card or under a heading of its own:`, ...lost.map((x) => `  ${x}`)] : [])]); }
  if (cmd === 'check') { const r = check(dir, { open }); say(r, [r.ok ? `Whole: ${r.license || r.shelf}` : `Missing ${r.missing.length}:`, ...r.missing.map((x) => `  ${x}`), ...(r.gaps.length ? ['Named as not known:', ...r.gaps.map((x) => `  ${x}`)] : [])]); process.exitCode = r.ok ? 0 : 1; return; }
  if (cmd && !['help', '--help', '-h'].includes(cmd)) throw new Error(`Not a command: ${cmd}. There are put, notice and check`);
  say({ ...SHELVES, ...HELD }, ['Ask in this order. The first yes decides, and nobody has to ask Calder:', `  theirs          ${HELD.theirs}  Their license stays`, `  reserved        ${HELD.reserved}  A yes comes first`, ...['orchestration', 'engine', 'connector', 'prototype', 'words'].map((k) => `  ${k.padEnd(15)} ${SHELVES[k].ask}  ${SHELVES[k].license}`), 'In doubt between two: the stricter one. It can be loosened later.', 'Then: hapa-license put SHELF --name "Its name"', 'The rule: docs/LICENSING.md']);
}
if (process.argv[1] && existsSync(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) try { main(process.argv.slice(2)); } catch (e) { console.error(e.message); process.exitCode = 1; }
