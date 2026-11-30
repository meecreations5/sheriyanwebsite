import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {accessoriesComingSoon,comingSoonMarkup,patchAccessoryCatalogue} from '../lib/catalogue-render.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
for(const mode of [undefined,null,'coming-soon','invalid',true])assert.equal(accessoriesComingSoon(mode),true);
assert.equal(accessoriesComingSoon('live'),false);
assert.equal(JSON.parse(read('data/seed/settings.json')).accessories.mode,'coming-soon');
for(const mode of [undefined,'coming-soon','invalid']){
 const state={removed:[],html:''};
 const removal=sel=>({remove(){state.removed.push(sel)}});
 const $=sel=>sel==='main'?{first:()=>({children:removal})}:sel==='#v119-accessory-gallery'?{html(v){state.html=v}}:removal(sel);
 patchAccessoryCatalogue($,{slug:'accessories'},{mode,accessories:[{id:'test',name:'Unreleased',visible:true}],activeAccessory:{id:'test',name:'Unreleased'}});
 assert.deepEqual(state.removed,['.v119-page-intro>p:not(.v119-eyebrow)','.cms-new-section']);
 assert.equal(state.html,comingSoonMarkup());
 assert.match(state.html,/<h2>Coming Soon<\/h2>/);
 assert.doesNotMatch(state.html,/Unreleased|ENQUIRE|<p\b|<a\b/);
}
assert.match(read('lib/render-page.js'),/mode:settings\?\.accessories\?\.mode/);
assert.match(read('components/admin/CmsApp.jsx'),/label:'Collection Live'/);
assert.match(read('lib/cms-server-api.js'),/accessories:\{mode:p\.accessories\?\.mode==='live'\?'live':'coming-soon'\}/);
for(const p of ['app/accessories/[accessorySlug]/page.js','app/accessories/collections/[collectionSlug]/page.js','app/accessories/category/[categorySlug]/page.js'])assert.match(read(p),/mode!=='live'\)redirect\('\/accessories'\)/);
assert.match(read('app/sitemap.js'),/hasAccessories&&\(await loadSettings\(\)\)\?\.accessories\?\.mode==='live'/);
assert.match(read('app/api/admin/cms/[[...path]]/route.js'),/accessories:\['super_admin','editor','products','viewer'\]/);
console.log('PASS V1.20.17: safe pre-launch default, simplified placeholder, catalogue mode wiring, protected nested routes and admin access');
