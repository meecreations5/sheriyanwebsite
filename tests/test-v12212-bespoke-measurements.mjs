import assert from 'node:assert/strict';
import fs from 'node:fs';
import {BESPOKE_GARMENTS,measurementNames,measurementKey,validateBespokeMeasurements,isBespokeMeasurement} from '../lib/bespoke-measurements.mjs';
import {CONTENT_FIELDS,validateContentValues} from '../lib/content-control.mjs';
import {BESPOKE_FORM_FIELDS} from '../lib/bespoke-form-v12212.mjs';
import {defaultSettings,renderEmail} from '../lib/notification-templates.mjs';
const read=p=>fs.readFileSync(p,'utf8');
const make=(choice)=>({garmentType:'garment',look:choice,otherGarment:choice==='Other'?'Custom silhouette':'',measurements:Object.fromEntries(BESPOKE_GARMENTS[choice].map(n=>[measurementKey(n),'32.5']))});
for(const choice of Object.keys(BESPOKE_GARMENTS)){
 const valid=make(choice);assert.equal(validateBespokeMeasurements(valid).measurementsValidated,'yes');
 for(const key of Object.keys(valid.measurements)){
  for(const value of [undefined,'','0','-1','140.1','32.55','abc',null,{},'Infinity']){
   assert.throws(()=>validateBespokeMeasurements({...valid,measurements:{...valid.measurements,[key]:value}}),e=>e.status===400);
  }
 }
 assert.throws(()=>validateBespokeMeasurements({...valid,measurements:{...valid.measurements,'Body Measurements / Unrecognised':'32'}}),e=>e.status===400);
 assert.throws(()=>validateBespokeMeasurements({...valid,measurements:null,measurementSummary:'fake'}),e=>e.status===400);
}
assert.throws(()=>validateBespokeMeasurements({...make('Other'),otherGarment:''}));
assert.throws(()=>validateBespokeMeasurements({...make('Occasion Wear'),look:''}));
assert.throws(()=>validateBespokeMeasurements({...make('Occasion Wear'),look:'__proto__'}));
const products=JSON.parse(read('data/seed/products.json'));
for(const p of products){const names=measurementNames(p.measurementGroups);if(!names.length)continue;const data={garmentType:'look',look:p.title,bespokeLookId:p.id,measurements:Object.fromEntries(names.map(n=>[measurementKey(n),'31.2']))};assert.equal(validateBespokeMeasurements(data,products).bespokeLookId,p.id);assert.throws(()=>validateBespokeMeasurements({...data,bespokeLookId:'invalid'},products));assert.throws(()=>validateBespokeMeasurements(data,[{...p,visible:false}]));}
assert.deepEqual(measurementNames({Top:['Shoulder width','Chest'],Bottom:['Waist','Chest']}),['Shoulder','Chest','Waist']);
assert.equal(isBespokeMeasurement({kind:'appointment',source:'/bespoke'}),false);assert.equal(isBespokeMeasurement({kind:'enquiry',source:'/bespoke?look=test'}),true);assert.equal(isBespokeMeasurement({kind:'enquiry',source:'/contact',fields:{formType:'bespoke-measurements'}}),true);
console.log('PASS V1.22.12: every existing custom garment and configured product schema, invalid/missing measurements, inches limits and unknown selections');
for(const [k,v] of Object.entries(BESPOKE_FORM_FIELDS))assert.deepEqual(CONTENT_FIELDS[k],v);
assert.throws(()=>validateContentValues({bespokeShowAppointmentIntroV12212:'maybe'}));assert.throws(()=>validateContentValues({bespokeMeasurementErrorV12212:''}));assert.deepEqual(validateContentValues({bespokeShowAppointmentIntroV12212:'yes'}),{bespokeShowAppointmentIntroV12212:'yes'});
assert.match(read('lib/render-page.js'),/applyBespokeForm\(\$,page,settings\)/);assert.match(read('public/feedback-v3.js'),/required aria-required="true"/);assert.match(read('public/shaneryn-final-v119.js'),/measurementInputs.find/);assert.match(read('app/api/requests/route.js'),/validateBespokeMeasurements\(f,/);assert.match(read('public/contact-v67.js'),/copyButton\?\.addEventListener/);
const validated=validateBespokeMeasurements(make('Occasion Wear'));
const record={kind:'enquiry',source:'/bespoke',name:'Test',email:'test@example.com',phone:'+919000000000',reference:'SH-ENQ-TEST',fields:validated};
const settings=defaultSettings({});for(const audience of ['customer','internal']){const out=renderEmail(settings.templates['bespoke_'+audience],record,audience);assert.match(out.textContent,/Measurements: Received \(inches\)/);assert.doesNotMatch(out.textContent,/32\.5/);assert.doesNotMatch(out.htmlContent,/32\.5/);}
console.log('PASS V1.22.12: CMS registry and source wiring; validated measurement receipt in both emails without private measurements');
