"""Read-only local entry check. The acknowledgment is a self-report, never permission."""
from pathlib import Path
import datetime, hashlib, json, os, subprocess, sys, time

ROOT=Path(__file__).resolve().parents[1]
PIN='e3f76af3722d35ffaa833834072114d7d2908c96ac664772efcf374d5a453a84'
SPEC='docs/standards/base-hapa-node/0.1.0-draft.1'
SOURCES=['HAPA_SHARED_GROUNDING','AGENT_START','PROTOCOL_AWARENESS','HAPA_PROTOCOL_STANDARDS','GIT_REMOTE_FIRST']
FIELDS='agent instance context intent role authority evidence node board repo visibility branch checkout grounding registry boardSource'.split()

def check(ok,code):
    if not ok:
        raise ValueError(code)

def sha(data):
    return hashlib.sha256(data).hexdigest()

def load(path):
    return json.loads(Path(path).read_bytes())

def fingerprint(path):
    p=Path(path)
    check(p.is_file() and 0<p.stat().st_size<=16*1024*1024,'required_source_missing_or_out_of_bounds: '+p.name)
    data=p.read_bytes()
    check(data.strip(),'empty_source: '+p.name)
    return sha(data)

def git_lane(t):
    env={k:v for k,v in os.environ.items() if k in ('PATH','HOME','GH_CONFIG_DIR','GH_TOKEN','GITHUB_TOKEN','SSH_AUTH_SOCK')}
    env.update(GIT_TERMINAL_PROMPT='0',GH_PROMPT_DISABLED='1',GH_NO_UPDATE_NOTIFIER='1',GH_HOST='github.com')
    def call(args,timeout):
        result=subprocess.run(args,env=env,capture_output=True,timeout=timeout)
        if result.returncode:
            if args[0]=='gh': raise ValueError('repository_readback_unavailable')
            raise ValueError(json.loads(result.stdout)['status'])
        return json.loads(result.stdout)
    base=t.get('base','main')
    lane=call([str(ROOT/'bin/hapa-git-lane-check'),'--cwd',t['checkout'],'--branch',t['branch'],
               '--repo',t['repo'],'--board',t['board'],'--base',base,'--remote',t.get('remote','origin')],110)
    check(lane['status']=='verified','lane_unverified')
    repo=call(['gh','api','repos/'+t['repo'],'--jq','{id,full_name,visibility,default_branch}'],20)
    check((repo['full_name'],repo['id'],repo['visibility'],repo['default_branch'])==
          (t['repo'],t['repoId'],t['visibility'],base),'wrong_repository_or_base')
    return lane

def snapshot(t,probe=git_lane):
    for key in FIELDS:
        check(isinstance(t.get(key),str) and t[key].strip(),'missing_'+key)
    check(type(t.get('repoId')) is int,'numeric_repo_id_required')
    root=Path(t['checkout']).resolve()
    check((root/'.git').exists(),'checkout_root_required')
    docs=Path(t['grounding'])/'docs'
    required=[docs/(src+'.md') for src in SOURCES]
    required.extend(ROOT/name for name in ['AGENTS.md','docs/HAPA_PROTOCOL_STANDARDS.md','docs/GIT_REMOTE_FIRST.md',
        'bin/hapa-git-lane-check','bin/hapa-start.py','skills/hapa-start/SKILL.md','hapa-standard.json',
        'docs/PROCESS_FLOW_EXPLAINER_REGISTRY.md',SPEC+'/STANDARD.md',SPEC+'/release.json'])
    required.extend(root/name for name in ('README.md','AGENTS.md','hapa-node.json'))
    check(isinstance(t.get('ownerDocs'),list) and t['ownerDocs'],'missing_owner_docs')
    required.extend(root/name for name in t['ownerDocs'])
    required.extend([Path(t['registry']),Path(t['boardSource'])])
    hashes={str(p.resolve()):fingerprint(p) for p in required}
    release=ROOT/SPEC/'release.json'
    check(fingerprint(release)==PIN and fingerprint(ROOT/SPEC/'STANDARD.md')==
          next(f['sha256'] for f in load(release)['files'] if f['path']=='STANDARD.md'),'standard_revision_mismatch')
    check(load(root/'hapa-node.json')['id']==t['node'],'wrong_node')
    registry=load(t['registry'])
    check(registry.get('status')!='PARTIAL','partial_registry')
    repo=registry['repos'][str(t['repoId'])]
    check(repo['full_name']==t['repo'] and repo['visibility']==t['visibility'],'registry_repository_mismatch')
    rows=[r for r in registry['rows'] if r.get('declared')==t['node'] and str(t['repoId']) in r['repos']]
    check(len(rows)==1 and rows[0]['uid'] in registry['records'],'registry_node_unresolved')
    board=load(t['boardSource'])
    check(board['id']==t['board'] and board.get('revision') and board.get('status') in ('now','next'),'board_unresolved')
    return dict(task=sha(json.dumps(t,sort_keys=True).encode()),node=rows[0]['uid'],boardRevision=board['revision'],
                sources=hashes,lane=probe(t))

def verify(t,receipt,probe=git_lane,clock=time.time):
    check(receipt.get('stage')=='acknowledged','start_required')
    check(0<=clock()-receipt['at']<=1800,'stale_receipt')
    check(receipt['snapshot']==snapshot(t,probe),'context_source_or_lane_changed')
    return dict(ready=True,scope='managed context only',node=t['node'],board=t['board'],lane=receipt['snapshot']['lane'])

def main(args):
    check(len(args)>=2,'task_file_required')
    mode,path,*rest=args
    task=load(path)
    if mode=='continue':
        check(len(rest)==1,'start_required')
        return verify(task,load(rest[0]))
    check(mode=='start','unknown_mode')
    snap=snapshot(task)
    if not rest:
        return dict(ready=False,stage='review',snapshot=snap)
    check(len(rest)==2 and rest[0]=='--acknowledge','review_file_required')
    review=load(rest[1])
    check(review.get('stage')=='review' and review['snapshot']==snap,'review_stale')
    for key in ('purpose','application','uncertainty'):
        check(isinstance(task.get(key),str) and task[key].strip(),'reflection_required')
    return dict(ready=False,stage='acknowledged',at=time.time(),snapshot=snap)

if __name__=='__main__':
    try:
        print(json.dumps(main(sys.argv[1:]),sort_keys=True))
    except Exception as e:
        print(json.dumps(dict(ready=False,reason=str(e) if type(e) is ValueError else type(e).__name__)))
        sys.exit(2)
