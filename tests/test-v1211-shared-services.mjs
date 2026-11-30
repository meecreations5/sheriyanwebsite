import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {serviceCatalogue,appointmentHref} from '../lib/service-appointment.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const bespoke=JSON.parse(read('data/seed/pages/bespoke.json'));
const patched={...bespoke,patches:{f00041:{value:'https://example.test/color.webp'},f00184:{visible:false},f00186:{visible:false},f00051:{visible:false}}};
const list=serviceCatalogue(patched,'bespoke');
assert.equal(list[0].source,'https://example.test/color.webp');
assert.equal(list[1].visible,false);assert.equal(list[2].photoVisible,false);
assert.ok(serviceCatalogue({...patched,sectionSettings:{'s-002':{visible:false}}},'bespoke').every(s=>!s.visible));
for(const origin of ['bespoke','styling-services'])for(const item of list){const link=new URL(appointmentHref(item.slug,origin),'https://example.test');assert.equal(link.pathname,'/styling-services');assert.equal(link.hash,'#book-appointment');assert.equal(link.searchParams.get('service'),item.slug);assert.equal(link.searchParams.get('origin'),origin);}
const render=read('lib/render-page.js'),final=read('lib/final-feedback-v119.mjs'),js=read('public/shaneryn-service-v1210.js'),admin=read('components/admin/CmsApp.jsx');
assert.match(render,/loadHtml\(bespokeServicePage.bodyHtml/);assert.match(render,/patchFields\(source,bespokeServicePage\);patchSections/);
assert.match(render,/prepareSharedServiceCards\(source,bespokeServicePage,'styling-services'\)/);assert.match(final,/prepareSharedServiceCards\(\$,page,'bespoke'\)/);
assert.match(final,/frame.append\(\$\(sharedGrid\).removeClass\(/);assert.doesNotMatch(final,/pageSeed\('styling-services'\)/);
assert.match(render,/page.slug==='styling-services'\?sharedServices/);assert.match(render,/if\(!item.visible\)option.remove\(\)/);
assert.match(render,/#book-appointment \.v67-book-editorial figure,#book-appointment \.v67-book-editorial img/);assert.doesNotMatch(render,/editor.append\('<figure class="sh1210-book-photo"/);
assert.match(js,/card.dataset.serviceId===item\?\.slug/);assert.match(js,/select.value=item.name/);assert.match(js,/history.replaceState/);assert.match(admin,/Manage shared service cards/);
console.log('PASS V1.20.11: shared Bespoke renderer wiring, CMS image/visibility logic, service URL mappings, source-level photo removal and admin management');
