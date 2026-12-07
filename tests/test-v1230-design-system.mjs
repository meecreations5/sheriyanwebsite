import assert from 'node:assert/strict';
import fs from 'node:fs';
import {publicPageStyles} from '../lib/page-presentation.mjs';
import {contrast,typographyTokens} from '../lib/footer-typography-v1228.mjs';
import {BESPOKE_GARMENTS,measurementKey,validateBespokeMeasurements} from '../lib/bespoke-measurements.mjs';
const read=p=>fs.readFileSync(p,'utf8');
const css=read('public/design-system-v1230.css');
for(const file of fs.readdirSync('data/seed/pages')){const slug=file.replace('.json','');const styles=publicPageStyles(JSON.parse(read('data/seed/pages/'+file)),slug);assert.equal(styles.at(-2),'design-system-v1230.css');assert.equal(styles.filter(s=>s==='design-system-v1230.css').length,1);}
for(const slug of ['privacy','cookies','terms','delivery-shipping','return-exchange'])assert.deepEqual(publicPageStyles({},slug).slice(-3),['policy-consistency-v1229.css','design-system-v1230.css','design-system-v1231.css']);
assert.equal(typographyTokens()['--sh-text-primary'],'#F2EEE6');assert.equal(typographyTokens({'primaryTextV1228':'#ffffff'})['--sh-text-primary'],'#ffffff');
for(const [fg,bg,min] of [['#F2EEE6','#211B23',4.5],['#A8A398','#171318',4.5],['#211B23','#F9F5F7',4.5],['#665B62','#F9F5F7',4.5],['#94506F','#EEE5EA',4.5],['#857680','#171318',3],['#81747D','#F9F5F7',3]])assert.ok(contrast(fg,bg)>=min,`${fg} on ${bg}: ${contrast(fg,bg)}`);
assert.match(css,/--sh-field-height:50px/);assert.match(css,/--sh-field-height:48px/);assert.match(css,/data-sh-surface="light"/);assert.match(css,/prefers-reduced-motion/);
assert.match(read('public/feedback-v3.js'),/sh-measure-label.*required aria-required="true"/);assert.doesNotMatch(read('public/feedback-v3.js'),/\$\{esc\(name\)\} <span>\(in\)<\/span>/);
assert.match(read('public/look-detail-v45.js'),/sh-measure-label.*placeholder="Optional"/);assert.doesNotMatch(read('public/look-detail-v45.js'),/\$\{esc\(name\)\} \(in\)/);
assert.match(read('lib/render-page.js'),/sh-measure-unit-heading/);
for(const [look,fields] of Object.entries(BESPOKE_GARMENTS)){const body={garmentType:'garment',look,otherGarment:look==='Other'?'Custom':'',measurements:Object.fromEntries(fields.map(f=>[measurementKey(f),'32']))};assert.equal(validateBespokeMeasurements(body).measurementsValidated,'yes');delete body.measurements[measurementKey(fields[0])];assert.throws(()=>validateBespokeMeasurements(body));}
console.log('PASS V1.23.0: final cascade on 12 base and five policy routes; accessible default colour pairs; preserved optional Look and required Bespoke semantics');
