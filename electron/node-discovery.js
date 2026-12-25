// Read-only discovery: no service probes, workers, child processes or writes.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const CONTRACT = 'hapa.node-discovery/v1';
const hash = value => crypto.createHash('sha256').update(value).digest('hex');

function inspectRoot(rawPath, expand, io = fs) {
  const candidate = expand(rawPath);
  if (!candidate || /\$[A-Za-z_{]/.test(candidate) || !path.isAbsolute(candidate)) {
    return { resolvedPath: null, resolution: 'unresolved_root', exists: null, errorCode: null };
  }
  const resolvedPath = path.normalize(candidate);
  try {
    io.accessSync(resolvedPath, fs.constants.R_OK);
    return { resolvedPath, resolution: 'resolved', exists: true, errorCode: null };
  } catch (error) {
    const missing = ['ENOENT', 'ENOTDIR'].includes(error.code);
    return { resolvedPath, resolution: missing ? 'missing' : 'inaccessible',
      exists: missing ? false : null, errorCode: error.code || 'unknown' };
  }
}

function parseNodeMap(content, expand, io = fs) {
  let inNodeTable = false;
  const rows = [];
  for (const line of content.split(/\r?\n/)) {
    if (!line.trim().startsWith('|')) { inNodeTable = false; continue; }
    const cells = line.trim().split(/(?<!\\)\|/).slice(1, -1).map(c => c.trim().replace(/\\\|/g, '|'));
    if (/^Node$/i.test(cells[0]) && /^Local path$/i.test(cells[1])) { inNodeTable = true; continue; }
    if (!inNodeTable || cells.length < 4 || cells.every(c => /^:?-+:?$/.test(c))) continue;
    if (rows.length >= 512) throw new Error('Node map exceeds 512-row inspection bound');
    const rawPath = cells[1].replace(/`/g, '');
    rows.push({ discoveryId: `node-map:${hash(JSON.stringify([cells[0], rawPath])).slice(0, 24)}`,
      name: cells[0], path: rawPath, group: cells[2], role: cells[3],
      ...inspectRoot(rawPath, expand, io), runtime: { status: 'unknown', observedAt: null, reason: 'not_probed' } });
  }
  return rows;
}

function discover(nodeMap, expand, io = fs) {
  const observedAt = new Date().toISOString();
  let content;
  try {
    if (io.statSync(nodeMap).size > 1024 * 1024) throw new Error('Node map exceeds 1 MiB inspection bound');
    content = io.readFileSync(nodeMap, 'utf8');
  } catch (error) {
    return { contractVersion: CONTRACT, status: 'unavailable', observedAt, source: nodeMap,
      sourceRevision: null, count: null, rows: [], online: null,
      runtime: { status: 'unknown', reason: 'not_probed' }, errorCode: error.code || 'inspection_bound' };
  }
  const rows = parseNodeMap(content, expand, io);
  return { contractVersion: CONTRACT, status: 'observed', observedAt, source: nodeMap,
    sourceRevision: `sha256:${hash(content)}`, count: rows.length, online: null,
    runtime: { status: 'unknown', reason: 'not_probed' },
    resolutionCounts: Object.fromEntries(['resolved', 'unresolved_root', 'missing', 'inaccessible']
      .map(state => [state, rows.filter(row => row.resolution === state).length])), rows };
}

module.exports = { CONTRACT, inspectRoot, parseNodeMap, discover };
