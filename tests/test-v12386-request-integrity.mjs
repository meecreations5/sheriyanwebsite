import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {randomUUID} from 'node:crypto';
import {validateLookMeasurements} from '../lib/look-measurements.mjs';
import {validateBespokeMeasurements,isBespokeMeasurement} from '../lib/bespoke-measurements.mjs';
import {resolvePurchase,purchaseOptions} from '../lib/garment-options.mjs';
import {MAX_REFERENCE_BYTES,validateReferenceImage,validCustomerPhone} from '../lib/reference-image.mjs';
import {EVENTS,newEvent} from '../lib/notification-engine.mjs';
import {correctStudioEmail,correctStudioContact} from '../lib/studio-email.mjs';
import {defaultSettings,withTemplatePresentation,validateSettings} from '../lib/notification-templates.mjs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const products=JSON.parse(read('data/seed/products.json'));
const p=products[0];
const configured={...p,id:'TEST-SET',slug:'test-set',price:'₹ 8,000',garmentOptions:{enabled:true,components:[{id:'top',name:'Top',price:'₹ 3,000',available:true,measurements:['Shoulder','Chest']}]}};products.push(configured);
const measurements=Object.fromEntries(Object.entries(p.measurementGroups).flatMap(([group,names])=>names.map(name=>[group+' / '+name,'35.5'])));
assert.equal(validateLookMeasurements(p.measurementGroups,measurements).measurementsValidated,'yes');
for(const value of ['',0,'141','1.23',null,'NaN']){
 assert.throws(()=>validateLookMeasurements(p.measurementGroups,{...measurements,'Top / Shoulder':value}),{status:400});
}
const {['Top / Shoulder']:unused,...missing}=measurements;
assert.throws(()=>validateLookMeasurements(p.measurementGroups,missing),{status:400});
assert.throws(()=>validateLookMeasurements(p.measurementGroups,{...measurements,Unknown:40}),{status:400});
assert.equal(validateLookMeasurements({},{}).measurementSummary,'');
const typo='info@shenerian.com';
assert.equal(correctStudioEmail(typo),'info@shaneryn.com');
assert.equal(correctStudioContact({contact:{email:'studio@example.com'}}).contact.email,'studio@example.com');
const legacy=withTemplatePresentation({senderEmail:typo,replyTo:typo,recipients:[typo,'other@example.com']});
assert.deepEqual(legacy.recipients,['info@shaneryn.com','other@example.com']);
assert.equal(legacy.senderEmail,'info@shaneryn.com');
assert.equal(defaultSettings({SHANERYN_NOTIFICATION_EMAIL:typo}).recipients[0],'info@shaneryn.com');
assert.equal(validateSettings({...defaultSettings({}),recipients:[typo]}).recipients[0],'info@shaneryn.com');
for(const filename of fs.readdirSync(new URL('../data/seed/pages/',import.meta.url))){
 const seed=JSON.parse(read('data/seed/pages/'+filename));
 assert.ok(!seed.bodyHtml.includes('id="inquiry-modal"'),filename);
 assert.ok(!JSON.stringify(seed).includes(typo),filename);
}
assert.match(JSON.parse(read('data/seed/pages/look.json')).bodyHtml,/Phone number \* <input required/);
assert.match(read('lib/final-feedback-v119.mjs'),/form\.find\('\.ep-contact-actions'\)\.first\(\)\.before\(/);
assert.match(read('public/design-system-v1231.css'),/V1\.23\.8\.6:[\s\S]*grid-template-columns:minmax\(0,1fr\)!important/);
const records=new Map(),afterCallbacks=[];
const db={collection:name=>({doc:(id=randomUUID())=>({id,key:name+'/'+id})}),batch:()=>{const ops=[];return {set:(r,v)=>ops.push([r.key,v]),create:(r,v)=>ops.push([r.key,v]),commit:async()=>ops.forEach(([k,v])=>records.set(k,v))}}};
const source=read('app/api/requests/route.js').replace(/^import .*?;\s*$/gm,'').replace(/export const /g,'const ').replace('export async function POST','async function POST')+'\nglobalThis.POST=POST;';
const ctx={validateLookMeasurements,validateBespokeMeasurements,isBespokeMeasurement,resolvePurchase,purchaseOptions,loadProducts:async()=>products,MAX_REFERENCE_BYTES,validateReferenceImage,validCustomerPhone,EVENTS,newEvent,randomUUID,after:cb=>afterCallbacks.push(cb),dispatchEvent:()=>{throw Error('No real dispatch in this test')},adminDb:()=>db,adminBucket:()=>{throw Error('No real uploads in this test')},FieldValue:{serverTimestamp:()=>0},Response,Request,URL,Buffer,File,console};
vm.runInNewContext(source,ctx,{filename:'requests/route.js'});
let ip=0;
const submit=async body=>{const response=await ctx.POST(new Request('https://example.com/api/requests',{method:'POST',headers:{'Content-Type':'application/json',host:'example.com','x-forwarded-for':'test-'+(++ip)},body:JSON.stringify(body)}));return [response.status,await response.json()];};
const contact={kind:'enquiry',source:'/contact',fields:{name:'Test Customer',email:'test@example.com',phone:'+91 9000000000',interest:'Bespoke',message:'Test request'}};
assert.equal((await submit({...contact,fields:{...contact.fields,phone:''}}))[0],400);
assert.equal((await submit({...contact,fields:{...contact.fields,interest:''}}))[0],400);
assert.equal((await submit({...contact,fields:{...contact.fields,message:''}}))[0],400);
assert.equal((await submit(contact))[0],201);
const appointment={kind:'appointment',source:'/appointment',fields:{...contact.fields,service:'Bespoke',mode:'Studio',timezone:'Asia/Kolkata',date:'2099-01-01',time:'10:00'}};
assert.equal((await submit({...appointment,fields:{...appointment.fields,time:''}}))[0],400);
assert.equal((await submit(appointment))[0],201);
const look={kind:'enquiry',source:'/look/'+p.slug,fields:{...contact.fields,look:p.id,formType:'look-measurements',measurements}};
assert.equal((await submit({...look,fields:{...look.fields,measurements:missing}}))[0],400);
assert.equal((await submit(look))[0],201);
const garment={kind:'enquiry',source:'/look/test-set',fields:{...contact.fields,look:configured.id,formType:'look-garment-measurements',garmentOptionId:'top',selectedGarmentPrice:'₹ 3,000',measurements:{'Top / Shoulder':'30','Top / Chest':'34'}}};
assert.equal((await submit({...garment,fields:{...garment.fields,measurements:{'Top / Shoulder':'30'}}}))[0],400);
assert.equal((await submit(garment))[0],201);
assert.equal((await submit({...look,fields:{...look.fields,formType:undefined,measurements:undefined,measurementSummary:'Waist: 30 in'}}))[0],400);
assert.equal(records.size,8);assert.equal(afterCallbacks.length,4);
for(const [key,record] of records)if(key.startsWith('cms_requests/')){
 assert.ok(record.reference);assert.equal(records.get(EVENTS+'/'+key.split('/')[1]).reference,record.reference);
 if(record.fields.formType==='look-measurements'){
  assert.equal(record.fields.measurementsValidated,'yes');assert.ok(record.fields.measurementSummary.includes('Shoulder: 35.5 in'));assert.ok(!('measurements' in record.fields));
 }
}
console.log('PASS V1.23.8.6: obsolete modal removal, studio email normalization, complete measurement validation, contact/appointment required fields and atomic request/event writes (mock).');
