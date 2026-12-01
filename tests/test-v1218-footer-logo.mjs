import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {publicPageStyles} from '../lib/page-presentation.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const base=read('public/footer-redesign.css'), tint=read('public/shaneryn-forms-labels-v1208.css');
assert.doesNotMatch(base,/\.footer-logo:hover img\s*\{[^}]*opacity/);
assert.match(tint,/\.shaneryn-public-site \.site-footer \.footer-logo img\s*\{\s*opacity:1!important;[\s\S]*?feColorMatrix/);
assert.match(tint,/\.5098039215686274/);assert.match(tint,/\.3019607843137255/);
assert.match(read('components/LegacyPage.jsx'),/\['footer-redesign.css','shaneryn-forms-labels-v1208.css'\]\.includes\(sheet\)\?'1219'/);
for(const file of readdirSync(new URL('../data/seed/pages/',import.meta.url)).filter(f=>f.endsWith('.json'))){const page=JSON.parse(read('data/seed/pages/'+file));const styles=publicPageStyles(page,page.slug);assert.ok(styles.includes('shaneryn-forms-labels-v1208.css'),file);}
console.log('PASS V1.20.18: removed legacy hover fade, locked footer image opacity, retained exact tint and versioned CSS across public templates');
