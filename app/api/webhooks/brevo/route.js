import {adminDb,json} from '@/lib/cms-admin-server';
import {webhook} from '@/lib/notification-engine.mjs';
import {bearerOK} from '@/lib/notification-auth.mjs';
export const runtime='nodejs';
export async function POST(request){if(!bearerOK(request.headers.get('authorization'),process.env.BREVO_WEBHOOK_SECRET))return json({error:'Unauthorized'},401);try{const raw=await request.text();if(raw.length>200000)return json({error:'Payload too large'},413);const p=JSON.parse(raw);const events=Array.isArray(p)?p:[p];if(events.length>100)return json({error:'Too many events'},413);for(const event of events)await webhook(adminDb(),event);return json({ok:true})}catch{return json({error:'Webhook could not be processed'},503)}}
