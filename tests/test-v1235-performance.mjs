import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {matchingCssBundle} from '../lib/performance-v1235.mjs';
import {publicPageStyles} from '../lib/page-presentation.mjs';
const read=p=>fs.readFileSync(p,'utf8');const manifest=JSON.parse(read('data/public-css-bundles.json'));
for(const [slug,entry] of Object.entries(manifest)){
 const seed=JSON.parse(read('data/seed/pages/'+(fs.existsSync('data/seed/pages/'+slug+'.json')?slug:'testimonials')+'.json'));
 const sheets=publicPageStyles(seed,slug);assert.deepEqual(matchingCssBundle(sheets,entry),entry.files);assert.equal(matchingCssBundle([...sheets,'unknown.css'],entry),null);
 const joined=entry.files.map(f=>{const content=read('public/'+f);assert.equal(f,'sh-css-'+createHash('sha256').update(content).digest('hex').slice(0,20)+'.css');return content;}).join('\n');
 assert.equal(joined,sheets.map(f=>read('public/'+f)).join('\n'));
 const before=sheets.reduce((n,f)=>n+gzipSync(read('public/'+f)).length,0);const after=entry.files.reduce((n,f)=>n+gzipSync(read('public/'+f)).length,0);
 assert.ok(after<before);assert.ok(entry.files.length<=3);console.log(`CSS ${slug}: ${sheets.length} -> ${entry.files.length} requests; ${before} -> ${after} gzip bytes`);
}
assert.equal(Object.keys(manifest).length,17);
assert.match(read('components/LegacyPage.jsx'),/SHANERYN_CSS_BUNDLES!==\x27?0|SHANERYN_CSS_BUNDLES!==\x27?0/);
assert.match(read('next.config.mjs'),/max-age=31536000, immutable/);
assert.doesNotMatch(read('components/LegacyScripts.jsx'),/media-previews\.json/);assert.doesNotMatch(read('lib/optimise-markup.js'),/data-sh-preview|--sh-preview/);
assert.match(read('public/home-film-v1225.js'),/change\(source,'srcset',mobilePoster\)/);assert.match(read('public/home-film-v1225.js'),/navigator\.connection\?\.saveData/);
assert.match(read('components/LegacyPage.jsx'),/sharedCurrentWorkPromise=slug==='index'\?loadPage\('bespoke'\)/);assert.ok(read('components/LegacyPage.jsx').indexOf('sharedCurrentWorkPromise=')<read('components/LegacyPage.jsx').indexOf('await withBespokeReadFallback'));
assert.match(read('lib/seed.js'),/structuredClone\(parsedSeeds\.get\(name\)\)/);
console.log('PASS V1.23.5: exact ordered CSS contents, content hashes, fallback, gzip reduction for all 17 routes, transparent image loading and concurrent CMS read wiring');
