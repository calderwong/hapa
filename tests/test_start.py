"""Run with python3 -B tests/test_start.py. No service or network."""
from pathlib import Path
import json, runpy, tempfile, unittest

root=Path(__file__).resolve().parents[1]
gate=runpy.run_path(str(root/'bin/hapa-start.py'))

class Start(unittest.TestCase):
    def test_managed_pickup(self):
        with tempfile.TemporaryDirectory() as tmp:
            p=Path(tmp)
            (p/'.git').mkdir()
            (p/'docs').mkdir()
            for src in gate['SOURCES']:
                (p/'docs'/(src+'.md')).write_text(src)
            for name in ('README.md','AGENTS.md','owner.md'):
                (p/name).write_text('current')
            (p/'hapa-node.json').write_text('{"id":"sample"}')
            (p/'board').write_text('{"id":"issue","revision":4,"status":"now"}')
            (p/'registry').write_text(json.dumps(dict(records={'node:1':{}},rows=[
                dict(uid='node:1',declared='sample',repos=['7'])],
                repos={'7':dict(full_name='example/project',visibility='private')})))
            t=dict.fromkeys(gate['FIELDS'],'fixture')
            t.update(grounding=tmp,checkout=tmp,board='issue',boardSource=str(p/'board'),node='sample',
                     ownerDocs=['owner.md'],registry=str(p/'registry'),repoId=7,repo='example/project',visibility='private')
            def live(task):
                return dict(status='verified',head='fixture')
            receipt=dict(at=10,stage='acknowledged',snapshot=gate['snapshot'](t,live))
            def run(task=t,r=receipt,clock=11):
                return gate['verify'](task,r,live,lambda:clock)
            self.assertTrue(run()['ready'])
            for args in [dict(r={}),dict(clock=1811),dict(task=dict(t,repo='other/project')),
                         dict(task=dict(t,context='new')),dict(task=dict(t,board='another'))]:
                with self.assertRaises(ValueError): run(**args)
            (p/'owner.md').write_text('changed')
            with self.assertRaisesRegex(ValueError,'changed'): run()
            (p/'owner.md').unlink()
            with self.assertRaisesRegex(ValueError,'required_source'): run()

if __name__=='__main__':
    unittest.main()
