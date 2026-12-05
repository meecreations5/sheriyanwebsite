"""Offline layout fixture: real policy markup, original seed chrome, shared CSS, sample settings. Not Next/Firebase."""
from pathlib import Path
import json, subprocess, re
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]; public=root/'public'
js="""import fs from 'node:fs';import {publicPageStyles} from './lib/page-presentation.mjs';import {policyMarkup,POLICY_SLUGS} from './lib/policy-consistency-v1229.mjs';import {CONTENT_FIELDS} from './lib/content-control.mjs';import {footerColumns,footerSocial} from './lib/footer-typography-v1228.mjs';const page=JSON.parse(fs.readFileSync('data/seed/pages/testimonials.json','utf8'));const settings={contact:{address:'Santacruz West, Mumbai',email:'studio@example.com',whatsapp:'+91 90000 00000'},social:{instagram:'https://www.instagram.com/example/'}};console.log(JSON.stringify({markup:Object.fromEntries(POLICY_SLUGS.map(s=>[s,policyMarkup(s,{},CONTENT_FIELDS)])),columns:footerColumns(settings),social:footerSocial(settings),styles:publicPageStyles(page,'privacy')}));"""
fixture=json.loads(subprocess.check_output(['node','--input-type=module','-e',js],cwd=root));seed=json.loads((root/'data/seed/pages/testimonials.json').read_text());css='\n'.join((public/s).read_text() for s in ['shaneryn-pwa-privacy-v1198.css',*fixture['styles'],'policy-consistency-v1229.css']);css=re.sub(r'@import[^;]+;','',css)
script=(public/'footer-v1228.js').read_text();results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for slug in fixture['markup']:
  soup=BeautifulSoup(seed['bodyHtml'],'html.parser');soup.select_one('main').replace_with(BeautifulSoup(fixture['markup'][slug],'html.parser'));footer=soup.select_one('.site-footer');footer['class'].append('sh1228-footer');footer.select_one('.footer-grid').replace_with(BeautifulSoup(fixture['columns'],'html.parser'));footer.select_one('.footer-masthead').insert(0,BeautifulSoup(fixture['social'],'html.parser'));footer.select_one('.footer-bottom').append(BeautifulSoup('<button type="button" data-sh-cookie-preferences>Cookie preferences</button>','html.parser'))
  html='<!doctype html><html data-color-mode="inverse"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+css+'</style></head><body class="theme-white" data-page="legal-page"><div class="shaneryn-public-site" data-cms-page="'+slug+'">'+str(soup)+'</div><script>'+script+'</script></body></html>'
  for width,height in [(1440,900),(820,900),(390,844),(320,568)]:
   page=browser.new_page(viewport={'width':width,'height':height});page.set_content(html,wait_until='domcontentloaded');page.wait_for_timeout(100)
   state=page.evaluate('''()=>{let m=document.querySelector('.sh1229-policy-main'),p=m.querySelector('.sh-legal-intro'),f=document.querySelector('.sh1228-footer-grid');return {margin:getComputedStyle(document.body).margin,overflow:document.documentElement.scrollWidth>innerWidth,width:m.getBoundingClientRect().width,color:getComputedStyle(p).color,weight:getComputedStyle(p).fontWeight,size:getComputedStyle(p).fontSize,header:document.querySelectorAll('.site-header').length,footer:document.querySelectorAll('.site-footer').length,columns:f.querySelectorAll('details').length}}''')
   assert state['margin']=='0px' and not state['overflow'] and state['header']==state['footer']==1 and state['columns']==4,state
   assert state['color']=='rgb(242, 238, 230)' and state['weight']=='300' and state['size']==('16px' if width<=360 else '17px' if width<=720 else '18px'),state
   assert page.locator('.sh1229-policy-main h1').is_visible()
   if slug=='cookies':assert page.locator('main [data-sh-cookie-preferences]').is_visible()
   results.append({'slug':slug,'viewport':width,'status':'pass',**state});page.close()
 browser.close()
(root/'qa/v1229-browser-results.json').write_text(json.dumps(results,indent=2));print(f'{len(results)} policy layout fixture checks passed')
