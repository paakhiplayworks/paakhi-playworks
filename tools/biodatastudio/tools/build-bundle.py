#!/usr/bin/env python3
"""Embeds the background artwork in bundle.js so PDF/image download works when the page is opened by double-click. For a hosted site use --no-embed (smaller bundle.js).
Run after adding/editing a template, background or locale:  python3 tools/build-bundle.py
Packs templates, backgrounds catalogue and translations into bundle.js (works without fetch(), e.g. file://) and warns about broken entries."""
import json,os,glob,sys
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
def load(p):
    try: return json.load(open(f'{R}/{p}',encoding='utf-8'))
    except Exception as x: print('ERROR reading',p,'->',x); return None
cat=load('templates/catalog.json') or {}
if not isinstance(cat.get('templates'),list):
    print('ERROR: templates/catalog.json has no "templates" list. Is the backgrounds catalogue in this folder by mistake?'); cat={'templates':[]}
T=[]
for e in cat['templates']:
    if e.get('active')==False: continue
    c=load(f"templates/{e['path']}/config.json")
    if not c or c.get('active')==False: continue
    miss=[k for k in('id','colors','fonts','layout') if k not in c]
    if miss: print('WARNING template',e['path'],'is missing',miss); continue
    c['_dir']=c['_d']=f"templates/{e['path']}/"; c['label']=e.get('label') or c.get('name') or c['id']
    for f in (c.get('preview'),c.get('css')):
        if f and not os.path.exists(f"{R}/{c['_dir']}{f}"): print('WARNING missing file',c['_dir']+f)
    T.append(c)
bc=load('backgrounds/catalog.json') or {}
if not isinstance(bc.get('backgrounds'),list):
    print('NOTE: backgrounds/catalog.json missing or has no "backgrounds" list'); bc={'backgrounds':[]}
BG=[];ART={}
for b in bc['backgrounds']:
    if b.get('active')==False or not b.get('id') or not (b.get('path') or b.get('folder')): continue
    folder=b.get('folder') or b.get('path') or b['id']; img=b.get('image') or 'background.png'
    if not os.path.exists(f'{R}/backgrounds/{folder}/{img}'): print(f'WARNING missing image backgrounds/{folder}/{img} (folder and file names are case-sensitive)')
    BG.append(b)
    p=f'{R}/backgrounds/{folder}/{img}'
    if os.path.exists(p) and '--no-embed' not in sys.argv:
        import base64,io
        raw=open(p,'rb').read(); ext=img.rsplit('.',1)[-1].lower(); mime={'jpg':'jpeg','jpeg':'jpeg','png':'png','webp':'webp'}.get(ext,'png')
        try:  # shrink to A4 @ 200 dpi so bundle.js stays small (needs Pillow; otherwise the original file is embedded)
            from PIL import Image
            im=Image.open(io.BytesIO(raw)); im.thumbnail((1654,2339))
            out=io.BytesIO()
            if im.mode in('RGBA','LA','P'): im.save(out,'PNG',optimize=True); mime='png'
            else: im.convert('RGB').save(out,'JPEG',quality=90); mime='jpeg'
            if len(out.getvalue())<len(raw): raw=out.getvalue()
        except Exception: pass
        ART[b['id']]='data:image/'+mime+';base64,'+base64.b64encode(raw).decode()
L={os.path.basename(p)[:-5]:json.load(open(p,encoding='utf-8')) for p in glob.glob(f'{R}/locales/*.json')}
open(f'{R}/bundle.js','w',encoding='utf-8').write('window.BUNDLE='+json.dumps({'templates':T,'locales':L,'backgrounds':BG,'artwork':ART},ensure_ascii=False,separators=(',',':'))+';')
print('bundle.js:',len(T),'templates,',len(BG),'backgrounds,',len(L),'languages')
