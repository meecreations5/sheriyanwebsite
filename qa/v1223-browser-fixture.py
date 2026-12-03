# Offline browser fixture: run actual client script and CSS against controlled
# image states; no real network timing or live CMS is measured.
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,base64,io
from PIL import Image
root=Path(__file__).resolve().parents[1]
script=(root/'public/media-loader-v1222.js').read_text();css=(root/'public/media-loader-v1222.css').read_text()
b=io.BytesIO();Image.new('RGB',(64,96),(122,55,90)).save(b,'PNG');image='data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
results=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [1440,390,320]:
  page=browser.new_page(viewport={'width':width,'height':850});errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  html=f'''<html><head><style>{css}</style></head><body><div class="shaneryn-public-site"><main><a class="hero-v54-cta" style="color:white;background:#312430">EXPLORE THE COLLECTIONS <span>&#8599;&#65039;</span></a><img id="detail-image" width="180" height="240" loading="eager" src="{image}"><img id="broken" width="100" height="100" src="{image}" loading="eager"></main></div><script>window.SHANERYN_MEDIA_PREVIEW=()=>{json.dumps(image)};window.mockPending=true;const detail=document.querySelector('#detail-image'),broken=document.querySelector('#broken');for(const img of [detail,broken]){{Object.defineProperty(img,'complete',{{get:()=>false,configurable:true}});Object.defineProperty(img,'naturalWidth',{{get:()=>0,configurable:true}});img.addEventListener('load',e=>e.stopImmediatePropagation());}}window.retryCount=0;const observer=new MutationObserver(rs=>window.retryCount+=rs.filter(r=>r.attributeName==='src').length);observer.observe(broken,{{attributes:true}});</script><script>{script}</script></body></html>'''
  page.set_content(html,wait_until='load')
  # The real native load may clear pending early; reapply using a new simulated src.
  page.evaluate("document.querySelector('#detail-image').setAttribute('src','data:image/png;base64,AAAA');document.querySelector('#broken').setAttribute('src','data:image/png;base64,BBBB')")
  # Malformed fixture data URLs exercise the failure handler without external requests.
  page.wait_for_timeout(30)
  assert page.locator('a svg.sh-action-arrow').count()==1
  assert '\ufe0f' not in page.locator('a').inner_text()
  # Source mutation drives the actual pending class and matching preview.
  page.evaluate("document.querySelector('#detail-image').setAttribute('src','data:image/png;base64,CCCC')")
  page.wait_for_timeout(30)
  assert page.locator('#detail-image').evaluate("e=>e.classList.contains('sh-media-pending') && getComputedStyle(e).backgroundImage.includes('data:image')")
  page.evaluate("document.querySelector('#detail-image').dispatchEvent(new Event('load'))")
  assert not page.locator('#detail-image').evaluate("e=>e.classList.contains('sh-media-pending')")
  page.wait_for_selector('#broken.sh-media-failed',timeout=5000)
  assert page.evaluate('window.retryCount')<=3 # initial change and one remove/reinsert retry
  page.evaluate("document.querySelector('a').insertAdjacentHTML('beforeend','<span> &#8599;&#65039;</span>')")
  page.wait_for_function("document.querySelectorAll('a svg.sh-action-arrow').length===2")
  assert not errors,errors
  results.append({'viewport':width,'mode':'offline controlled image state fixture','same_image_preview':'pass','dynamic_image':'pass','svg_arrow':'pass','retry_mutations':page.evaluate('window.retryCount'),'failure_state':'pass','browser_errors':errors})
  page.close()
 browser.close()
print(json.dumps(results,indent=2));(root/'qa/v1223-browser-results.json').write_text(json.dumps(results,indent=2)+'\n')
