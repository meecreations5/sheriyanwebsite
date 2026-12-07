import json, subprocess
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
model=json.loads((root/'data/seed/pages/index.json').read_text())
styles=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import fs from 'node:fs';import {publicPageStyles} from './lib/page-presentation.mjs';console.log(JSON.stringify(publicPageStyles(JSON.parse(fs.readFileSync('data/seed/pages/index.json')),'index')));"],cwd=root,text=True))
html=BeautifulSoup(model['bodyHtml'],'html.parser')
sheets=''.join('<style>'+ (root/'public'/s).read_text()+'</style>' for s in styles)
doc='<!doctype html><html data-color-mode="inverse"><head><meta name="viewport" content="width=device-width,initial-scale=1">'+sheets+'</head><body data-page="home" class="theme-white"><div class="shaneryn-public-site">'+str(html)+'</div></body></html>'
results=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox']);page=b.new_page();page.route('**/*',lambda r:r.abort())
 for w in [320,390,768,1440]:
  page.set_viewport_size({'width':w,'height':900})
  for mode in ['all','no-statement','no-heading','no-logo','one-cta','no-cta','cta-only']:
   page.set_content(doc)
   page.evaluate('''mode=>{const hide=(s)=>document.querySelector(s).setAttribute('data-sh-cms-empty','true');if(['no-statement','cta-only'].includes(mode))hide('#closure .closure-v62-kicker');if(['no-heading','cta-only'].includes(mode))hide('#closure-heading');if(['no-logo','cta-only'].includes(mode))document.querySelector('#closure .closure-mark img').style.setProperty('display','none','important');if(['one-cta','no-cta'].includes(mode))hide('#closure .closure-actions a:first-child');if(mode==='no-cta')hide('#closure .closure-actions a:last-child');}''',mode)
   r=page.evaluate('''()=>{const q=s=>document.querySelector('#closure '+s),box=e=>e.getBoundingClientRect(),vis=e=>getComputedStyle(e).display!=='none'&&box(e).height>0;const c=document.querySelector('#closure'),mark=q('.closure-mark'),statement=q('.closure-v62-kicker'),heading=q('.closure-v59-heading'),actions=q('.closure-actions'),links=[...actions.querySelectorAll('a')].filter(vis),nodes=[mark,statement,heading,actions].filter(vis);return {padding:getComputedStyle(c).paddingTop,paddingBottom:getComputedStyle(c).paddingBottom,statementFont:getComputedStyle(statement).fontSize,visible:nodes.map(e=>e.className),gaps:nodes.slice(1).map((e,i)=>Math.round(box(e).top-box(nodes[i]).bottom)),actionsWidth:box(actions).width,buttons:links.map(e=>({width:box(e).width,height:box(e).height})),overflow:document.documentElement.scrollWidth>innerWidth+1}}''')
   assert not r['overflow'],(w,mode,r)
   assert r['padding']==('40px' if w<768 else '64px'),(w,mode,r)
   assert r['paddingBottom']==r['padding'],(w,mode,r)
   assert r['statementFont']==('13px' if w<768 else '14px'),(w,mode,r)
   assert all(x['height']>=(48 if w<768 else 50) for x in r['buttons']),(w,mode,r)
   if mode=='all':assert r['gaps']==([20,20,24] if w<768 else [24,24,28]),(w,mode,r)
   if mode=='one-cta':assert len(r['buttons'])==1 and abs(r['buttons'][0]['width']-r['actionsWidth'])<2,(w,mode,r)
   if mode=='no-cta':assert not any('closure-actions' in x for x in r['visible']),(w,mode,r)
   if mode in ['no-logo','cta-only']:assert 'closure-mark' not in r['visible'],(w,mode,r)
   results.append({'width':w,'mode':mode,**r})
 b.close()
(root/'qa/v1231-closure-results.json').write_text(json.dumps(results,indent=2));print('PASS',len(results),'closure layout and CMS visibility fixtures')
