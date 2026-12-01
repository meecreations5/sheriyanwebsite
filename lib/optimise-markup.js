import 'server-only';
import {load} from 'cheerio';
import manifest from '@/data/optimized-images.json';
import {responsiveSources} from './media-optimisation.mjs';
export function optimiseMarkup(markup){
 if(process.env.SHANERYN_IMAGE_OPTIMIZER!=='1'&&!Object.keys(manifest).some(path=>markup.includes(path)))return markup;
 const $=load(markup,{decodeEntities:false},false);
 $('main img[src]').each((_,node)=>{
  const img=$(node),src=img.attr('src');
  if(img.closest('picture').length||img.attr('srcset')||img.is('.logo-original,.logo-inverse,#edit-hero-image,#detail-image,#detail-crop,[data-service-fallback]')||img.attr('aria-hidden')==='true')return;
  const srcset=responsiveSources(src,manifest,process.env.SHANERYN_IMAGE_OPTIMIZER==='1');
  if(!srcset)return;
  img.attr('data-sh-original-src',src).attr('srcset',srcset).attr('sizes','(max-width: 767px) 100vw, 60vw');
  if(!img.attr('decoding'))img.attr('decoding','async');
 });
 return $.root().html();
}
