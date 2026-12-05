import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {mergePagePresentation,publicBodyPage,publicPageStyles} from '../lib/page-presentation.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
for(const file of readdirSync(new URL('../data/seed/pages/',import.meta.url))){
 const base=JSON.parse(read('data/seed/pages/'+file));const {slug}=base;
 const published={styles:['stale.css'],scripts:[],bodyAttrs:{'data-page':'wrong'},bodyHtml:'old',patches:{x:{value:'CMS edit'}},visible:false,sectionSettings:{s:{visible:false}}};
 const page=mergePagePresentation(base,published,slug);
 assert.deepEqual(page.styles,base.styles);assert.deepEqual(page.scripts,base.scripts);assert.deepEqual(page.bodyAttrs,base.bodyAttrs);assert.equal(page.bodyHtml,base.bodyHtml);assert.equal(page.patches.x.value,'CMS edit');assert.equal(page.visible,false);assert.equal(page.sectionSettings.s.visible,false);
 assert.equal(publicBodyPage(slug==='index'?'/':'/'+slug),base.bodyAttrs['data-page']);
 const styles=publicPageStyles(page,slug);assert.equal(new Set(styles).size,styles.length);assert.ok(styles.includes('client-feedback-v63.css'));for(const css of styles)assert.ok(existsSync(new URL('../public/'+css,import.meta.url)),css);
}
for(const [url,page] of [['/look/sunshine','look'],['/collections/edit','collections'],['/category/pants','collection-edit'],['/accessories/category/bags','accessories'],['/admin',null],['/privacy','legal-page'],['/api/foo',null]])assert.equal(publicBodyPage(url),page);
assert.match(read('app/layout.js'),/data-page=\{bodyPage\}/);assert.match(read('proxy.js'),/headers.delete\('x-shaneryn-body-page'\)/);assert.match(read('components/LegacyScripts.jsx'),/useLayoutEffect/);
console.log('PASS V1.20.12: canonical template metadata, 12 page scopes, nested routes, unique stylesheet cascade and preserved CMS edits');
