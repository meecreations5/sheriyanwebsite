"""Offline Chromium fixtures using original seed markup and the shared spacing module.
Does not run Next.js or live Firebase; applies the same text-comment edits as CMS preview.
"""
from pathlib import Path
import json, re, subprocess
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
root=Path(__file__).resolve().parents[1]
module=(root/'lib/cms-spacing.mjs').read_text().replace('export ','')
fixtures=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import fs from 'node:fs';import {publicPageStyles} from './lib/page-presentation.mjs';import {policyMarkup,POLICY_SLUGS} from './lib/policy-consistency-v1229.mjs';import {CONTENT_FIELDS} from './lib/content-control.mjs';const seed=Object.fromEntries(fs.readdirSync('data/seed/pages').map(f=>{const p=JSON.parse(fs.readFileSync('data/seed/pages/'+f));return [p.slug,{...p,styles:publicPageStyles(p,p.slug)}]}));console.log(JSON.stringify({seed,policy:Object.fromEntries(POLICY_SLUGS.map(s=>[s,policyMarkup(s,{},CONTENT_FIELDS)]))}));"],cwd=root))
results=[]
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 page=browser.new_page(viewport={'width':1440,'height':900});page.route('**/*',lambda route:route.abort())
 for slug,data in fixtures['seed'].items():
  soup=BeautifulSoup(data['bodyHtml'],'html.parser');main=soup.select_one('main');main['data-sh-cms-page-heading']=data['name'];target=main.select_one('h1[data-cms-text-refs],h2[data-cms-text-refs]')
  assert target is not None,slug
  target['data-test-heading']='1'
  css='\n'.join((root/'public'/s).read_text() for s in data['styles']);css=re.sub(r'@import[^;]+;','',css)
  html=f'<!doctype html><html data-color-mode="inverse"><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>{css}</style></head><body class="theme-white" data-page="{data["bodyAttrs"]["data-page"]}"><div class="shaneryn-public-site">{soup}</div></body></html>'
  for width in ([1440,820,390,320] if slug=='contact' else [1440,390]):
   page.set_viewport_size({'width':width,'height':900});page.set_content(html,wait_until='domcontentloaded');page.add_script_tag(content=module+'\nwindow.refreshSpacing=refreshCmsPreviewSpacing;');
   result=page.evaluate('''()=>{const root=document.querySelector('.shaneryn-public-site'),heading=root.querySelector('[data-test-heading]'),initial=heading.getBoundingClientRect().height;const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);const text=[];while(walker.nextNode())text.push([walker.currentNode,walker.currentNode.data]);const patches={};for(const e of [heading,...heading.querySelectorAll('[data-cms-text-refs]')])for(const id of (e.dataset.cmsTextRefs||'').split(/\\s+/).filter(Boolean))patches[id]={value:'',visible:false};for(const [n] of text)n.data='';window.refreshSpacing(root,patches);const collapsed=heading.getBoundingClientRect().height,marked=heading.dataset.shCmsEmpty==='true',fallback=root.querySelector('[data-sh-cms-heading-fallback]');const fallbackDuring=!!fallback&&!fallback.hidden;const controlsHidden=[...root.querySelectorAll('input,select,textarea,button,[aria-live],img,video')].filter(e=>e.hasAttribute('data-sh-cms-empty')).length;for(const [n,v] of text)n.data=v;window.refreshSpacing(root,{});return {initial,collapsed,marked,restored:heading.getBoundingClientRect().height,restoredMarker:heading.hasAttribute('data-sh-cms-empty'),controlsHidden,fallbackDuring,fallbackAfter:!!fallback&&!fallback.hidden}}''')
   assert result['marked'] and result['collapsed']==0 and not result['restoredMarker'] and result['controlsHidden']==0 and not result['fallbackAfter'],(slug,width,result)
   if slug=='contact': assert result['initial']>0 and abs(result['restored']-result['initial'])<1 and result['fallbackDuring'],(slug,width,result)
   results.append({'page':slug,'width':width,**result})
 for slug,markup in fixtures['policy'].items():
  page.set_content('<div class="shaneryn-public-site">'+markup+'</div>');page.add_style_tag(content=(root/'public/cms-spacing-v12210.css').read_text());page.add_script_tag(content=module+'\nwindow.refreshSpacing=refreshCmsPreviewSpacing;');
  state=page.evaluate('''()=>{const root=document.querySelector('.shaneryn-public-site'),main=root.querySelector('main');main.setAttribute('data-sh-cms-page-heading','Policy');const h=main.querySelector('h1');h.setAttribute('data-sh-cms-copy','policy');h.textContent=' ';window.refreshSpacing(root,{});return {collapsed:h.getBoundingClientRect().height===0,fallback:!!main.querySelector('[data-sh-cms-heading-fallback]'),cookieButton:!main.querySelector('[data-sh-cookie-preferences]')?.hasAttribute('data-sh-cms-empty')}}''');assert all(state.values()),(slug,state);results.append({'page':slug,**state})
 browser.close()
(root/'qa/v12210-browser-results.json').write_text(json.dumps(results,indent=2));print(f'{len(results)} offline Chromium template checks passed')
