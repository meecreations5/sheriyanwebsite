import {revalidateTag} from 'next/cache';
import {FieldValue} from '@google-cloud/firestore';
import {sessionUser,requireRole} from '@/lib/cms-session';
import {adminDb,assertOrigin,json} from '@/lib/cms-admin-server';
import {cmsServerApi} from '@/lib/cms-server-api';
import {SEO_RESOURCES,seoPatch} from '@/lib/seo-management.mjs';
export const runtime='nodejs';
export async function PUT(request){
 try{
  assertOrigin(request);const user=await sessionUser(request);if(!user)return json({error:'Please sign in again'},401);
  requireRole(user,['super_admin','editor']);
  const raw=await request.text();if(raw.length>10000)return json({error:'Content too large'},413);
  const {resource,id,...input}=JSON.parse(raw);
  if(!Object.hasOwn(SEO_RESOURCES,resource)||!/^[-a-zA-Z0-9_]{1,100}$/.test(id||''))return json({error:'Invalid SEO record'},400);
  const records=await cmsServerApi(resource,{method:'GET'},user);
  if(!records.some(r=>(resource==='pages'?r.slug:r.id)===id))return json({error:'Record not found'},404);
  const patch=seoPatch(resource,input);
  await adminDb().collection(SEO_RESOURCES[resource]).doc(id).set({...patch,updatedAt:FieldValue.serverTimestamp()},{merge:true});
  revalidateTag('sh-public-content',{expire:0});return json({ok:true});
 }catch(e){return json({error:e.status?e.message:'Unable to save SEO settings. Check the fields and server configuration.'},e.status||400);}
}
