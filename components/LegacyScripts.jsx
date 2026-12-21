'use client';
import {correctStudioEmail,STUDIO_EMAIL} from '@/lib/studio-email.mjs';
import {lookGallery} from '@/lib/look-gallery.mjs';
import {BESPOKE_GARMENTS,measurementNames} from '@/lib/bespoke-measurements.mjs';
import {previewSectionManagement,attachCurrentViewer} from '@/lib/section-management.mjs';
import {refreshCmsPreviewSpacing} from '@/lib/cms-spacing.mjs';
import {responsiveSources} from '@/lib/media-optimisation.mjs';
import imageManifest from '@/data/optimized-images.json';
import {useEffect,useLayoutEffect} from 'react';
import {readConsent} from '@/lib/consent-preferences';
import {recordEvent} from '@/lib/analytics-client';
import {getYoutubeVideoId} from '@/lib/video-url';
let lastTrackedPath='';
const SKIP=new Set(['look-data.js','look-gallery-data.js','site-config.js','contact-config.js','new-drop.js']);
export default function LegacyScripts({scripts,products,settings,collections,curatedCollections=[],page,activeProductId,activeClothingCategoryId=null,remoteImageOptimisation=false}){
 useLayoutEffect(()=>{
  const bodyPage=page.bodyAttrs?.['data-page']||page.slug;
  document.body.dataset.page=bodyPage;
  document.body.classList.add(...String(page.bodyAttrs?.class||'theme-white').split(/\s+/).filter(Boolean));
  return()=>{if(document.body.dataset.page===bodyPage)delete document.body.dataset.page;};
 },[page.slug,page.bodyAttrs]);
 useEffect(()=>{
  let cancelled=false;const loaded=[];const legacyRoot=document.querySelector('.shaneryn-public-site');
  // Match the V6.9 browser data structures, without exposing Firestore credentials.
  window.SHANERYN_COPY=(key,fallback)=>typeof settings.contentValues?.[key]==='string'?settings.contentValues[key]:fallback;
  window.SHANERYN_RESPONSIVE_IMAGE=src=>responsiveSources(src,imageManifest,remoteImageOptimisation);
  window.SHANERYN_BESPOKE_GARMENTS=BESPOKE_GARMENTS;
  window.SHANERYN_MEASUREMENT_NAMES=measurementNames;
  window.SHANERYN_LOOKS=products.filter(p=>p.visible!==false).map(p=>({...p,cat:p.cat==='Gowns'?'Statement Outfits':p.cat}));
  window.SHANERYN_CURATED_COLLECTIONS=curatedCollections.filter(c=>c.visible!==false).map(c=>({id:c.id,name:c.name}));
  window.SHANERYN_ACTIVE_LOOK_ID=activeProductId||null;
  window.SHANERYN_LOOK_PURCHASE=undefined;
  window.SHANERYN_ACTIVE_CATEGORY_ID=activeClothingCategoryId||null;
  window.SHANERYN_CATEGORY_DEFINITIONS=collections.map(c=>({id:c.id,name:c.name,copy:c.copy||'',image:c.image||''}));
  window.SHANERYN_DETAIL_GALLERIES=Object.fromEntries((page.slug==='look'?products.filter(p=>!activeProductId||p.id===activeProductId):[]).map(p=>[p.id,{images:lookGallery(p),video:p.video||''}]));
  window.SHANERYN_CATEGORIES=Object.fromEntries(collections.map(c=>[c.name==='Gowns'?'Statement Outfits':c.name,{copy:c.copy||'',image:(c.image||'').replace(/^assets\//,''),title:c.name==='Gowns'?'Statement Outfits':c.name}]));
  window.SHANERYN_VISIBLE_CATEGORIES=collections.map(c=>c.name==='Gowns'?'Statement Outfits':c.name);
  const heroField=page.fields?.find(f=>f.kind==='background'&&f.section==='s-000');
  const heroImage=(page.patches?.[heroField?.id]?.value||heroField?.value||'assets/hero-client-shaneryn7231.jpg').replace(/^assets\//,'');
  const heroDesktop=page.heroImages?.desktop||heroImage;
  const heroMobile=page.heroImages?.mobile||heroDesktop;
  const filmUrl=page.slug==='film'?(page.filmMedia?.url||''):'';
  window.SHANERYN_SITE_CONFIG={hero:{mode:'single',slides:[{desktop:heroDesktop,mobile:heroMobile,alt:page.heroImages?.alt||'SHANERYN fashion campaign'}]},fashionFilm:{youtubeId:getYoutubeVideoId(filmUrl),autoplayOnView:false},founder:{linkedin:settings.founderLinkedin||''},social:settings.social||{},studioAddress:settings.contact?.address||''};
  window.SHANERYN_CONTACT={email:correctStudioEmail(settings.contact?.email||STUDIO_EMAIL),whatsapp:settings.contact?.whatsapp||''};
  const cmsPreview = new URLSearchParams(location.search).has('cmsPreview');
  const previewSpacing=e=>{if(cmsPreview)refreshCmsPreviewSpacing(legacyRoot,e.detail?.patches||{});};
  if(cmsPreview)document.addEventListener('shaneryn:cms-spacing-preview',previewSpacing);
  const previewOrder=e=>previewSectionManagement(legacyRoot,e.detail);
  if(cmsPreview)document.addEventListener('shaneryn:section-management-preview',previewOrder);
  const detachCurrentViewer=['bespoke','index'].includes(page.slug)?attachCurrentViewer(legacyRoot):()=>{};
  const files=[...new Set((scripts||[]).filter(src=>src&&!SKIP.has(src)&&(src!=='cms-preview.js'||cmsPreview)))];
  if(page.slug==='bespoke'&&!files.includes('contact-v67.js'))files.push('contact-v67.js');
  files.push('cms-public-forms.js',...(cmsPreview?['cms-preview.js']:[]),'shaneryn-final-v119.js','shaneryn-feedback-v1195.js','shaneryn-mobile-v120.js','shaneryn-mobile-v1202.js','shaneryn-mobile-v1203.js','shaneryn-service-v1210.js','media-loader-v1222.js',...(page.slug==='index'?['home-film-v1225.js']:[]));
  // Dynamically inserted scripts with async=false execute in insertion order,
  // but browsers may fetch them concurrently rather than one round trip at a time.
  const run=()=>Promise.all([...new Set(files)].map(src=>new Promise(resolve=>{const el=document.createElement('script');el.src='/'+src+'?v='+(src==='shaneryn-feedback-v1195.js'?'12389':src==='shaneryn-final-v119.js'?'12388':['feedback-v3.js','editorial-pages.js'].includes(src)?'123814':src==='look-detail-v45.js'?'123810':src==='site.js'?'123813':['contact-v67.js','cms-public-forms.js'].includes(src)?'12386':src==='home-film-v1225.js'?'12383':src==='shaneryn-service-v1210.js'?'123818':'1235')+'&base='+(['site.js','editorial-pages.js','cms-preview.js','look-detail-v45.js'].includes(src)?'12100':['feedback-v3.js','social-v66.js'].includes(src)?'1215':src==='signature-v51.js'?'1225':src==='mobile-inner-v69.js'?'1226':['cms-preview.js','look-detail-v45.js','ux-v48.js','editorial-pages.js','cms-public-forms.js','shaneryn-final-v119.js'].includes(src)?'1219':'1213');el.dataset.cmsLegacy='true';el.async=false;el.onload=resolve;el.onerror=()=>{console.warn('Legacy script failed:',src);resolve()};document.body.appendChild(el);loaded.push(el)})));
  run().then(()=>{if(!cancelled){document.dispatchEvent(new Event('shaneryn:legacy-ready'));if(new URLSearchParams(location.search).get('openSaved')==='1'){legacyRoot?.querySelector('button[data-open-saved]')?.click();const url=new URL(location.href);url.searchParams.delete('openSaved');history.replaceState(history.state,'',url.pathname+url.search+url.hash);}}});
  const imageObserver=new MutationObserver(records=>{for(const record of records){const img=record.target;if(img.hasAttribute('data-sh-original-src')&&img.getAttribute('src')!==img.getAttribute('data-sh-original-src')){img.removeAttribute('srcset');img.removeAttribute('data-sh-original-src');}}});
  if(legacyRoot)imageObserver.observe(legacyRoot,{attributes:true,subtree:true,attributeFilter:['src']});
  const onImageError=e=>{const img=e.target;if(img.tagName==='IMG'&&img.hasAttribute('srcset')&&img.currentSrc.includes('/_next/image?'))img.removeAttribute('srcset');};
  document.addEventListener('error',onImageError,true);
  // If an on-demand image transform is unavailable, use the SAME published original.
  // Do not use the template default or introduce a new transition.
  if(legacyRoot)legacyRoot.querySelectorAll('img[srcset]').forEach(img=>{if(img.complete&&!img.naturalWidth&&img.currentSrc)onImageError({target:img});});
  const hero=legacyRoot?.querySelector('#hero-image[data-sh-server-hero]');
  const heroMedia=window.matchMedia('(max-width:720px)');
  let heroProbe;
  const checkHero=()=>{
   if(!hero||cmsPreview||hero.style.display==='none')return;
   if(heroProbe)heroProbe.onerror=null;
   const device=heroMedia.matches?'mobile':'desktop';
   const src=hero.getAttribute('data-sh-hero-'+device),original=hero.getAttribute('data-sh-hero-'+device+'-original');
   if(!src||!original||src===original||!src.startsWith('/_next/image?'))return;
   // Same URL as the CSS background/preload; the browser coalesces the request.
   heroProbe=new Image();heroProbe.onerror=()=>{if(!cancelled)hero.style.setProperty('--sh-hero-'+device,'url('+JSON.stringify(original)+')');};heroProbe.src=src;
  };
  checkHero();heroMedia.addEventListener('change',checkHero);
  const started=new Set(),played=new WeakSet();
  const track=(name,params)=>{if(!cmsPreview)recordEvent(name,params).catch(()=>{});};
  const trackPage=()=>{
   if(cmsPreview)return;
   // Read consent before reserving the page so a first opt-in can count it.
   try{if(!readConsent(window.localStorage)?.analytics)return;}catch{return;}
   const path=location.pathname;
   if(lastTrackedPath===path)return;
   lastTrackedPath=path;track('page_view');
   if(activeProductId)track('view_item',{item_id:activeProductId});
   if(['collections','collection'].includes(page.slug))track('view_item_list',{item_list_id:page.slug,itemIds:products.map(p=>p.id)});
  };
  trackPage();
  const onConsentChange=event=>{if(event.detail?.analytics)trackPage();else lastTrackedPath='';};
  window.addEventListener('shaneryn:consent-updated',onConsentChange);
  const onRequest=e=>{const kind=e.detail?.kind==='appointment'?'appointment':'enquiry';track('generate_lead',{method:kind,item_id:activeProductId});if(kind==='appointment')track('appointment_request');};
  const onClick=e=>{
   if(!e.isTrusted)return;const el=e.target.closest('a,button');if(!el)return;
   const href=el.getAttribute('href')||'';
   if(/^tel:/i.test(href))track('phone_click');else if(/^mailto:/i.test(href))track('email_click');else if(/^(https:\/\/(?:wa\.me|api\.whatsapp\.com)\/|whatsapp:)/i.test(href))track('whatsapp_click');
   const product=products.find(p=>p.publicPath===href);if(product)track('select_item',{item_id:product.id,item_list_id:page.slug});
   if(el.matches('#detail-enquire,#detail-details-request,#ld-sticky-request,#ld-mobile-request,#ld-measure-toggle'))track('buy_now_click',{item_id:activeProductId});
   const service=el.closest('[data-service-id]');if(service)track('select_service',{service_id:service.dataset.serviceId});
   if(el.hasAttribute('data-sh-load-video'))track('video_start',{item_id:activeProductId});
  };
  const onFocus=e=>{const form=e.target.closest('form,#ld-measure-panel');const formId=form?.id;if(!['ep-contact-form','inquiry-form','v67-appointment-form','cv3-measure-form','ld-measure-panel'].includes(formId)||started.has(formId))return;started.add(formId);track('form_start',{form_id:formId,item_id:activeProductId});if(formId==='v67-appointment-form')track('appointment_start',{form_id:formId});};
  const onChange=e=>{if(e.target.id==='sh1219-garment')track('select_garment',{item_id:activeProductId,garment_id:e.target.value});};
  const onPlay=e=>{if(e.target.tagName==='VIDEO'&&!played.has(e.target)){played.add(e.target);track('video_start',{item_id:activeProductId});}};
  const onWishlist=e=>track(e.detail?.saved?'add_to_wishlist':'remove_from_wishlist',{item_id:e.detail?.id});
  document.addEventListener('shaneryn:request-sent',onRequest);
  document.addEventListener('click',onClick,true);document.addEventListener('focusin',onFocus);document.addEventListener('change',onChange);document.addEventListener('play',onPlay,true);document.addEventListener('shaneryn:wishlist',onWishlist);
  return()=>{cancelled=true;document.removeEventListener('shaneryn:cms-spacing-preview',previewSpacing);
   document.removeEventListener('shaneryn:section-management-preview',previewOrder);detachCurrentViewer();heroMedia.removeEventListener('change',checkHero);if(heroProbe)heroProbe.onerror=null;imageObserver.disconnect();document.removeEventListener('error',onImageError,true);legacyRoot?.dispatchEvent(new Event('shaneryn:legacy-cleanup'));window.removeEventListener('shaneryn:consent-updated',onConsentChange);loaded.forEach(el=>el.remove());document.removeEventListener('shaneryn:request-sent',onRequest);document.removeEventListener('click',onClick,true);document.removeEventListener('focusin',onFocus);document.removeEventListener('change',onChange);document.removeEventListener('play',onPlay,true);document.removeEventListener('shaneryn:wishlist',onWishlist)};
 },[scripts,products,settings,collections,curatedCollections,page,activeProductId,activeClothingCategoryId,remoteImageOptimisation]);
 return null;
}
