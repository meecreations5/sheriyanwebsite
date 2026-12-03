import {optimisableStorageUrl} from './media-optimisation.mjs';
// Only public media URLs; never insert raw CMS strings into CSS.
export function heroMediaPath(value){
 const raw=String(value||'').trim();
 if(!raw||/[<>\s\x00-\x1f\\]/.test(raw))return '';
 if(/^assets\//.test(raw))return '/'+raw;
 if(raw.startsWith('/')&&!raw.startsWith('//'))return raw;
 try{const url=new URL(raw);return url.protocol==='https:'&&!url.username&&!url.password?url.href:'';}catch{return '';}
}
export function heroSources(page,manifest={},remote=false){
 const field=page.fields?.find(f=>f.kind==='background'&&f.section==='s-000');
 const patch=page.patches?.[field?.id];
 const fallback=heroMediaPath(patch?.value)||heroMediaPath(field?.value);
 const desktop=heroMediaPath(page.heroImages?.desktop)||heroMediaPath(page.heroImages?.mobile)||fallback;
 const mobile=heroMediaPath(page.heroImages?.mobile)||desktop;
 const variant=(src,width)=>{
  const variants=Object.hasOwn(manifest,src)?manifest[src].variants||[]:[];
  if(variants.length)return (variants.find(v=>v.width>=width)||variants.at(-1)).src;
  if(remote&&optimisableStorageUrl(src))return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=85`;
  return src;
 };
 return {desktop:variant(desktop,1920),mobile:variant(mobile,1080),desktopOriginal:desktop,mobileOriginal:mobile,alt:page.heroImages?.alt||'',hidden:patch?.visible===false||page.sectionSettings?.['s-000']?.visible===false};
}
export function cssImage(src){return src?'url("'+src.replace(/["\\\n\r\f<>]/g,c=>encodeURIComponent(c))+'")':'none';}
// Separate responsive variables avoid downloading the desktop background on mobile.
export function heroInlineStyle(existing,sources){
 const base=String(existing||'').replace(/(?:^|;)\s*background-image\s*:\s*url\((?:"[^"]*"|'[^']*'|[^)]*)\)\s*(?:!important)?(?=;|$)/gi,'');
 return `${base};--sh-hero-desktop:${cssImage(sources.desktop)};--sh-hero-mobile:${cssImage(sources.mobile)}`;
}
