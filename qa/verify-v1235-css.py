"""Offline Chromium parity for stylesheet parsing and template layout.
Inline styles (no network) are intentional: this is not a live-site test.
Run from project root with Python Playwright and Chromium installed.
"""
import json, os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path.cwd(); manifest=json.loads((root/'data/public-css-bundles.json').read_text())
results={'scope':'Offline Chromium inline CSSOM and static seed-markup layout parity. No Next.js runtime, published Firebase, loaded external assets/fonts or client scripts.','cssom':[],'layout':[]}
try:
 with sync_playwright() as pw:
  browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
  context=browser.new_context(viewport={'width':1440,'height':900},reduced_motion='reduce')
  context.route('**/*',lambda route: route.abort())
  page=context.new_page()
  def load(slug,variant,layout=False):
   p=root/'data/seed/pages'/f'{slug}.json'; seed=json.loads((p if p.exists() else root/'data/seed/pages/testimonials.json').read_text())
   files=manifest[slug]['sheets' if variant=='before' else 'files']
   styles=''.join('<style>'+ (root/'public'/f).read_text()+'</style>' for f in files)
   attrs=seed['bodyAttrs']; body_page=attrs.get('data-page','') if p.exists() else 'legal-page'
   body=seed['bodyHtml'] if layout else '<main>CSS parser test</main>'
   html=f'<!doctype html><html lang="en" data-color-mode="inverse"><head><meta name="viewport" content="width=device-width,initial-scale=1">{styles}</head><body class="{attrs.get("class", "theme-white")}" data-page="{body_page}"><div class="shaneryn-public-site" data-cms-page="{slug}">{body}</div></body></html>'
   page.set_content(html,wait_until='load',timeout=12000)
  def rules(): return page.evaluate('() => Array.from(document.styleSheets).flatMap(s=>Array.from(s.cssRules).map(r=>r.cssText))')
  for slug in manifest:
   load(slug,'before'); before=rules(); load(slug,'after'); after=rules(); assert before==after, f'CSSOM mismatch: {slug}'
   results['cssom'].append({'route':slug,'rules':len(before),'identical':True}); print('CSSOM PASS',slug,len(before),flush=True)
  def snapshot(): return page.evaluate("""async () => {await document.fonts.ready;return Array.from(document.querySelectorAll('.shaneryn-public-site, .shaneryn-public-site *')).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return [e.tagName,...[r.x,r.y,r.width,r.height].map(v=>Math.round(v*100)/100),s.display,s.position,s.fontFamily,s.fontSize,s.color,s.backgroundColor,s.objectFit,s.gridTemplateColumns]})}""")
  for slug in ('index','bespoke','story','look','contact','collection'):
   for width in (390,820,1440):
    page.set_viewport_size({'width':width,'height':900}); load(slug,'before',True); before=snapshot(); load(slug,'after',True); after=snapshot(); assert before==after, f'Layout mismatch: {slug} {width}'
    results['layout'].append({'route':slug,'width':width,'elements':len(before),'identical':True}); print('LAYOUT PASS',slug,width,len(before),flush=True)
  browser.close()
finally:
 (root/'qa/v1235-css-browser-results.json').write_text(json.dumps(results,indent=2)+'\n')
print('PASS',len(results['cssom']),'CSSOM and',len(results['layout']),'layout comparisons')
