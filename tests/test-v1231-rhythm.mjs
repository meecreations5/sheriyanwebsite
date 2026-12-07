import assert from 'node:assert/strict';
import fs from 'node:fs';
import {publicPageStyles} from '../lib/page-presentation.mjs';
for(const slug of [...fs.readdirSync('data/seed/pages').map(f=>f.replace('.json','')),'privacy','cookies','terms','delivery-shipping','return-exchange']){
 const sheets=publicPageStyles({},slug);assert.deepEqual(sheets.slice(-2),['design-system-v1230.css','design-system-v1231.css']);assert.equal(sheets.filter(x=>x==='design-system-v1231.css').length,1);
}
const css=fs.readFileSync('public/design-system-v1231.css','utf8');
assert.match(css,/--sh-rhythm-section:64px/);assert.match(css,/--sh-rhythm-section:40px/);assert.match(css,/--sh-rhythm-statement:13px/);assert.match(css,/data-sh-cms-empty/);assert.match(css,/grid-template-columns:repeat\(auto-fit/);
assert.match(fs.readFileSync('components/LegacyPage.jsx','utf8'),/theme=123[1234]/);
console.log('PASS V1.23.1 stylesheet order, rhythm tokens, CMS visibility and cache key');
