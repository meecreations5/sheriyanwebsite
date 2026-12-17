import {validateLookMeasurements} from '@/lib/look-measurements.mjs';
import {validateBespokeMeasurements,isBespokeMeasurement} from '@/lib/bespoke-measurements.mjs';
import {after} from 'next/server';
import {EVENTS,newEvent,dispatchEvent} from '@/lib/notification-engine.mjs';
import {resolvePurchase,purchaseOptions} from '@/lib/garment-options.mjs';
import {loadProducts} from '@/lib/cms-data';
// SHANERYN public enquiries and appointments. Reference images are stored privately.
import {FieldValue} from '@google-cloud/firestore';
import {randomUUID} from 'node:crypto';
import {adminDb,adminBucket} from '@/lib/cms-admin-server';
import {MAX_REFERENCE_BYTES,validateReferenceImage,validCustomerPhone} from '@/lib/reference-image.mjs';
export const runtime='nodejs';
export const maxDuration=60;
const send=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const cut=(v,n=1600)=>String(v??'').trim().slice(0,n);
const validEmail=x=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x);
const recent=new Map();
function permitted(ip){const hour=Math.floor(Date.now()/3600000);const key=ip+'|'+hour;let entry=recent.get(key)||0;if(recent.size>10000)recent.clear();recent.set(key,entry+1);return entry<10}
export async function POST(request){
 let stored=null;
 try{
  const origin=request.headers.get('origin'),host=request.headers.get('host');
  if(origin&&host){try{if(new URL(origin).host!==host)return send({error:'Request origin not allowed'},403)}catch{return send({error:'Invalid request origin'},403)}}
  const isMultipart=/^multipart\/form-data/i.test(request.headers.get('content-type')||'');
  const limit=MAX_REFERENCE_BYTES+65536;
  if(Number(request.headers.get('content-length')||0)>(isMultipart?limit:16000))return send({error:'Request too large'},413);
  let input,file=null;
  if(isMultipart){
   const data=await request.formData();
   const payload=data.get('payload');
   if(typeof payload!=='string'||payload.length>16000)return send({error:'Invalid enquiry details'},400);
   try{input=JSON.parse(payload)}catch{return send({error:'Invalid enquiry details'},400)}
   file=data.get('referenceImage');
   if(file&&!(file instanceof File))return send({error:'Invalid reference image'},400);
  }else input=await request.json();
  if(!input||typeof input!=='object')return send({error:'Invalid request'},400);
  const kind=input.kind;
  if(!['enquiry','appointment'].includes(kind))return send({error:'Invalid request type'},400);
  let f=input.fields||{};
  if(typeof f!=='object'||Array.isArray(f))return send({error:'Invalid request fields'},400);
  if(f.website)return send({ok:true,reference:'REQUEST-RECEIVED'});
  const name=cut(f.name,120),email=cut(f.email,254),phone=cut(f.phone,35);let message=cut(f.message||f.notes,1600);
  if(name.length<2||!validEmail(email))return send({error:'Please enter your name and email'},400);
  if(!validCustomerPhone(phone))return send({error:'Please enter a valid phone number'},400);
  if(kind==='enquiry'&&String(input.source||'').split('?')[0].replace(/\/$/,'')==='/contact'&&!cut(f.interest,120))return send({error:'Please select your enquiry interest'},400);
  if(isBespokeMeasurement(input)){
   const checked=validateBespokeMeasurements(f,f.garmentType==='look'?await loadProducts({fresh:true}):[]);
   f={...checked,name,email,phone,otherGarment:cut(f.otherGarment,180),occasionWear:cut(f.occasionWear,500),lookReference:cut(f.lookReference,160),requirements:cut(f.requirements,1600)};message=checked.message;
  }else{delete f.measurementsValidated;}
  if(kind==='enquiry'&&message.length<3)return send({error:'Please enter a short message'},400);
  if(kind==='appointment'&&(!f.date||!f.time||!f.service||!f.mode||!f.timezone))return send({error:'Please provide appointment preferences'},400);
  if(kind==='appointment'&&cut(f.date,10)<new Date().toISOString().slice(0,10))return send({error:'Please select a future date'},400);
  if(kind==='appointment'&&/colou?r analysis/i.test(cut(f.service,100))&&!/studio/i.test(cut(f.mode,100)))return send({error:'Color Analysis appointments are available in the studio only'},400);
  const source=cut(input.source,500);if(!source.startsWith('/'))return send({error:'Invalid page'},400);
  const ip=cut(request.headers.get('x-forwarded-for')?.split(',')[0]||request.headers.get('x-real-ip')||'unknown',120);
  if(!permitted(ip))return send({error:'Too many requests; try again later'},429);
  let imageData=null,bytes=null;
  if(file?.size){
   if(file.size>MAX_REFERENCE_BYTES)return send({error:'Reference image must be 3 MB or smaller'},413);
   bytes=Buffer.from(await file.arrayBuffer());
   imageData=validateReferenceImage(file,bytes);
  }
  if(f.garmentOptionId||['look-garment-measurements','look-measurements'].includes(f.formType)||(source.startsWith('/look/')&&('measurementSummary' in f||'measurements' in f))){
   if(kind!=='enquiry'||!source.startsWith('/look/'))return send({error:'Invalid garment request'},400);
   const product=(await loadProducts({fresh:true})).find(p=>p.id===f.look);
   if(!product)return send({error:'This look is no longer available. Refresh and try again.'},400);
   let groups=product.measurementGroups||{};
   if(f.garmentOptionId||f.formType==='look-garment-measurements'){
    const purchase=resolvePurchase(product,String(f.garmentOptionId||''),f.selectedGarmentPrice);
    groups=purchaseOptions(product).find(option=>option.id===purchase.garmentOptionId).measurementGroups;
    Object.assign(f,purchase);
   }
   const checked=validateLookMeasurements(groups,f.measurements);
   if(!checked.measurementSummary&&!f.garmentOptionId)return send({error:'Measurements are not configured for this look. Please contact the studio.'},400);
   Object.assign(f,checked,{formType:f.garmentOptionId?'look-garment-measurements':'look-measurements',lookTitle:product.title||product.id});
   delete f.measurements;
   message=['Measurements for '+f.lookTitle,...(f.selectedGarment?[f.selectedGarment+' · '+f.selectedGarmentPrice]:[]),checked.measurementSummary].filter(Boolean).join('\n').slice(0,1600);
   f.message=message;
  }
  const ref=adminDb().collection('cms_requests').doc();
  const reference=`SH-${kind==='appointment'?'APT':'ENQ'}-${new Date().toISOString().slice(0,10).replaceAll('-','')}-${ref.id.slice(0,6).toUpperCase()}`;
  const fields=Object.fromEntries(Object.entries(f).slice(0,40).filter(([k])=>/^[a-zA-Z][\w-]{0,49}$/.test(k)&&k!=='website'&&k!=='referenceImage').map(([k,v])=>[k,cut(v,1600)]));
  const record={reference,kind,status:kind==='appointment'?'requested':'new',name,email,phone,message,fields,source,createdAt:FieldValue.serverTimestamp(),notes:'',assignedTo:'',followUpDate:''};
  if(imageData){
   const objectPath=`private/customer-references/${ref.id}/${randomUUID()}.${imageData.extension}`;
   stored=adminBucket().file(objectPath);
   await stored.save(bytes,{resumable:false,validation:'crc32c',contentType:imageData.contentType,metadata:{cacheControl:'private, no-store'}});
   record.referenceImage={path:objectPath,name:imageData.name,contentType:imageData.contentType,size:imageData.size};
  }
  const db=adminDb();
  const batch=db.batch();
  batch.set(ref,record);
  batch.create(db.collection(EVENTS).doc(ref.id),newEvent(ref.id,record));
  await batch.commit();
  stored=null;
  try{after(async()=>{try{await dispatchEvent(db,ref.id)}catch{console.error('SHANERYN notification dispatch pending')}})}catch{console.error('SHANERYN notification scheduled for queue processing')}
  return send({ok:true,reference},201);
 }catch(error){
  if(stored)try{await stored.delete({ignoreNotFound:true})}catch(e){console.error('Could not clean up failed reference upload:',e.message)}
  const status=[400,413,415].includes(error?.status)?error.status:503;
  if(status===503)console.error('SHANERYN public request failed:',error.message);
  return send({error:status===503?'Unable to save the request. Please try again.':error.message},status);
 }
}
