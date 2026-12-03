import 'server-only';
import {loadProducts} from '@/lib/cms-data';
import {prepareEmailMedia} from './email-media-server';
export async function publicProductEmailPhoto(id){if(!id||typeof id!=='string')return {};const p=(await loadProducts({fresh:true})).find(x=>x.id===id&&x.visible!==false);const source=p?.catalogueImg||p?.img||p?.gallery?.[0]?.src;if(!source)return {};return {productPhoto:(await prepareEmailMedia(source,'photo')).url};}
