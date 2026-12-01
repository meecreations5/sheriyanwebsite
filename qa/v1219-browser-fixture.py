from pathlib import Path
import json,subprocess
from playwright.sync_api import sync_playwright
from bs4 import BeautifulSoup
root=Path(__file__).resolve().parents[1]
read=lambda p:(root/p).read_text()
look=json.loads(read('data/seed/pages/look.json')); product=json.loads(read('data/seed/products.json'))[0]
product['price']='18500';product['garmentOptions']={'enabled':True,'components':[{'id':'top','name':'Top','price':'7000','available':True,'measurements':['Shoulder','Chest']},{'id':'pant','name':'Pant','price':'11500','available':True,'measurements':['Waist','Hip']},{'id':'jacket','name':'Jacket','price':'9000','available':False,'measurements':['Chest']}]}
options=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {purchaseOptions} from './lib/garment-options.mjs'; console.log(JSON.stringify(purchaseOptions(JSON.parse(process.argv[1]))))",json.dumps(product)],cwd=root))
styles=json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {publicPageStyles} from './lib/page-presentation.mjs'; import fs from 'node:fs'; console.log(JSON.stringify(publicPageStyles(JSON.parse(fs.readFileSync('data/seed/pages/look.json')),'look')))"],cwd=root))
soup=BeautifulSoup(look['bodyHtml'],'html.parser')
# Server-rendering fixture for the purchase UI; no Next.js/Firestore available.
price=soup.new_tag('p',attrs={'class':'ld-product-price'});price.append(BeautifulSoup('<span>PRICE</span><strong>18500</strong>','html.parser'));soup.select_one('.ld-title-wrap').insert_after(price)
selector=BeautifulSoup('<div class="sh1219-purchase"><label for="sh1219-garment">SELECT YOUR PREFERENCE</label><select id="sh1219-garment"></select><p class="sh1219-selection-note" aria-live="polite"></p></div>','html.parser'); selector.div['data-options']=json.dumps(options)
for o in options:
 node=soup.new_tag('option',value=o['id']);node.string=o['name'];selector.select_one('select').append(node)
price.insert_after(selector.div)
script='window.SHANERYN_LOOKS='+json.dumps([product])+';window.SHANERYN_ACTIVE_LOOK_ID='+json.dumps(product['id'])+';window.SHANERYN_DETAIL_GALLERIES='+json.dumps({product['id']:{'images':product['gallery'],'video':''}})+';window.__requests=[];window.fetch=async(url,opts)=>{window.__requests.push(JSON.parse(opts.body));return {ok:true,json:async()=>({ok:true,reference:"QA-MOCK"})}};'
markup='<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+ '\n'.join(read('public/'+x) for x in styles if (root/'public'/x).exists())+'</style></head><body data-page="look" class="theme-white"><div class="shaneryn-public-site" data-cms-page="look" data-legacy-page="look">'+str(soup)+'</div><script>'+script+'</script><script>'+read('public/look-detail-v45.js')+'</script><script>'+read('public/ux-v48.js')+'</script></body></html>'
result=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'],headless=True)
 for width in [390,1440]:
  print('testing width',width,flush=True); page=browser.new_page(viewport={'width':width,'height':900}); page.set_default_timeout(3000); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.route('**/*',lambda r:r.abort());page.set_content(markup,wait_until='domcontentloaded',timeout=8000)
  assert page.locator('#sh1219-garment').input_value()=='complete-set'
  assert page.locator('#sh1219-garment option').count()==3
  page.locator('#sh1219-garment').select_option('top')
  assert page.locator('.ld-product-price strong').inner_text()=='7000'
  assert page.locator('#ld-measure-fields input').count()==2
  assert 'Shoulder' in page.locator('#ld-measure-fields').inner_text()
  # use the actual purchase action, not a mock event handler
  page.locator('#detail-enquire').evaluate('(e)=>e.click()')
  assert page.locator('#ld-measure-panel').evaluate('(e)=>!e.hidden')
  page.locator('#ld-customer-name').fill('QA Customer');page.locator('#ld-customer-email').fill('qa@example.test')
  page.locator('#ld-measure-fields input').first.fill('15')
  page.locator('#sh1219-garment').select_option('pant')
  assert page.locator('.ld-product-price strong').inner_text()=='11500'
  assert 'Waist' in page.locator('#ld-measure-fields').inner_text()
  assert 'Shoulder' not in page.locator('#ld-measure-fields').inner_text()
  assert page.locator('#ld-customer-name').input_value()=='QA Customer'
  page.locator('#sh1219-garment').select_option('top')
  assert page.locator('#ld-measure-fields input').first.input_value()=='15'
  page.locator('#sh1219-garment').select_option('pant')
  page.locator('#ld-measure-fields input').first.fill('32')
  page.locator('#ld-enquire-measures').evaluate('(e)=>e.click()')
  page.wait_for_function('window.__requests.length===1')
  fields=page.evaluate('window.__requests[0].fields')
  assert fields['selectedGarment']=='Pant Only' and fields['selectedGarmentPrice']=='11500'
  assert fields['garmentOptionId']=='pant' and 'Waist: 32 in' in fields['measurementSummary'] and 'Shoulder' not in fields['measurementSummary']
  assert 'QA-MOCK' in page.locator('#ld-measure-status').inner_text()
  assert not errors,errors
  result.append({'test':'garment-choice-and-mocked-enquiry','width':width,'status':'passed'})
  page.close()
 # Device viewport check in a local srcdoc iframe (no real same-origin navigation).
 page=browser.new_page(viewport={'width':1200,'height':900});page.set_default_timeout(3000)
 page.set_content('<iframe id="preview" style="border:0;width:1440px;height:900px"></iframe>')
 page.locator("#preview").evaluate("(e,html)=>e.srcdoc=html","<style>h2{font-size:42px}@media(max-width:720px){h2{font-size:28px}}</style><h2>GLAM COMFORT</h2>")
 frame=page.frame_locator('#preview')
 for width in [1440,768,390]:
  page.locator('#preview').evaluate('(e,w)=>{e.style.width=w+"px"}',width)
  page.wait_for_timeout(100)
  assert frame.locator('h2').evaluate('(e)=>innerWidth')==width
  assert frame.locator('h2').evaluate('(e)=>getComputedStyle(e).fontSize')==('28px' if width==390 else '42px')
  result.append({'test':'actual-iframe-device-viewport-fixture','width':width,'status':'passed'})
 page.close();browser.close()
print(json.dumps(result,indent=2))
(root/'qa/v1219-browser-results.json').write_text(json.dumps(result,indent=2)+'\n')
