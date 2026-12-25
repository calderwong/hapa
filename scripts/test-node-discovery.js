// node --test -> one test process; no children, threads, network or live writes.
const test = require('node:test');
const assert = require('node:assert/strict');
const { inspectRoot, parseNodeMap, discover } = require('../electron/node-discovery');
const header = '| Node | Local path | Status | Role |';
const table = `${header}\n| --- | --- | --- | --- |\n| Same | /one | Core | first |\n\n${header}\n| --- | --- | --- | --- |\n| Same | /two | Prototype | second |`;
const readable = { accessSync() {} };
test('all repeated headers are omitted; equal display names retain distinct IDs', () => {
  const rows = parseNodeMap(table, x => x, readable);
  assert.equal(rows.length, 2); assert.notEqual(rows[0].discoveryId, rows[1].discoveryId);
  assert.ok(rows.every(r => r.runtime.status === 'unknown' && r.runtime.observedAt === null));
});
test('unknown roots and relative paths are unresolved, never missing or probed', () => {
  for (const p of ['$HAPA_UNKNOWN_ROOT', '${ROOT}/x', 'relative']) {
    assert.deepEqual(inspectRoot(p, x => x, { accessSync() { throw Error('must not probe'); } }),
      { resolvedPath: null, resolution: 'unresolved_root', exists: null, errorCode: null });
  }
});
test('missing and permission errors remain distinct; explicit expansion works', () => {
  const io = code => ({ accessSync() { throw Object.assign(Error(), {code}); } });
  assert.equal(inspectRoot('/abs', x => x, io('ENOENT')).exists, false);
  assert.equal(inspectRoot('/abs', x => x, io('EACCES')).resolution, 'inaccessible');
  assert.equal(inspectRoot('/abs', x => x, io('EACCES')).exists, null);
  assert.equal(inspectRoot('$KNOWN', () => '/known', readable).resolution, 'resolved');
});
test('non-node tables cannot become repos; escaped separators remain data', () => {
  const rows = parseNodeMap('| Name | Other | Status | Role |\n| x | /x | x | x |\n\n' + header + '\n| N | /n | Core | a \\| b |', x => x, readable);
  assert.equal(rows.length, 1); assert.equal(rows[0].role, 'a | b');
});
test('revision is content-derived; failed inventory never looks empty and healthy', () => {
  const io = { ...readable, statSync: () => ({size: table.length}), readFileSync: () => table };
  const a = discover('/map', x => x, io), b = discover('/map', x => x, io);
  assert.equal(a.sourceRevision, b.sourceRevision); assert.equal(a.online, null);
  assert.notEqual(a.sourceRevision, discover('/map', x => x, {...io, readFileSync: () => table + '\n'}).sourceRevision);
  const fail = discover('/map', x => x, {statSync() {throw Object.assign(Error(), {code:'ENOENT'});}});
  assert.equal(fail.status, 'unavailable'); assert.equal(fail.count, null);
});
test('HTTP node route uses bounded node reader, never getContext', async () => {
  const local = require('../electron/hapa-local');
  const { apiPayload } = require('../bin/hapa-node-space');
  const previous = {getContext: local.getContext, getNodes: local.getNodes};
  try {
    local.getContext = () => { throw Error('whole context forbidden'); };
    local.getNodes = () => ({contractVersion:'hapa.node-discovery/v1', rows:[]});
    assert.equal((await apiPayload('/v1/nodes', new URLSearchParams())).contractVersion, 'hapa.node-discovery/v1');
  } finally {Object.assign(local, previous);}
});
