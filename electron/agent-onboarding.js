// Source-only orientation. No network, workers, private memory reads or writes.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const hash = text => `sha256:${crypto.createHash('sha256').update(text).digest('hex')}`;
const purposes = ['research', 'implementation', 'review', 'handoff'];
const requiredIds = ['hapa-shared-grounding-v1', 'hapa-agent-start-v1'];

function packet({ purpose = 'implementation', query = '', maxBytes = 64000,
  root = path.resolve(__dirname, '..') } = {}) {
  maxBytes = Number(maxBytes);
  if (!purposes.includes(purpose) || !Number.isInteger(maxBytes) || maxBytes < 4096 || maxBytes > 128000
      || typeof query !== 'string' || Buffer.byteLength(query) > 2048) throw new Error('Invalid bounded onboarding request');
  root = fs.realpathSync(root);
  function readSource(relative) {
    if (typeof relative !== 'string') throw new Error('Invalid protocol path');
    const p = path.resolve(root, relative), s = fs.lstatSync(p);
    if (!p.startsWith(`${root}${path.sep}`) || !s.isFile() || s.isSymbolicLink()
        || fs.realpathSync(p) !== p || s.size > 64000) throw new Error('Unsafe or oversized protocol source');
    return fs.readFileSync(p, 'utf8');
  }
  const index = JSON.parse(readSource('docs/agent-ops-index.json'));
  if (index.contract !== 'hapa.protocol-index/v1' || !Array.isArray(index.documents)
      || index.documents.length > 32 || new Set(index.documents.map(d=>d.slug)).size !== index.documents.length
      || !requiredIds.every(id => index.documents.some(d=>d.slug===id))) throw new Error('Incomplete protocol index');
  const docs = index.documents.map(d => {
    const body = readSource(d.path), required = requiredIds.includes(d.slug);
    let score = d.slug === 'hapa-agent-onboarding-v1' ? 100 : 0;
    for (const term of new Set(query.toLowerCase().match(/[a-z0-9-]{3,}/g) || []))
      if (`${d.title} ${body}`.toLowerCase().includes(term)) score++;
    if (purpose === 'implementation' && d.slug === 'hapa-dependency-start-v1') score += 20;
    if (purpose === 'review' && d.slug === 'hapa-prototype-lifecycle-v1') score += 20;
    if (purpose === 'handoff' && d.slug === 'hapa-protocol-awareness-v1') score += 20;
    return { ...d, required, revision: hash(body), body, score };
  }).sort((a, b) => Number(b.required)-Number(a.required)
    || (a.required ? requiredIds.indexOf(a.slug)-requiredIds.indexOf(b.slug) : b.score-a.score)
    || a.slug.localeCompare(b.slug));
  const pack = { contract: 'hapa.agent-onboarding/v2', purpose, query,
    source_revision: hash(JSON.stringify([...docs].sort((a,b)=>a.slug.localeCompare(b.slug)).map(d => [d.slug,d.title,d.path,d.required,d.revision]))),
    authority: 'orientation_only; current gates and target instructions must be checked separately',
    readiness: 'not_evaluated', private_memory: 'not_loaded', runtime: 'not_probed',
    exposure: 'not_recorded; artifact generation is not evidence of context loading',
    max_bytes: maxBytes, actual_bytes: 0, documents: [], omissions: docs.map(d => ({slug:d.slug,path:d.path,revision:d.revision,reason:'budget'})) };
  function seal() {
    for (let i = 0; i < 10; i++) {
      const bytes = Buffer.byteLength(JSON.stringify(pack));
      if (bytes === pack.actual_bytes) return bytes;
      pack.actual_bytes = bytes;
    }
    throw new Error('Byte count did not converge');
  }
  for (const d of docs) {
    const oldOmissions = pack.omissions;
    const { score, ...document } = d;
    pack.documents.push(document);
    pack.omissions = oldOmissions.filter(o => o.slug !== d.slug);
    const needed = seal();
    if (needed > maxBytes) {
      pack.documents.pop(); pack.omissions = oldOmissions;
      if (d.required) throw new Error(`budget_insufficient: mandatory shared grounding and routing must fit intact (${needed} bytes with ${d.path}, allowed ${maxBytes})`);
      seal();
    }
  }
  if (seal() > maxBytes) throw new Error('budget_insufficient');
  return pack;
}
module.exports = { packet };
