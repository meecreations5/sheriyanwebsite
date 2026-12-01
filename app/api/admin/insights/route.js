import {sessionUser,requireRole} from '@/lib/cms-session';
import {adminDb,json} from '@/lib/cms-admin-server';
import {gaConfig,analyticsReport} from '@/lib/ga-insights.mjs';
export const runtime='nodejs';
export async function GET(request){
 try{
  const user=await sessionUser(request);if(!user)return json({error:'Please sign in again'},401);requireRole(user,['super_admin']);
  const days=Number(new URL(request.url).searchParams.get('days'))===7?7:30;
  const end=new Date();end.setUTCHours(0,0,0,0);const start=new Date(end.getTime()-days*86400000);
  const db=adminDb().collection('cms_requests');const base=db.where('createdAt','>=',start).where('createdAt','<',end);
  // Read only aggregate counts. Use one date-range scan with selected non-PII fields for breakdowns.
  const config=gaConfig();const gaPromise=config?analyticsReport(config,days).then(data=>({status:'connected',data})).catch(()=>({status:'unavailable',data:null})):Promise.resolve({status:'not_configured',data:null});
  const cmsPromise=(async()=>{
   const snap=await base.select('kind','fields.look','fields.selectedGarment','fields.service').limit(10001).get();
   const counts={enquiries:0,appointments:0};const garments=Object.create(null),services=Object.create(null),looks=Object.create(null);
   const increment=(map,label)=>{if(typeof label==='string'&&label.trim()){const key=label.trim().slice(0,100);map[key]=(map[key]||0)+1;}};
   for(const doc of snap.docs.slice(0,10000)){const d=doc.data();if(d.kind==='enquiry')counts.enquiries++;else if(d.kind==='appointment')counts.appointments++;increment(garments,d.fields?.selectedGarment);increment(services,d.fields?.service);increment(looks,d.fields?.look);}
   const top=m=>Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([label,value])=>({label,value}));return {...counts,garments:top(garments),services:top(services),looks:top(looks),truncated:snap.size>10000};
  })().then(data=>({status:'connected',data})).catch(()=>({status:'unavailable',data:null}));
  const [ga,cms]=await Promise.all([gaPromise,cmsPromise]);return json({days,start:start.toISOString(),end:end.toISOString(),ga,cms});
 }catch(e){return json({error:e.status?e.message:'Insights unavailable'},e.status||503);}
}
