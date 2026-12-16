#!/usr/bin/env python3
"""Run once on a machine with internet: python3 tools/fetch-vendor.py
Downloads html2canvas, jsPDF and all web fonts into vendor/ and fonts/ so the site needs no CDN.
If a local file is missing, the site automatically falls back to the original CDN / Google Fonts."""
import os,re,hashlib,urllib.request as U
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36'
def get(u): return U.urlopen(U.Request(u,headers={'User-Agent':UA}),timeout=60).read()
LIBS={'vendor/html2canvas.min.js':'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
      'vendor/jspdf.umd.min.js':'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'}
for p,u in LIBS.items():
    d=get(u); assert len(d)>1000; os.makedirs(os.path.dirname(f'{R}/{p}'),exist_ok=True); open(f'{R}/{p}','wb').write(d); print('ok',p)
FAM=['Cormorant+Garamond:wght@500;600;700','Lora:wght@400;600','Inter:wght@400;500;600','Playfair+Display:wght@500;700','Noto+Serif+Devanagari:wght@400;600']+\
    ['Noto+Sans+%s:wght@400;600'%x for x in 'Devanagari Gurmukhi Gujarati Bengali Tamil Telugu Kannada Malayalam'.split()]
css=get('https://fonts.googleapis.com/css2?'+'&'.join('family='+f for f in FAM)+'&display=swap').decode()
os.makedirs(f'{R}/fonts/files',exist_ok=True)
def sub(m):
    u=m.group(1); n=hashlib.sha1(u.encode()).hexdigest()[:12]+'.woff2'
    fp=f'{R}/fonts/files/{n}'
    if not os.path.exists(fp): open(fp,'wb').write(get(u))
    return f'url(files/{n})'
css=re.sub(r'url\((https://fonts\.gstatic\.com/[^)]+)\)',sub,css)
open(f'{R}/fonts/fonts.css','w').write(css); print('ok fonts/fonts.css')
