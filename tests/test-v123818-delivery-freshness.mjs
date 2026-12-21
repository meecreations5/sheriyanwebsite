import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {normalizeClothingProducts} from '../lib/clothing-catalogue.mjs';
import {collectionType} from '../lib/catalogue-model.mjs';
import {deliveryPolicyMarkup,bespokeDeliveryMarkup,lookDeliveryMarkup} from '../lib/delivery-estimates.mjs';
import {DELIVERY_PUBLISHED_KEY,notifyDeliveryPublished,onDeliveryRecheck} from '../lib/delivery-live.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const bare=s=>s.replace(/^import[^;]*;\s*$/gm,'').replace(/\bexport async function\b/g,'async function').replace(/\bexport const\b/g,'const').replace(/^export \{[^}]+\};?\s*$/gm,'');

// Simulate an ENABLED persistent cross-request cache which intentionally
// never changes. The actual CMS read helpers and public GET route must still
// pick up each new published timeline on the very next request.
const db=new Map();
const settings=(c,e,b,r)=>({contentControl:{values:{deliveryCollectionDaysV123811:c,deliveryEmbroideredDaysV123811:e,deliveryBespokeDaysV123811:b,deliveryBridalDaysV123811:r}}});
const data=(name,id)=>db.get(name+'/'+id);
const snapshot=(name,id)=>({exists:data(name,id)!==undefined,data:()=>structuredClone(data(name,id))});
const list=name=>({docs:[...db].filter(([key])=>key.startsWith(name+'/')).map(([key,v])=>({id:key.slice(name.length+1),data:()=>structuredClone(v)}))});
let settingsUnavailable=false,collectionsUnavailable=false;
const server=()=>({collection:name=>({
 doc:id=>({get:async()=>{if(settingsUnavailable&&name==='cms_settings')throw Error('settings unavailable');return snapshot(name,id)}}),
 get:async()=>{if(collectionsUnavailable&&name==='cms_curated_collections')throw Error('collections unavailable');return list(name)}
})});
const cache=fn=>fn; // each call represents a new request
const unstable_cache=fn=>{const stored=new Map();return async(...args)=>{const key=JSON.stringify(args);if(!stored.has(key))stored.set(key,await fn(...args));return stored.get(key)}};
const env={cache,unstable_cache,process:{env:{SHANERYN_PUBLIC_CACHE:'1'}},adminDb:server,
 getPublicDoc:async()=>{throw Error('public settings unavailable')},getPublicDocs:async()=>{throw Error('public collections unavailable')},doc:()=>{},collection:()=>{},publicCmsDb:{},
 seedProducts:()=>[],seedCategories:()=>[],seedCuratedCollections:()=>[],seedSettings:()=>({}),toPlainClientData:x=>x,
 collectionType,structuredClone,console:{warn:()=>{},error:()=>{}}
};
vm.runInNewContext(bare(read('lib/cms-data.js'))+'\nthis.api={loadSettings,loadProducts,loadCategories,loadCuratedCollections,seedCategories};',env);
const route={...env.api,normalizeClothingProducts,deliveryPolicyMarkup,bespokeDeliveryMarkup,lookDeliveryMarkup,Response,URL,console:{warn:()=>{}}};
vm.runInNewContext(bare(read('app/api/public/delivery/route.js'))+'\nthis.GET=GET;',route);
async function get(scope,id=''){
 const response=await route.GET({url:'https://example.test/api/public/delivery?scope='+scope+'&id='+id});
 assert.match(response.headers.get('Cache-Control'),/no-store/);
 assert.equal(response.headers.get('CDN-Cache-Control'),'no-store');
 assert.equal(response.headers.get('Vercel-CDN-Cache-Control'),'no-store');
 return {status:response.status,...await response.json()};
}
db.set('cms_settings/site',settings('10–12','15–20','20–25','40–45'));
db.set('cms_products/SH-TEST',{id:'SH-TEST',title:'Test Look',visible:true,embroideryStatus:'yes',collectionIds:[]});
// Warm the regular optional catalogue cache before editing.
await env.api.loadProducts();
assert.match((await get('look','SH-TEST')).html,/<strong>15–20 days<\/strong>/);
assert.match((await get('bespoke')).html,/Bespoke 20–25 days<\/strong> · <strong>Bridal 40–45 days/);
db.set('cms_settings/site',settings('13–14','23–27','32–36','52–59'));
const policy=(await get('shipping')).html;
for(const estimate of ['13–14','23–27','32–36','52–59'])assert.ok(policy.includes('<dd>'+estimate+' days</dd>'));
assert.match((await get('bespoke')).html,/Bespoke 32–36 days<\/strong> · <strong>Bridal 52–59 days/);
assert.match((await get('look','SH-TEST')).html,/<strong>23–27 days<\/strong>/);
db.set('cms_products/SH-TEST',{...data('cms_products','SH-TEST'),embroideryStatus:'no'});
assert.match((await get('look','SH-TEST')).html,/<strong>13–14 days<\/strong>/);
db.set('cms_products/SH-TEST',{...data('cms_products','SH-TEST'),deliveryDays:'17–18'});
assert.match((await get('look','SH-TEST')).html,/<strong>17–18 days<\/strong>/);
db.set('cms_products/SH-TEST',{...data('cms_products','SH-TEST'),embroideryStatus:'auto',deliveryDays:'',collectionIds:['embroidered-edit']});
db.set('cms_curated_collections/embroidered-edit',{id:'embroidered-edit',name:'Embroidered',type:'clothing',visible:true,deliveryProfile:'embroidered'});
await env.api.loadCuratedCollections(); // warm the optional cache
assert.match((await get('look','SH-TEST')).html,/<strong>23–27 days<\/strong>/);
db.set('cms_curated_collections/embroidered-edit',{...data('cms_curated_collections','embroidered-edit'),visible:false});
assert.match((await get('look','SH-TEST')).html,/<strong>13–14 days<\/strong>/);
collectionsUnavailable=true;
assert.match((await get('look','SH-TEST')).html,/studio will confirm the timeline/);
collectionsUnavailable=false;settingsUnavailable=true;
assert.match((await get('shipping')).html,/studio will confirm the timeline/);
assert.match((await get('bespoke')).html,/studio will confirm the timeline/);
settingsUnavailable=false;
assert.equal((await get('look','missing')).status,404);
assert.equal((await get('look','<script>')).status,400);
assert.equal((await get('other')).status,400);
console.log('PASS: public GET immediately reflects global, product and collection changes even with persistent Next cache enabled; no-store responses');

// Deterministic event harness -- no polling on initial render or idle,
// one request for a focus/publish burst, one follow-up if saved mid-read.
const target=new EventTarget(),doc=new EventTarget();
doc.visibilityState='visible';
let serial=0;const timers=new Map();
target.setTimeout=fn=>{timers.set(++serial,fn);return serial};
target.clearTimeout=id=>timers.delete(id);
let changes=0,last;
target.localStorage={setItem(key,value){assert.equal(key,DELIVERY_PUBLISHED_KEY);changes++;assert.notEqual(last,value);last=value}};
notifyDeliveryPublished(target);notifyDeliveryPublished(target);assert.equal(changes,2);
let reads=0,release=null;
const stop=onDeliveryRecheck(async signal=>{assert.equal(signal.aborted,false);reads++;if(reads===2)await new Promise(resolve=>{release=resolve})},{target,doc,delay:0});
function fire(type,props={}){const e=new Event(type);Object.assign(e,props);(type==='visibilitychange'?doc:target).dispatchEvent(e)}
async function flush(){const fns=[...timers.values()];timers.clear();await Promise.all(fns.map(fn=>fn()))}
assert.equal(timers.size,0); // No periodic refresh.
fire('storage',{key:'unrelated',newValue:'1'});assert.equal(timers.size,0);
fire('focus');fire('visibilitychange');fire('storage',{key:DELIVERY_PUBLISHED_KEY,newValue:'2'});
assert.equal(timers.size,1);await flush();assert.equal(reads,1);assert.equal(timers.size,0);
fire('storage',{key:DELIVERY_PUBLISHED_KEY,newValue:'3'});
const inFlight=flush();assert.equal(reads,2);
fire('storage',{key:DELIVERY_PUBLISHED_KEY,newValue:'4'});fire('focus');assert.equal(timers.size,0);
release();await inFlight;assert.equal(timers.size,1);await flush();assert.equal(reads,3);assert.equal(timers.size,0);
doc.visibilityState='hidden';fire('visibilitychange');assert.equal(timers.size,0);
fire('pageshow',{persisted:true});assert.equal(timers.size,1);stop();assert.equal(timers.size,0);
fire('focus');fire('storage',{key:DELIVERY_PUBLISHED_KEY,newValue:'5'});assert.equal(timers.size,0);
const live=read('components/DeliveryLive.jsx');
assert.match(live,/cache:'no-store'/);assert.match(live,/active\.replaceWith\(replacement\)/);
assert.doesNotMatch(live,/router\.refresh|location\.reload|setInterval/);
assert.match(read('components/LegacyPage.jsx'),/<DeliveryLive scope="shipping"/);
assert.match(read('components/LegacyPage.jsx'),/<DeliveryLive scope="bespoke"/);
assert.match(read('components/LegacyPage.jsx'),/<DeliveryLive scope="look"/);
assert.match(read('components/admin/DeliveryManager.jsx'),/accept\(updated\);notifyDeliveryPublished\(\)/);
assert.match(read('components/admin/ContentControl.jsx'),/notifyDeliveryPublished\(\)/);
assert.match(read('lib/cms-client-api.js'),/method!=='GET'.*notifyDeliveryPublished\(\)/);
assert.match(read('public/sw.js'),/fetch\(request,\{cache:'no-store'\}\)/);
assert.match(read('app/delivery-shipping/page.js'),/dynamic='force-dynamic'/);
assert.match(read('proxy.js'),/CDN-Cache-Control','no-store'/);
assert.match(read('public/shaneryn-service-v1210.js'),/next.href!==location.href/);
assert.match(read('public/shaneryn-service-v1210.js'),/form.dataset.shServiceReady==='1'/);
console.log('PASS: publish/focus/back event coalescing, no idle polling or page reload, cancellation and fresh markup wiring');

// Appointment script reinitialisation was writing the same history URL and
// installing duplicate listeners/hidden fields. Exercise the actual script.
function appointmentHarness(url){
 const form=new EventTarget(),select=new EventTarget(),mode=new EventTarget(),root=new EventTarget();
 const fields=[];
 select.value='Bespoke';select.options=[];mode.value='';
 form.dataset={shServiceCatalogue:JSON.stringify({'styling-services':[],bespoke:[]})};
 form.elements={namedItem:k=>k==='service'?select:k==='mode'?mode:null};
 form.closest=()=>root;
 form.append=field=>{fields.push(field);field.remove=()=>fields.splice(fields.indexOf(field),1)};
 const location=new URL(url);
 let writes=0;
 const history={state:{},replaceState(_state,_title,next){writes++;location.href=next.href}};
 const document={querySelector:s=>s.startsWith('#v67-appointment-form')?form:null,querySelectorAll:()=>[],createElement:()=>({})};
 const context={document,location,history,URL,URLSearchParams,AbortController,Event,setTimeout};
 const run=()=>vm.runInNewContext(read('public/shaneryn-service-v1210.js'),context);
 return {run,form,select,root,fields,writes:()=>writes,location};
}
const form=appointmentHarness('https://example.test/bespoke?service=Bespoke');
form.run();form.run();assert.equal(form.writes(),0);assert.equal(form.fields.length,2);
form.select.dispatchEvent(new Event('change'));assert.equal(form.writes(),0);
form.root.dispatchEvent(new Event('shaneryn:legacy-cleanup'));assert.equal(form.fields.length,0);
form.run();assert.equal(form.fields.length,2);assert.equal(form.writes(),0);
const initial=appointmentHarness('https://example.test/bespoke');
initial.run();initial.run();assert.equal(initial.writes(),1);assert.equal(initial.fields.length,2);
const preview=appointmentHarness('https://example.test/bespoke?cmsPreview=1');
preview.run();preview.run();assert.equal(preview.writes(),0);assert.equal(preview.fields.length,2);
console.log('PASS: appointment service setup does not duplicate handlers, fields or History API writes; preview does not rewrite URL');
