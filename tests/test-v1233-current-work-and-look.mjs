import assert from 'node:assert/strict';
import fs from 'node:fs';
import {lookGallery} from '../lib/look-gallery.mjs';
import {currentWorkContent,homeCurrentWorkContent,extendSectionDefinitions,moveSection,orderedSections} from '../lib/section-management.mjs';
const media=Array.from({length:9},(_,i)=>({src:`assets/work-${i}.jpg`,showOnHomepage:i!==8}));
for(const [fn,count] of [[currentWorkContent,9],[homeCurrentWorkContent,8]]){const {html}=fn({media});assert.equal((html.match(/data-current-src=/g)||[]).length,count);assert.match(html,/sh-current-track/);assert.match(html,/data-current-scroll="1"/);}
const page=extendSectionDefinitions(JSON.parse(fs.readFileSync('data/seed/pages/bespoke.json')),'bespoke');const state=moveSection(page.sections,{},'s-006','s-000');assert.equal(orderedSections(page.sections,state)[0].id,'s-006');
assert.deepEqual(lookGallery({img:'assets/old.jpg',gallery:[{src:'assets/current.jpg'},{src:'/assets/current.jpg'},{src:'assets/back.jpg'}]}).map(x=>x.src),['/assets/current.jpg','/assets/back.jpg']);
assert.deepEqual(lookGallery({img:'assets/one.jpg',catalogueImg:'assets/one.jpg'}).map(x=>x.src),['/assets/one.jpg']);assert.deepEqual(lookGallery({}),[]);
assert.match(fs.readFileSync('lib/render-page.js','utf8'),/patchInitialLookMedia\(\$,active\)/);assert.match(fs.readFileSync('components/LegacyScripts.jsx','utf8'),/images:lookGallery\(p\)/);assert.match(fs.readFileSync('components/LegacyScripts.jsx','utf8'),/\['bespoke','index'\].includes\(page.slug\)\?attachCurrentViewer/);assert.match(fs.readFileSync('public/look-detail-v45.js','utf8'),/zoomImg.removeAttribute\('srcset'\)/);
console.log('PASS V1.23.3 both galleries, filtering, Bespoke reorder, deduplicated active look gallery and initial image wiring');
