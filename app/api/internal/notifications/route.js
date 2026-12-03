import {adminDb,json} from '@/lib/cms-admin-server';
import {drain} from '@/lib/notification-engine.mjs';
import {bearerOK} from '@/lib/notification-auth.mjs';
export const runtime='nodejs';
export const maxDuration=60;
export async function GET(request){if(!bearerOK(request.headers.get('authorization'),process.env.CRON_SECRET))return json({error:'Unauthorized'},401);try{return json(await drain(adminDb()))}catch{return json({error:'Queue unavailable'},503)}}
