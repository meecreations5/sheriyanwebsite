"""Offline browser fixture: real contact seed, production CSS cascade and tab script.
Does not execute Next.js SSR, Firebase uploads or submit forms."""
from pathlib import Path
import json, mimetypes, subprocess, base64, re
from urllib.parse import urlparse, unquote
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]; public=root/'public'
seed=json.loads((root/'data/seed/pages/contact.json').read_text())
styles=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import fs from 'node:fs';import {publicPageStyles} from './lib/page-presentation.mjs';console.log(JSON.stringify(publicPageStyles(JSON.parse(fs.readFileSync('data/seed/pages/contact.json','utf8')),'contact')));"],cwd=root))
soup=BeautifulSoup(seed['bodyHtml'],'html.parser'); contact=soup.select_one('.ep-contact-main')
# Only the new SSR attributes are simulated; form and image markup come from the seed.
contact.select_one('.ep-contact-panel')['data-sh-contact-watermark']='on'
contact.select_one('.ep-contact-panel')['style']='--sh-contact-watermark-opacity:0.06'
def data(path):
 f=public/path.lstrip('/')
 return 'data:'+(mimetypes.guess_type(f)[0] or 'application/octet-stream')+';base64,'+base64.b64encode(f.read_bytes()).decode()
logo=data('assets/brand/shaneryn-monogram-outline.svg')
for img in contact.select('img[src]'):
 if (public/img['src'].lstrip('/')).is_file():img['src']=data(img['src'])
css='\n'.join((public/s).read_text() for s in styles)
css=re.sub(r'@import[^;]+;', '',css).replace("/assets/brand/shaneryn-monogram-outline.svg",logo)
html='<!doctype html><html data-color-mode="inverse"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+css+'</style></head><body class="theme-white" data-page="contact-page"><div class="shaneryn-public-site"><main>'+str(contact)+'</main></div><script>'+(public/'mobile-inner-v69.js').read_text()+'</script></body></html>'
results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,h in [(1848,832),(1440,900),(820,900),(390,844),(320,568)]:
  page=browser.new_page(viewport={'width':w,'height':h},reduced_motion='reduce')
  page.set_content(html,wait_until='load');
  frame=page.locator('.ep-contact-visual'); panel=page.locator('.ep-contact-panel'); enq=page.locator('#ep-contact-form'); appt=page.locator('#v67-appointment-form');
  assert enq.is_visible() and not appt.is_visible()
  enq.locator('[name=name]').fill('Test enquiry')
  def state():return page.evaluate('''()=>{const f=document.querySelector('.ep-contact-visual'),i=f.querySelector('img'),p=document.querySelector('.ep-contact-panel'),a=document.querySelector('#v67-appointment-form'),r=f.getBoundingClientRect(),s=getComputedStyle(i),wm=getComputedStyle(p,'::before');return {w:r.width,h:r.height,crop:s.objectPosition,fit:s.objectFit,src:i.currentSrc.slice(0,100),loaded:i.complete&&i.naturalWidth>0,imageHidden:getComputedStyle(f).display==='none',watermark:wm.backgroundImage.startsWith('url(\"data:image/svg+xml;base64,'),opacity:Number(wm.opacity),pointerEvents:wm.pointerEvents,watermarkWidth:wm.width,watermarkHeight:wm.height,watermarkFit:wm.backgroundSize,watermarkY:wm.top,formBg:getComputedStyle(a).backgroundColor,panelHeight:p.getBoundingClientRect().height,overflow:document.documentElement.scrollWidth>innerWidth}}''')
  before=state();page.locator('[data-v69-contact-tab=appointment]').click();assert appt.is_visible() and not enq.is_visible();after=state()
  assert before['watermark'] and after['watermark'] and before['opacity']==after['opacity']==.06 and after['pointerEvents']=='none',(w,before,after)
  assert after['watermarkFit']=='contain' and abs(float(after['watermarkWidth'][:-2])/float(after['watermarkHeight'][:-2])-315/488)<.002,after
  assert float(after['watermarkY'][:-2])>=float(after['watermarkHeight'][:-2])/2,after
  assert after['formBg']=='rgba(0, 0, 0, 0)',after
  assert before['watermarkY']==after['watermarkY'] and before['watermarkWidth']==after['watermarkWidth']
  if w>=768:
   assert before['loaded'] and before['w']>0 and before['h']>0
   for k in ['w','h','crop','fit','src']:assert before[k]==after[k],(w,k,before,after)
  else: assert before['imageHidden'] and after['imageHidden']
  assert not before['overflow'] and not after['overflow'],(w,before,after)
  page.locator('[data-v69-contact-tab=enquiry]').click();assert enq.is_visible() and enq.locator('[name=name]').input_value()=='Test enquiry'
  panel.evaluate("el=>el.style.setProperty('--sh-contact-watermark-opacity','.10')");assert state()['opacity']==.10
  panel.evaluate("el=>el.setAttribute('data-sh-contact-watermark','off')");assert panel.evaluate("el=>getComputedStyle(el,'::before').content")=='none'
  results.append({'viewport':f'{w}x{h}','pass':True,'before':before,'after':after,'enquiryDataRetained':True,'watermarkDisableWorks':True})
  page.close()
 browser.close()
(root/'qa/v1227-browser-results.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
