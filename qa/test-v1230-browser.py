import json,subprocess
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
policies=['privacy','cookies','terms','delivery-shipping','return-exchange']
# Use actual seed HTML and registered CSS in cascade order. Policy body is rendered
# with the real pure policy renderer; global header/footer still use seed fixtures.
js="""import fs from 'node:fs';import {publicPageStyles} from './lib/page-presentation.mjs';import {policyMarkup} from './lib/policy-consistency-v1229.mjs';import {CONTENT_FIELDS} from './lib/content-control.mjs';const out={};for(const f of fs.readdirSync('data/seed/pages').filter(x=>x.endsWith('.json'))){const p=JSON.parse(fs.readFileSync('data/seed/pages/'+f));out[p.slug]={...p,styles:publicPageStyles(p,p.slug)}}for(const slug of ['privacy','cookies','terms','delivery-shipping','return-exchange']){const p=out.testimonials;out[slug]={...p,bodyAttrs:{class:'theme-white','data-page':'legal-page'},policyBody:policyMarkup(slug,{},CONTENT_FIELDS),styles:publicPageStyles(p,slug)}}console.log(JSON.stringify(out));"""
data=json.loads(subprocess.check_output(['node','--input-type=module','-e',js],cwd=root,text=True))
widths=[320,360,390,430,768,1024,1440,1920]
results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':1440,'height':900});page.route('**/*',lambda r:r.abort())
 for slug,model in data.items():
  html=BeautifulSoup(model['bodyHtml'],'html.parser')
  if slug in policies:html.select_one('main').replace_with(BeautifulSoup(model['policyBody'],'html.parser'))
  # Seed forms are not full server output. Exercise native markup for known light surfaces.
  if slug in ['styling-services','appointment'] and html.select_one('#book-appointment'):html.select_one('#book-appointment')['data-sh-surface']='light'
  sheets=''.join('<style>'+ (root/'public'/s).read_text()+'</style>' for s in model['styles'])
  doc='<!doctype html><html data-color-mode="inverse"><head><meta name="viewport" content="width=device-width,initial-scale=1">'+sheets+'</head><body data-page="'+model['bodyAttrs']['data-page']+'" class="theme-white"><div class="shaneryn-public-site">'+str(html)+'</div></body></html>'
  page.set_content(doc,wait_until='domcontentloaded')
  for w in widths:
   page.set_viewport_size({'width':w,'height':900})
   result=page.evaluate('''()=>{const r=document.querySelector('.shaneryn-public-site');const t=getComputedStyle(r);const form=[...r.querySelectorAll('#ep-contact-form,#v67-appointment-form,#cv3-measure-form')].find(e=>e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0);const inp=form&&[...form.querySelectorAll('input:not([type=hidden],[type=file],[type=checkbox],[type=radio])')].find(e=>e.getBoundingClientRect().width>0);const field=inp?{height:inp.getBoundingClientRect().height,font:getComputedStyle(inp).fontSize,color:getComputedStyle(inp).color,background:getComputedStyle(inp).backgroundColor}:null;const h=[...r.querySelectorAll('main h1')].find(x=>x.getBoundingClientRect().height>0);return {scrollWidth:document.documentElement.scrollWidth,overflow:document.documentElement.scrollWidth>innerWidth+1,bodySize:t.getPropertyValue('--sh-body-size').trim(),heading:h?getComputedStyle(h).fontSize:null,field}}''')
   results.append({'page':slug,'width':w,**result})
 browser.close()
(root/'qa/v1230-browser-results.json').write_text(json.dumps(results,indent=2))
print(json.dumps({'checks':len(results),'overflow':[(x['page'],x['width'],x['scrollWidth']) for x in results if x['overflow']],'fieldExamples':[x for x in results if x['page'] in ['contact','styling-services','appointment'] and x['width'] in [390,1440]]},indent=2))
