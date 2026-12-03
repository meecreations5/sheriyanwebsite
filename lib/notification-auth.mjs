import {timingSafeEqual} from 'node:crypto';
export function bearerOK(header,secret){if(typeof secret!=='string'||secret.length<24)return false;const a=Buffer.from(header||''),b=Buffer.from('Bearer '+secret);return a.length===b.length&&timingSafeEqual(a,b)}
