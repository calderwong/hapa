#!/usr/bin/env node
// Explicit bounded metadata inventory; no package execution or network.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const local = require('../electron/hapa-local');
const SKIP = new Set(['node_modules','.git','.venv','venv','__pycache__','dist','build','target',
  'Library','Temp','Logs','obj','vendor','vendors','third_party','extern','reference','references',
  'runtime','data','raw','Raw','models','weights','assets','Assets','media','exports','tmp','.cache']);
const MARKERS = ['hapa-node.json','package.json','pyproject.toml','project.godot','Cargo.toml','Package.swift'];
const digest = b => crypto.createHash('sha256').update(b).digest('hex');
function readJson(p, limit = 2 * 1024 * 1024) {
  const s = fs.lstatSync(p);
  if (!s.isFile() || s.isSymbolicLink() || s.size > limit) throw new Error('unsafe_or_oversized_source');
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}
function census({ roots, depth = 5, maxDirs = 25000, registry, publicRegistry } = {}) {
  if (!Array.isArray(roots) || !roots.length || roots.length > 8 || !Number.isInteger(depth)
      || depth < 0 || depth > 7 || !Number.isInteger(maxDirs) || maxDirs < 1 || maxDirs > 50000)
    throw new Error('Invalid bounded scan');
  roots = roots.map(r => path.resolve(r));
  if (roots.some(r => r === '/' || r === require('node:os').homedir())) throw new Error('Broad root refused');
  const nodeMap = local.getNodes();
  const errors = [], skipped = [], candidates = new Map(), seen = new Set();
  let inspected = 0, boundHit = false;
  const deadline = Date.now() + 30000;
  let definitions = [], publicNodes = [];
  if (registry) try { definitions = Object.values(readJson(registry).nodes || {}); }
  catch (e) { errors.push({source:'launch_registry',error:e.code || e.message}); }
  if (publicRegistry) try {
    const data = readJson(publicRegistry); publicNodes = Array.isArray(data) ? data : data.nodes || [];
    if (!Array.isArray(publicNodes)) throw new Error('unsupported_public_registry_shape');
  } catch (e) { errors.push({source:'public_registry',error:e.code || e.message}); }
  function inspect(dir, discoveredBy) {
    if (candidates.has(dir)) { candidates.get(dir).discovered_by.push(discoveredBy); return; }
    let names;
    try {
      if (fs.lstatSync(dir).isSymbolicLink()) { skipped.push({path:dir,reason:'symlink'}); return; }
      names = new Set(fs.readdirSync(dir));
    }
    catch (e) { errors.push({path:dir,error:e.code}); return; }
    const markers = MARKERS.filter(n => names.has(n));
    if (names.has('.git')) markers.push('.git');
    if (names.has('ProjectSettings')) markers.push('ProjectSettings');
    if (!markers.length && discoveredBy === 'scan') return;
    const docs = ['README.md','AGENTS.md'].filter(n => names.has(n));
    let manifest = {}, manifestHash = null;
    if (names.has('hapa-node.json')) try {
      manifest = readJson(path.join(dir, 'hapa-node.json'), 262144);
      manifestHash = digest(fs.readFileSync(path.join(dir, 'hapa-node.json')));
    } catch (e) { errors.push({path:dir,error:e.code || e.message}); }
    const id = manifest.id || manifest.node_id || manifest.node_type || null;
    const maps = nodeMap.rows.filter(r => r.resolvedPath && path.resolve(r.resolvedPath) === dir);
    const launches = definitions.filter(d => d.launch_config?.cwd && path.resolve(d.launch_config.cwd) === dir);
    // Public catalog name matches are not proof of identity; preserve only exact explicit IDs.
    const publics = id ? publicNodes.filter(n => n.id === id || n.node_id === id).map(n => n.id || n.node_id) : [];
    const gaps = [];
    if (!docs.includes('README.md')) gaps.push('readme_missing');
    if (!docs.includes('AGENTS.md')) gaps.push('agent_guide_missing');
    if (!id) gaps.push('source_identity_missing');
    if (!manifest.intention && !manifest.role && !manifest.description) gaps.push('manifest_intention_missing');
    if (!manifest.use_cases?.length) gaps.push('structured_use_cases_missing_or_in_linked_docs');
    candidates.set(dir, { discovery_id:`prototype:${digest(dir).slice(0,24)}`, owner_id:id,
      name:manifest.display_name || manifest.name || path.basename(dir), root:dir,
      stage:manifest.status || 'undeclared', discovered_by:[discoveredBy], markers, docs,
      manifest_sha256:manifestHash, features:manifest.features || [],
      registration:{source_manifest:Boolean(id),node_map:maps.map(r=>r.discoveryId),
        launch_registry:launches.map(d=>d.node_type), public_catalog:publics},
      classification: id || maps.length || launches.length ? 'registered_source_or_route' : 'candidate_needs_review',
      runtime:'not_probed',launch_eligibility:'not_reviewed',gaps });
  }
  function walk(dir, level) {
    if (seen.has(dir)) return;
    if (inspected >= maxDirs || Date.now() > deadline) { boundHit = true; return; }
    seen.add(dir); inspected++;
    let entries;
    try {
      if (fs.lstatSync(dir).isSymbolicLink()) { skipped.push({path:dir,reason:'symlink'}); return; }
      entries = fs.readdirSync(dir, {withFileTypes:true});
    } catch (e) { errors.push({path:dir,error:e.code}); return; }
    inspect(dir, 'scan');
    if (level === depth) { if (entries.some(e=>e.isDirectory() && !SKIP.has(e.name))) skipped.push({path:dir,reason:'depth_bound'}); return; }
    for (const entry of entries.sort((a,b)=>a.name.localeCompare(b.name))) {
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory() && !SKIP.has(entry.name) && (!entry.name.startsWith('.') || entry.name === '.Overwatch')) walk(path.join(dir,entry.name),level+1);
    }
  }
  for (const root of roots) walk(root,0);
  // Known mapped roots outside the scan are inspected directly, never recursively expanded.
  for (const row of nodeMap.rows) if (row.resolution === 'resolved') inspect(row.resolvedPath, 'node_map');
  for (const def of definitions) if (path.isAbsolute(def.launch_config?.cwd || '')) inspect(path.resolve(def.launch_config.cwd),'launch_registry');
  const rows = [...candidates.values()].sort((a,b)=>a.root.localeCompare(b.root));
  for (const row of rows) {
    row.parent_candidate = rows.filter(p=>p.root!==row.root && row.root.startsWith(p.root+path.sep))
      .sort((a,b)=>b.root.length-a.root.length)[0]?.discovery_id || null;
  }
  const duplicateIds = [...new Set(rows.map(r=>r.owner_id).filter(Boolean))]
    .map(id=>({owner_id:id,roots:rows.filter(r=>r.owner_id===id).map(r=>r.root)})).filter(r=>r.roots.length>1);
  return {contract:'hapa.prototype-census/v1', observed_at:new Date().toISOString(),
    scope:{roots,depth,max_directories:maxDirs,inspected_directories:inspected,exclusions:[...SKIP],
      symlinks:'not_followed',candidate_rule:'known route or repository/application marker',
      complete_inventory:false,bound_hit:boundHit,time_bound_ms:30000}, node_map_revision:nodeMap.sourceRevision,
    public_registry:{entries:publicNodes.length,join_policy:'exact explicit id only; name/repository similarity not joined'},
    unresolved_node_map:nodeMap.rows.filter(r=>r.resolution!=='resolved').map(r=>({id:r.discoveryId,path:r.path,state:r.resolution})),
    count:rows.length,registered:rows.filter(r=>r.classification==='registered_source_or_route').length,
    candidates_needing_review:rows.filter(r=>r.classification==='candidate_needs_review').length,
    duplicate_owner_ids:duplicateIds,errors,skipped,rows};
}
function save(report, file) {
  const parent = fs.lstatSync(path.dirname(path.resolve(file)));
  if (!parent.isDirectory() || parent.isSymbolicLink() || (parent.mode & 0o077)) throw new Error('Output parent must be private 0700');
  fs.writeFileSync(file, JSON.stringify(report,null,2)+'\n', {flag:'wx',mode:0o600});
}
function markdown(report) {
  const cell = s => String(s ?? 'unknown').replace(/[\r\n|`]/g,' ');
  return `# Local prototype discovery census\n\nObserved: ${report.observed_at}. Snapshot contract: ${report.contract}.\n\n`
    + `Scope: ${report.scope.roots.map(cell).join(', ')}; depth ${report.scope.depth}; ${report.scope.inspected_directories} directories.\n`
    + `${report.count} candidate locations, ${report.registered} have a native source/route registration, ${report.candidates_needing_review} need classification. `
    + `These are NOT distinct certified Hapa prototypes; checkouts, components and upstream references can recur. `
    + `${report.errors.length} source errors, ${report.skipped.length} skipped/bounded paths. Completeness: false. Runtime and launch eligibility: unreviewed.\n\n`
    + `Exclusions: ${report.scope.exclusions.join(', ')}; symlinks not followed. Retain original JSON for errors, exact roots, duplicate IDs and full scan bounds.\n\n`
    + `| Name / native ID | Source location | Registration | Docs | Open gaps |\n| --- | --- | --- | --- | --- |\n`
    + report.rows.map(r=>`| ${cell(r.name)} / ${cell(r.owner_id)} | ${cell(r.root)} | ${cell(r.classification)} | ${cell(r.docs.join(', '))} | ${cell(r.gaps.join(', '))} |`).join('\n')+'\n';
}
function saveText(text, file) {
  const parent=fs.lstatSync(path.dirname(path.resolve(file)));
  if (!parent.isDirectory() || parent.isSymbolicLink() || (parent.mode & 0o077)) throw new Error('Output parent must be private 0700');
  fs.writeFileSync(file,text,{flag:'wx',mode:0o600});
}
if (require.main === module) {
  try {
    const a=process.argv.slice(2), values=f=>a.flatMap((v,i)=>v===f?[a[i+1]]:[]), value=(f,d)=>values(f)[0]||d;
    if (a.includes('--help')) console.log('prototype-census --root PATH [--root PATH] [--depth 5] [--registry FILE] [--public-registry FILE] [--output PRIVATE_NEW_JSON]\nSaved snapshot: --catalog PRIVATE_JSON [--query TEXT] [--limit 20] [--markdown-output PRIVATE_NEW_MD]');
    else if (value('--catalog')) {
      const report=readJson(value('--catalog'),8*1024*1024);
      if(report.contract!=='hapa.prototype-census/v1' || !Array.isArray(report.rows) || report.rows.length>2000) throw new Error('Invalid saved census');
      if(value('--markdown-output')) {
        const output=value('--markdown-output');saveText(markdown(report),output);
        console.log(JSON.stringify({ok:true,output,count:report.count}));
      } else {
        const q=value('--query','').toLowerCase(), limit=Number(value('--limit','20'));
        if(!Number.isInteger(limit)||limit<1||limit>100) throw new Error('limit must be 1..100');
        const matches=report.rows.filter(r=>`${r.name} ${r.owner_id} ${r.root}`.toLowerCase().includes(q));
        console.log(JSON.stringify({snapshot:report.observed_at,scope:report.scope,matched:matches.length,omitted:Math.max(0,matches.length-limit),rows:matches.slice(0,limit)},null,2));
      }
    }
    else {
      const report=census({roots:values('--root'),depth:Number(value('--depth','5')),registry:value('--registry'),publicRegistry:value('--public-registry')});
      const output=value('--output'); if(output) save(report,output);
      console.log(JSON.stringify(output?{contract:report.contract,count:report.count,registered:report.registered,candidates_needing_review:report.candidates_needing_review,errors:report.errors.length,skipped:report.skipped.length,scope:report.scope,output}:report,null,2));
    }
  } catch (e) { console.error(JSON.stringify({ok:false,error:e.message})); process.exitCode=1; }
}
module.exports={census,save,markdown};
