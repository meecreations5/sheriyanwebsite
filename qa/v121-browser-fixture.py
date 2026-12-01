"""Offline browser fixture. Uses data URLs, no live website or Firebase.
Run using Python Playwright and Chromium available on the test machine.
"""
from pathlib import Path
from base64 import b64encode
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
manifest=json.loads((root/'data/optimized-images.json').read_text())
item=manifest['/assets/bespoke-bridal-secondary.png']
variants=[('data:image/webp;base64,'+b64encode((root/'public'/v['src'].lstrip('/')).read_bytes()).decode(),v['width']) for v in item['variants']]
results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for width in [390,768,1440]:
  page=browser.new_page(viewport={'width':width,'height':900},device_scale_factor=1)
  page.set_content('<meta name="viewport" content="width=device-width, initial-scale=1"><img id="photo" alt="Bridal photograph" style="width:60vw;height:auto">')
  actual=page.evaluate('''async variants=>{const img=document.querySelector('img');img.sizes='(max-width: 767px) 100vw, 60vw';img.srcset=variants.map(v=>v[0]+' '+v[1]+'w').join(', ');img.src=variants[0][0];await img.decode();return variants.find(v=>v[0]===img.currentSrc)?.[1]}''',variants)
  assert actual in [v[1] for v in variants]
  order=page.evaluate('''async()=>{window.order=[];await Promise.all(['one','two','three'].map(name=>new Promise(resolve=>{const el=document.createElement('script');el.async=false;el.src=URL.createObjectURL(new Blob(['window.order.push('+JSON.stringify(name)+')'],{type:'text/javascript'}));el.onload=resolve;document.body.appendChild(el)})));return window.order}''')
  assert order==['one','two','three'];results.append({'viewport':width,'selectedVariantWidth':actual,'orderedScripts':order,'passed':True});page.close()
 browser.close()
(root/'qa/v121-browser-results.json').write_text(json.dumps({'scope':'offline browser fixture only; no live navigation or Firebase','results':results},indent=2)+'\n');print(json.dumps(results))
