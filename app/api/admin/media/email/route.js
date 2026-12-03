import {assertOrigin,json} from '@/lib/cms-admin-server';
import {sessionUser,requireRole} from '@/lib/cms-session';
import {prepareEmailMedia} from '@/lib/email-media-server';
export const runtime='nodejs';export const maxDuration=60;
export async function POST(request){try{assertOrigin(request);const user=await sessionUser(request);if(!user)return json({error:'Please sign in again'},401);requireRole(user,['super_admin']);const {source,kind}=await request.json();if(!['logo','banner','photo'].includes(kind))return json({error:'Invalid image type'},400);return json(await prepareEmailMedia(source,kind));}catch(e){console.error('Email media:',e.message);return json({error:e.status?e.message:'Could not prepare email image. Select a supported public image up to 20 MB.'},e.status||400)}}
