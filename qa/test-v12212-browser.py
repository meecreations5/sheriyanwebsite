import json,re,subprocess
from pathlib import Path
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
base=json.loads((root/'data/seed/pages/bespoke.json').read_text())
contact=json.loads((root/'data/seed/pages/contact.json').read_text())
soup=BeautifulSoup(base['bodyHtml'],'html.parser')
measurement=soup.select_one('#measurement-studio')
if not measurement: raise RuntimeError('Measurement fixture not found')
form=measurement.select_one('#cv3-measure-form')
details=re.search(r'const details=`(<div class="v119-bespoke-customer".*?</div>)`;', (root/'lib/final-feedback-v119.mjs').read_text(),re.S).group(1)
form.insert_after(BeautifulSoup(details,'html.parser'))
# Reproduce the server-generated booking structure in a DOM fixture; the actual
# browser controllers and full published stylesheet cascade are used below.
booking=BeautifulSoup(contact['bodyHtml'],'html.parser').select_one('#book-appointment')
for a in ['hidden','aria-hidden','data-v69-contact-panel']: booking.attrs.pop(a,None)
booking['class'].append('v119-bespoke-booking'); booking.select_one('#v67-book-title').string='Book Your Appointment'
for el in booking.select('.v67-book-note,#v67-book-copy,.v67-book-editorial > .ep-kicker,.v67-book-editorial > p'): el.decompose()
bookingform=booking.select_one('form');bookingform['data-sh-bespoke-appointment']='true';bookingform.select_one('#v67-book-service').clear();bookingform.select_one('#v67-book-service').append(BeautifulSoup('<option value="Bespoke" selected>Bespoke</option>','html.parser'))
bookingform.select_one('#v67-book-phone')['required']='required'
bookingform.append(BeautifulSoup('<aside class="sh1224-assistance"><p>Contact the studio</p><a href="mailto:studio@example.com">Email</a><a href="https://wa.me/919000000000">WhatsApp</a><a href="https://instagram.com/example/">Instagram</a></aside>','html.parser'))
for el in measurement.select('.v51-bespoke-handoff'):el.decompose()
styles=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {publicPageStyles} from './lib/page-presentation.mjs';import fs from 'node:fs';console.log(JSON.stringify(publicPageStyles(JSON.parse(fs.readFileSync('data/seed/pages/bespoke.json')), 'bespoke')));"],cwd=root,text=True))
shared=subprocess.check_output(['node','--input-type=module','-e',"import {BESPOKE_GARMENTS,measurementNames} from './lib/bespoke-measurements.mjs';console.log('window.SHANERYN_BESPOKE_GARMENTS='+JSON.stringify(BESPOKE_GARMENTS)+';window.SHANERYN_MEASUREMENT_NAMES='+measurementNames.toString()+';');"],cwd=root,text=True)
products=json.loads((root/'data/seed/products.json').read_text());shared+='window.SHANERYN_LOOKS='+json.dumps(products)+';window.SHANERYN_COPY=(k,f)=>f;'
html='<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">'+''.join('<style>'+ (root/'public'/s).read_text()+'</style>' for s in styles if (root/'public'/s).exists())+'</head><body data-page="bespoke-page" class="'+base.get('bodyAttrs',{}).get('class','theme-white')+'"><div class="shaneryn-public-site"><main>'+str(measurement)+str(booking)+'</main></div></body></html>'
results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for width in [1440,820,390,320]:
  page=browser.new_page(viewport={'width':width,'height':900});calls=[];errors=[]
  def route(r):
   if r.request.url.endswith('/api/requests'):
    calls.append(r.request.post_data_json);r.fulfill(status=201,content_type='application/json',body='{"ok":true,"reference":"SH-TEST"}')
   elif r.request.url=='http://127.0.0.1:8765/bespoke':r.fulfill(status=200,content_type='text/html',body=html)
   else:r.abort()
  page.route('**/*',route);page.on('pageerror',lambda error:errors.append(str(error)))
  page.set_content(html,wait_until='domcontentloaded');page.add_script_tag(content=shared+"window.__calls=[];window.fetch=async (url,opts)=>{window.__calls.push(JSON.parse(opts.body));return {ok:true,json:async()=>({ok:true,reference:'SH-TEST'})}};")
  for script in ['feedback-v3.js','shaneryn-final-v119.js','contact-v67.js','cms-public-forms.js','shaneryn-feedback-v1195.js']:
   page.add_script_tag(content=(root/'public'/script).read_text())
  assert page.locator('#measure-select').input_value()==''
  page.select_option('#measure-select','Occasion Wear');inputs=page.locator('#cv3-measure-fields input[data-measure-key]');assert inputs.count()==9
  assert inputs.evaluate_all('(a)=>a.every(x=>x.required)')
  page.locator('#v119-bespoke-name').fill('Fixture Customer');page.locator('#v119-bespoke-email').fill('test@example.com');page.locator('#v119-bespoke-phone').fill('+919000000000')
  page.locator('#v119-bespoke-occasion').fill('Description does not replace measurements');page.locator('#v119-bespoke-submit').evaluate('(b)=>b.click()');assert page.evaluate("window.__calls.length")==0
  assert 'required measurements' in page.locator('#v119-bespoke-status').inner_text()
  for inp in inputs.all():inp.fill('32.5')
  inputs.last.fill('0');page.locator('#v119-bespoke-submit').evaluate('(b)=>b.click()');assert page.evaluate("window.__calls.length")==0
  inputs.last.fill('32.5');page.locator('#v119-bespoke-submit').evaluate('(b)=>b.click()');page.wait_for_function("document.querySelector('#v119-bespoke-status').textContent.includes('SH-TEST')");assert page.evaluate("window.__calls.length")==1
  assert page.evaluate('Object.keys(window.__calls[0].fields.measurements).length')==9
  page.locator('[data-measure-mode="look"]').evaluate('(b)=>b.click()');page.select_option('#measure-select',products[0]['id']);assert page.locator('#cv3-measure-fields input').count()>0
  page.locator('[data-measure-mode="garment"]').evaluate('(b)=>b.click()');assert page.locator('#cv3-measure-fields input').first.input_value()=='32.5'
  box=page.locator('#v67-appointment-form').bounding_box();cols=page.locator('.v67-appointment-layout').evaluate('(el)=>getComputedStyle(el).gridTemplateColumns');overflow=page.evaluate('document.documentElement.scrollWidth > innerWidth+1');assert not overflow,(width,overflow)
  assert box['width']>min(260,width-50);assert page.locator('#v119-service-mode-note').count()==0;assert page.locator('#v67-book-copy').count()==0
  assert not errors,errors
  results.append({'width':width,'status':'pass','bookingWidth':round(box['width'],1),'gridColumns':cols,'requiredFields':9,'incompleteRejected':True,'validPayload':True,'garmentValuesRestored':True,'horizontalOverflow':overflow,'note':'DOM fixture with actual browser scripts and CSS; server layout transform and Firebase are not live.'});page.close()
 browser.close()
(root/'qa/v12212-browser-results.json').write_text(json.dumps(results,indent=2));print(json.dumps(results,indent=2))
