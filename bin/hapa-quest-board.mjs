#!/usr/bin/env node
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

const stable=/^hapa_node:[a-f0-9]{16}$/;
const key=/^[A-Za-z0-9_-]{1,150}$/;

export function selectBoard(index, identity) {
  if (index?.schema!=='hapa-questkeeper/coverage@2'||!Array.isArray(index.rows)||
      index.scope!==index.rows.length||!stable.test(identity)) throw Error('Invalid coverage or stable node ID');
  const rows=index.rows.filter(r=>r.stable===identity);
  if(rows.length!==1)throw Error(rows.length?'Ambiguous stable node ID':'Node absent from verified scope');
  const row=rows[0];
  if(row.state!=='linked')throw Error('Board is '+row.state+'; reconcile with owner, do not seed');
  const b=row.board_id;
  if(!key.test(row.node_id)||!key.test(b)||row.markdown!==('boards/'+b+'.md')||row.json!==('boards/'+b+'.json'))throw Error('Invalid board link');
  return {node:row.node_id,stable:identity,board:b,markdown:row.markdown,json:row.json};
}

export async function checkLive(board, read=fetch) {
  const r=await read('http://127.0.0.1:5181/v1/projects',{method:'GET',redirect:'error',signal:AbortSignal.timeout(5000)});
  if(!r.ok)throw Error('Quest Keeper project index unavailable');
  const data=await r.json();
  if(!Array.isArray(data.projects)||data.projects.length===0)throw Error('Quest Keeper project index incomplete');
  if(data.projects.filter(p=>p.id===board.board&&p.active===true).length!==1) throw Error('Expected active board not unique in live index');
  return {...board,live:true};
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  try{
    const [filename, identity, mode,...extra]=process.argv.slice(2);
    if(!filename||!identity||extra.length||(mode&&mode!=='--live'))throw Error('Usage: node bin/hapa-quest-board.mjs <verified-coverage.json> <hapa_node:id> [--live]');
    const board=selectBoard(JSON.parse(await readFile(filename,'utf8')),identity);
    const report=mode==='--live'?await checkLive(board):{...board,live:null};
    console.log(JSON.stringify(report));
  }catch(e){console.error(e.message);process.exitCode=1;}
}
