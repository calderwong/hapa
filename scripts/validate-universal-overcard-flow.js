const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const flow = JSON.parse(fs.readFileSync(path.join(root, 'site/generated/protocol-flows/universal-overcard-cross-node-control.json'), 'utf8'));
assert.equal(flow.id, 'universal-overcard-cross-node-control');
assert.equal(flow.card.verb, 'ATTACH');
assert.deepEqual(new Set(flow.steps.map((step) => step.layer)), new Set(['UI', 'API', 'EVENT', 'HUMAN', 'CLI', 'DATA']));
for (const node of ['hapa-avatar-builder', 'hapa-overcard', 'hapa-dev-proto', 'Hell Week', 'hapa-telemetry-node', 'hapa-overwatch-kanban', 'hapa-quest-keeper', 'Hapa Worldbuilding Wiki', 'hapa-lance-node']) assert.ok(flow.steps.some((step) => step.source === node || step.target === node), node);
for (const step of flow.steps) { assert.equal(step.explanation.length, 2); assert.ok(step.explanation.every((paragraph) => paragraph.length > 80)); }
const map = fs.readFileSync(path.join(root, 'docs/NODE_MAP.md'), 'utf8'); const registry = fs.readFileSync(path.join(root, 'docs/PROCESS_FLOW_EXPLAINER_REGISTRY.md'), 'utf8'); const cards = fs.readFileSync(path.join(root, 'docs/PROCESS_FLOW_CARDS.md'), 'utf8');
assert.match(map, /hapa-overcard/); assert.match(map, /not `hapa-avatar-dashboard`/); assert.match(registry, /universal-overcard-cross-node-control/); assert.match(cards, /ATTACH — Universal Overcard/);
console.log(JSON.stringify({ ok: true, flow: flow.id, steps: flow.steps.length, layers: [...new Set(flow.steps.map((step) => step.layer))] }, null, 2));
