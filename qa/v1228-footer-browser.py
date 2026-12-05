"""Offline generated footer and production stylesheet cascade, not full Next/Firebase."""
from pathlib import Path
import json, subprocess, re, base64
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]; public=root/'public'
js="""import fs from 'node:fs';import {publicPageStyles} from './lib/page-presentation.mjs';import {footerColumns,footerSocial,legalFooterMarkup} from './lib/footer-typography-v1228.mjs';const settings={contact:{address:'Santacruz West, Mumbai, Maharashtra, India – 400054',email:'info@shaneryn.com',phone:'+91 91526 66055',whatsapp:'+91 91526 66055'},social:{instagram:'https://www.instagram.com/example/'}};const page=JSON.parse(fs.readFileSync('data/seed/pages/index.json','utf8'));console.log(JSON.stringify({columns:footerColumns(settings,{footerSaved:'<button type="button" data-open-saved>Saved Looks</button>'}),social:footerSocial(settings),legal:legalFooterMarkup(settings),styles:publicPageStyles(page,'index')}));"""
fixture=json.loads(subprocess.check_output(['node','--input-type=module','-e',js],cwd=root))
seed=json.loads((root/'data/seed/pages/index.json').read_text()); soup=BeautifulSoup(seed['bodyHtml'],'html.parser'); footer=soup.select_one('.site-footer'); footer['class'].append('sh1228-footer'); footer.select_one('.footer-grid').replace_with(BeautifulSoup(fixture['columns'],'html.parser')); footer.select_one('.footer-masthead').insert(0,BeautifulSoup(fixture['social'],'html.parser'))
def inline_images(markup):
 s=BeautifulSoup(markup,'html.parser')
 for im in s.select('img[src]'):
  f=public/im['src'].lstrip('/')
  if f.is_file():im['src']='data:image/png;base64,'+base64.b64encode(f.read_bytes()).decode()
 return str(s)
css='\n'.join((public/s).read_text() for s in fixture['styles']);css=re.sub(r'@import[^;]+;','',css)
footer.select_one('.footer-bottom').append(BeautifulSoup('<button type="button" data-sh-cookie-preferences>Cookie preferences</button>','html.parser')); body=inline_images(str(footer)); script=(public/'footer-v1228.js').read_text()
prose='<main><p class="bodycopy">Example editorial description.</p><div class="ld-product-price"><strong>₹11,999</strong></div><input placeholder="Your name"></main>'
html='<!doctype html><html data-color-mode="inverse"><head><meta name="viewport" content="width=device-width, initial-scale=1"><style>'+css+'</style></head><body class="theme-white" data-page="home"><div class="shaneryn-public-site">'+prose+body+'</div><script>'+script+'</script></body></html>'
results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for w,h in [(1440,900),(1024,768),(820,900),(390,844),(320,568)]:
  page=browser.new_page(viewport={'width':w,'height':h});page.set_content(html,wait_until='domcontentloaded');page.wait_for_timeout(150)
  state=page.evaluate('''()=>{const f=document.querySelector('.sh1228-footer'),g=f.querySelector('.sh1228-footer-grid'),s=f.querySelector('.sh1228-social'),l=f.querySelector('.footer-logo'),b=f.querySelector('.footer-bottom'),desc=document.querySelector('.bodycopy'),price=document.querySelector('.ld-product-price strong');return {columns:getComputedStyle(g).gridTemplateColumns,display:getComputedStyle(g).display,open:[...g.querySelectorAll('details')].map(d=>d.open),gridTop:g.getBoundingClientRect().top,socialTop:s.getBoundingClientRect().top,logoTop:l.getBoundingClientRect().top,bottomTop:b.getBoundingClientRect().top,overflow:document.documentElement.scrollWidth>innerWidth,description:getComputedStyle(desc).color,price:getComputedStyle(price).color,lineHeight:getComputedStyle(desc).lineHeight,fontSize:getComputedStyle(desc).fontSize,footerColor:getComputedStyle(g.querySelector('a')).color,footerWeight:getComputedStyle(g.querySelector('a')).fontWeight}}''')
  print(w,state,flush=True)
  assert state['gridTop']<state['socialTop']<state['logoTop']<state['bottomTop'],state
  assert not state['overflow'],state
  assert state['footerWeight']=='300',state
  assert state['description']=='rgb(242, 238, 230)' and state['price']=='rgb(168, 163, 152)',state
  if w>=768:assert all(state['open']) and len(state['columns'].split())==(4 if w>1000 else 2),state
  else:
   assert state['open']==[False,False,False,True],state
   page.locator('[data-sh-footer-section=policies] summary').click();assert page.locator('[data-sh-footer-section=policies]').get_attribute('open') is not None
   assert page.locator('[data-sh-footer-section=policies] a').first.is_visible()
  page.locator('.sh1228-footer').screenshot(path=str(root/f'qa/v1228-footer-{w}.png'),animations='disabled',timeout=5000)
  results.append({'viewport':w,'status':'pass',**state});page.close()
 for w in (1440,390):
  page=browser.new_page(viewport={'width':w,'height':900});legal_css='\n'.join((public/f).read_text() for f in ['shaneryn-pwa-privacy-v1198.css','shaneryn-typography-v1205.css','footer-typography-v1228.css']);page.set_content('<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+legal_css+'</style></head><body><div class="sh-legal-page">'+inline_images(fixture['legal'])+'</div><script>'+script+'</script></body></html>');assert page.locator('.sh1228-footer-col').count()==4;assert page.locator('[data-sh-cookie-preferences]').is_visible();assert page.evaluate('document.documentElement.scrollWidth<=innerWidth');assert page.locator('.sh1228-social').bounding_box()['y']<page.locator('.footer-logo').bounding_box()['y'];results.append({'viewport':w,'type':'legal footer','status':'pass'});page.close()
 browser.close()
(root/'qa/v1228-browser-results.json').write_text(json.dumps(results,indent=2))
