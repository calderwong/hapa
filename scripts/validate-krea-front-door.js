#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');
const local = require('../electron/hapa-local');

const NODE_ID = 'hapa-krea2-identity-node';
const EXPECTED_ROOT = '$HAPA_KREA2_IDENTITY_ROOT';

async function main() {
  const context = local.getContext();
  const node = context.nodes.rows.find(row => String(row.name).includes(NODE_ID));
  if (!node) throw new Error(`${NODE_ID} is missing from the Node Space node inventory`);
  if (node.path !== EXPECTED_ROOT) {
    throw new Error(`${NODE_ID} uses ${node.path}; expected portable root ${EXPECTED_ROOT}`);
  }

  const services = await local.checkLocalServices();
  const service = services.endpoints.find(endpoint => endpoint.id === NODE_ID);
  if (!service) throw new Error(`${NODE_ID} is missing from the service inventory`);
  if (service.url !== 'http://127.0.0.1:8774/health') throw new Error(`${NODE_ID} health route drifted`);
  if (service.launch?.automatic !== false) throw new Error(`${NODE_ID} must remain operator-launched`);
  if (service.protectedApi?.auth !== 'bearer_or_same_origin_session') throw new Error(`${NODE_ID} auth boundary drifted`);
  if (service.boundaries?.identityQuality !== 'synthetic_review_retain_provisional') {
    throw new Error(`${NODE_ID} quality gate is not truthfully represented`);
  }
  if (service.online !== (service.status === 200)) {
    throw new Error(`${NODE_ID} online state must come from the current live probe`);
  }

  const flowPath = path.join(__dirname, '..', 'site', 'generated', 'protocol-flows', 'krea2-identity-edit-request-return.json');
  const flow = JSON.parse(fs.readFileSync(flowPath, 'utf8'));
  const wiki = fs.readFileSync(flow.wikiPath, 'utf8');
  const normalize = value => String(value).replace(/`/g, '').replace(/\s+/g, ' ').trim();
  const normalizedWiki = normalize(wiki);
  if (flow.status !== 'verified_local_prototype') throw new Error('Krea flow status drifted');
  if (flow.steps.length !== 11) throw new Error('Krea flow must keep eleven ordered beats');
  for (const step of flow.steps) {
    if (!Array.isArray(step.explanation) || step.explanation.length < 2) {
      throw new Error(`Krea flow beat ${step.source} -> ${step.target} is not TTS-ready`);
    }
    const route = normalize(`${step.source} -> ${step.target} [${step.layer}]`);
    if (!normalizedWiki.includes(route) || !normalizedWiki.includes(normalize(step.label))) {
      throw new Error(`Krea flow wiki/sidecar route drifted at ${route}`);
    }
    for (const paragraph of step.explanation) {
      if (!normalizedWiki.includes(normalize(paragraph))) {
        throw new Error(`Krea flow wiki/sidecar narration drifted at ${route}`);
      }
    }
  }
  if (flow.onlinePolicy?.onlineOnlyAfterLiveProbe !== true) throw new Error('Krea flow live-probe policy drifted');

  const nodeManifest = JSON.parse(fs.readFileSync(path.join(node.resolvedPath, 'hapa-node.json'), 'utf8'));
  if (nodeManifest.docs?.flow_id !== flow.id) throw new Error('Krea node manifest flow registration drifted');
  if (nodeManifest.discovery?.online_only_after_live_probe !== true) {
    throw new Error('Krea node manifest must not claim static online state');
  }

  console.log(JSON.stringify({
    ok: true,
    node: {
      id: NODE_ID,
      path: node.path,
      resolvedPath: node.resolvedPath,
      exists: node.exists,
      status: node.group,
    },
    service: {
      url: service.url,
      online: service.online,
      status: service.status,
      launchAutomatic: service.launch.automatic,
      auth: service.protectedApi.auth,
      identityQuality: service.boundaries.identityQuality,
    },
    flow: {
      id: flow.id,
      status: flow.status,
      steps: flow.steps.length,
      ttsReady: true,
      onlineOnlyAfterLiveProbe: flow.onlinePolicy.onlineOnlyAfterLiveProbe,
    },
  }, null, 2));
}

main().catch(error => {
  console.error(JSON.stringify({ ok: false, error: error.message || String(error) }, null, 2));
  process.exit(1);
});
