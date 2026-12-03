import 'server-only';
import manifest from '@/data/optimized-images.json';
import previews from '@/data/media-previews.json';
import {responsiveSources,mediaPreview} from './media-optimisation.mjs';
export function optimiseImages($,slug){
 const remote=process.env.SHANERYN_IMAGE_OPTIMIZER==='1';
 let first=true;
 $('main img[src]').each((_,node)=>{
  const img=$(node),src=img.attr('src');
  if(img.is('.logo-original,.logo-inverse,[data-service-fallback]')||img.attr('aria-hidden')==='true')return;
  if(!img.attr('loading')){if(img.attr('fetchpriority')==='high'||(first&&slug!=='index'))img.attr('loading','eager');else img.attr('loading','lazy');}
  first=false;
  if(!img.attr('decoding'))img.attr('decoding','async');
  const preview=mediaPreview(src,previews,remote);if(preview&&!img.closest('picture').length){img.attr('data-sh-preview',preview);if(img.attr('loading')==='eager'||img.attr('fetchpriority')==='high'){img.addClass('sh-media-pending');img.attr('style',(img.attr('style')||'')+';--sh-preview:url('+JSON.stringify(preview)+')');}}
  if(img.attr('srcset')||img.closest('picture').length)return;
  const srcset=responsiveSources(src,manifest,remote);
  if(!srcset)return;
  img.attr('data-sh-original-src',src).attr('srcset',srcset).attr('sizes',img.closest('.occasion-ref-card,.look-card').length?'(max-width: 767px) 50vw, 33vw':'(max-width: 767px) 100vw, 60vw');
 });
 $('main video').each((_,node)=>{const video=$(node);if(!video.attr('autoplay'))video.attr('preload','none');const poster=video.attr('poster');if(poster&&remote){const variants=responsiveSources(poster,manifest,true);if(variants)video.attr('poster',variants.split(', ')[0].split(' ')[0]);}});
}
