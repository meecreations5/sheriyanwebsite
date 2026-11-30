import {stylingServices,stylingServiceMedia} from './styling-service-media.mjs';
const bespokeIds=[['f00041','f00042','f00182','f00181','f00183'],['f00046','f00047','f00185','f00184','f00186'],['f00051','f00052','f00188','f00187','f00189']];
const hidden=p=>p?.visible===false||p?.value===false;
const safeImage=v=>{const s=String(v||'').trim();return /^(https:\/\/[^/]|\/(?!\/)|assets\/)/i.test(s)&&!/[<>\r\n]/.test(s)?s.replace(/^assets\//,'/assets/'):''};
export function serviceCatalogue(page,origin){
 const patches=page?.patches||{};
 return stylingServices.map(([slug,name,asset],i)=>{
  const base=stylingServiceMedia(patches,slug,name,asset);
  const visible=page?.visible!==false&&page?.sectionSettings?.[origin==='bespoke'?'s-002':'s-001']?.visible!==false;
  if(origin!=='bespoke')return {...base,slug,name,visible:visible&&base.visible,source:safeImage(base.source)||base.fallback};
  const [src,alt,photo,link,cta]=bespokeIds[i];
  return {...base,slug,name,visible:visible&&(!hidden(patches[link])||!hidden(patches[cta])),photoVisible:!hidden(patches[src])&&!hidden(patches[photo])&&!hidden(patches[link]),source:safeImage(patches[src]?.value)||base.fallback,alt:String(patches[alt]?.value??name)};
 });
}
export function appointmentHref(slug,origin,mode=''){
 const q=new URLSearchParams({service:slug,origin});if(mode)q.set('mode',mode);return (slug==='Bespoke'?'/appointment?':'/styling-services?')+q.toString()+(slug==='Bespoke'?'':'#book-appointment');
}
