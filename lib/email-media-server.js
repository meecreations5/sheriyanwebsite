import 'server-only';
import sharp from 'sharp';
import {readFile,stat} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
import {adminBucket} from '@/lib/cms-admin-server';
import {publicMediaUrl} from '@/lib/cms-media-server';
import {emailMediaSource,emailMediaSettings} from './email-media.mjs';
const MAX=20*1024*1024;
export async function prepareEmailMedia(source,kind='photo'){
 const input=emailMediaSource(source);if(!input)throw Error('Select a public SHANERYN media image');let buffer;
 if(input.local){const path=resolve(process.cwd(),'public',input.local.slice(1));if((await stat(path)).size>MAX)throw Error('Email image source exceeds 20 MB');buffer=await readFile(path);}
 else{const file=adminBucket().file(input.path);const [meta]=await file.getMetadata();if(Number(meta.size)>MAX||!String(meta.contentType).startsWith('image/'))throw Error('Select an image up to 20 MB');[buffer]=await file.download();}
 if(buffer.length>MAX)throw Error('Email image source exceeds 20 MB');const settings=emailMediaSettings(kind),hash=createHash('sha256').update(buffer).update(JSON.stringify(settings)).digest('hex');const path=`media/email-${hash}.${settings.format==='png'?'png':'jpg'}`,file=adminBucket().file(path);const token=randomUUID();
 let pipeline=sharp(buffer,{limitInputPixels:40000000}).rotate().resize({width:settings.width,height:settings.height,fit:'inside',withoutEnlargement:true});const bytes=await (settings.format==='png'?pipeline.png({compressionLevel:9,palette:true}):pipeline.flatten({background:'#ffffff'}).jpeg({quality:78,mozjpeg:true})).toBuffer();
 try{await file.save(bytes,{resumable:false,preconditionOpts:{ifGenerationMatch:0},metadata:{contentType:settings.format==='png'?'image/png':'image/jpeg',cacheControl:'public,max-age=31536000,immutable',metadata:{firebaseStorageDownloadTokens:token}}});return {url:publicMediaUrl(path,token),bytes:bytes.length};}catch(e){if(Number(e.code)!==412)throw e;const [meta]=await file.getMetadata();const existing=String(meta.metadata?.firebaseStorageDownloadTokens||'').split(',')[0];if(!existing)throw Error('Optimised image has no download token');return {url:publicMediaUrl(path,existing),bytes:Number(meta.size)||bytes.length};}
}
