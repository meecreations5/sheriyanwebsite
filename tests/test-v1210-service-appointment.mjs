import assert from 'node:assert/strict';
import {serviceCatalogue,appointmentHref} from '../lib/service-appointment.mjs';
import {needsBespokePhone} from '../lib/reference-image.mjs';
import {readFileSync,existsSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
for(const origin of ['bespoke','styling-services']){
 const items=serviceCatalogue({},origin);assert.equal(items.length,3);
 for(const item of items){assert.ok(item.visible);assert.ok(existsSync(new URL('../public'+item.source,import.meta.url)));const url=new URL(appointmentHref(item.slug,origin),'https://example.test');assert.equal(url.pathname,'/styling-services');assert.equal(url.hash,'#book-appointment');assert.equal(url.searchParams.get('service'),item.slug);assert.equal(url.searchParams.get('origin'),origin);}
}
assert.equal(serviceCatalogue({patches:{'f1194-styling-color-analysis-image':{value:'https://example.test/new.webp'}}},'styling-services')[0].source,'https://example.test/new.webp');
assert.equal(serviceCatalogue({patches:{f00041:{value:'https://example.test/bespoke.webp'}}},'bespoke')[0].source,'https://example.test/bespoke.webp');
assert.equal(serviceCatalogue({patches:{'f1194-styling-color-analysis-visible':{value:false}}},'styling-services')[0].visible,false);
assert.equal(serviceCatalogue({sectionSettings:{'s-002':{visible:false}}},'bespoke').every(x=>!x.visible),true);
assert.equal(needsBespokePhone({source:'/appointment?service=color-analysis&origin=bespoke',fields:{service:'Color Analysis'}}),false);
assert.equal(needsBespokePhone({source:'/appointment?service=Bespoke&origin=bespoke'}),true);
assert.equal(needsBespokePhone({source:'/contact?interest=Bespoke%20Online'}),true);
const js=read('public/shaneryn-service-v1210.js');assert.match(js,/history.replaceState/);assert.match(js,/originatingPage/);assert.match(js,/serviceId/);
const css=read('public/shaneryn-service-v1210.css');assert.match(css,/li>span \*/);assert.match(css,/--sh-copy-size,18px/);
console.log('PASS V1.20.10: service URLs, CMS photo mapping, visibility, Bespoke phone rules and typography wiring');
