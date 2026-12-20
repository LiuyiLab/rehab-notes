"""使用 Python 3、NSIS 3 和本地 BGE 资源构建。"""
import base64, hashlib, json, os, subprocess
from pathlib import Path
root=Path(__file__).resolve().parent
os.chdir(root)
assets=root.parent/'app'/'assets'
meta=json.loads((assets/'bge-index.js').read_text()[len('window.paBgeMeta('):].strip()[:-2])
assert meta['parts']==31 and len(list(assets.glob('bge-*.js')))==32
assert hashlib.sha256(base64.b64decode(meta['vecs'])).hexdigest()==meta['hashIndex']
h=hashlib.sha256()
for i in range(meta['parts']):
    content=(assets/f'bge-{i:02d}.js').read_text().strip()
    assert content.startswith(f'window.paBgeChunk({i},"') and content.endswith('");')
    h.update(base64.b64decode(content.split('"')[1],validate=True))
assert h.hexdigest()==meta['sha256']=='354763b9b1357bc9c44f62c6be2276321081ed2567773608c0d0785b61d5a026'
print(meta['model'],len(meta['keys']),'OK',flush=True)
Path('license-utf8.txt').write_bytes((root.parent/'LICENSE').read_text(encoding='utf-8').encode('utf-8-sig'))
for f in ['launcher.nsi','setup.nsi']:
    subprocess.run([os.environ.get('MAKENSIS','makensis'),'-INPUTCHARSET','UTF8',f],check=True)
