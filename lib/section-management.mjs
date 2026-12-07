import {normalizeHomeFilm} from './home-film.mjs';
export const CURRENT_WORK='s-006';
const bespokeOrder=['s-000','s-004','s-001','s-002',CURRENT_WORK,'s-003','s-005'];
export function extendSectionDefinitions(page,slug){
 if(!page||slug!=='bespoke')return page;
 const sections=[...(page.sections||[]).filter(s=>s.id!==CURRENT_WORK),{id:CURRENT_WORK,title:'Current Work',originalId:'current-work',parent:false,visible:true,order:4}];
 return {...page,sections:sections.map(s=>({...s,order:bespokeOrder.includes(s.id)?bespokeOrder.indexOf(s.id):s.order}))};
}
export function orderedSections(sections=[],state={}){
 return sections.map((s,i)=>({s,i,order:Number(state[s.id]?.order??s.order??i)})).sort((a,b)=>a.order-b.order||Number(a.s.order??a.i)-Number(b.s.order??b.i)||a.i-b.i).map(x=>x.s);
}
export function moveSection(sections,state,id,target){
 const items=orderedSections(sections.filter(s=>!s.parent),state);const i=items.findIndex(s=>s.id===id),j=typeof target==='number'?i+target:items.findIndex(s=>s.id===target);
 if(i<0||j<0||j>=items.length||i===j)return state;
 items.splice(j,0,items.splice(i,1)[0]);return {...state,...Object.fromEntries(items.map((s,order)=>[s.id,{...state?.[s.id],visible:state?.[s.id]?.visible!==false,order}]))};
}
const text=(v,max)=>String(v??'').trim().slice(0,max);
const image=v=>normalizeHomeFilm({desktopPoster:v}).desktopPoster;
const video=v=>normalizeHomeFilm({desktopVideo:v}).desktopVideo;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function normalizeCurrentWork(raw={}){
 const v=raw&&typeof raw==='object'?raw:{};
 return {heading:text(v.heading??'Current Work',180),description:text(v.description,2000),media:(Array.isArray(v.media)?v.media:[]).slice(0,60).map((m,i)=>{const type=m?.type==='video'?'video':'image';return {id:/^[\w-]{1,90}$/.test(m?.id||'')?m.id:`current-${i+1}`,type,src:(type==='video'?video:image)(m?.src),poster:type==='video'?image(m?.poster):'',alt:text(m?.alt,180),visible:m?.visible!==false};})};
}
export function normalizeTestimonials(raw={}){const v=raw&&typeof raw==='object'?raw:{};return {mode:v.mode==='live'?'live':'coming-soon',heading:text(v.heading??'Coming Soon',180)||'Coming Soon',description:text(v.description,2000)};}
export function currentWorkContent(raw){const v=normalizeCurrentWork(raw),items=v.media.filter(m=>m.visible&&m.src);return {empty:!items.length,html:`<div class="wrap v63-section-head"><div>${v.heading?`<h2>${esc(v.heading)}</h2>`:''}</div>${v.description?`<p>${esc(v.description)}</p>`:''}</div><div class="wrap sh-current-grid">${items.map(m=>m.type==='video'?`<article class="sh-current-item"><video src="${esc(m.src)}" ${m.poster?`poster="${esc(m.poster)}"`:''} controls playsinline preload="none" aria-label="${esc(m.alt||'Current Work video')}"></video><button type="button" class="sh-current-expand" data-current-type="video" data-current-src="${esc(m.src)}" data-current-alt="${esc(m.alt)}">View video</button></article>`:`<button type="button" class="sh-current-item" data-current-type="image" data-current-src="${esc(m.src)}" data-current-alt="${esc(m.alt)}" aria-label="View ${esc(m.alt||'Current Work photograph')}"><img src="${esc(m.src)}" alt="${esc(m.alt||'SHANERYN Current Work photograph')}" loading="lazy" decoding="async"/></button>`).join('')}</div>`};}
export function testimonialContent(raw){const v=normalizeTestimonials(raw);return `<h1>${esc(v.heading)}</h1>${v.description?`<p>${esc(v.description)}</p>`:''}`;}
// Final rendering runs after generated sections exist. The measurement wrapper
// remains intact, with its original anchor; the experience is an independent section.
export function applySectionManagement($,page){
 const main=$('main').first();if(!main.length)return;
 if(page.slug==='bespoke'){
  const wrapper=main.children('#measurement-guide').first(),ways=wrapper.children('#ways-to-work').first();
  if(ways.length)wrapper.before(ways.remove());
  if(wrapper.length)wrapper.attr('data-sh-section-order','s-001');
  const content=currentWorkContent(page.currentWork);
  const section=$('<section id="current-work" class="v63-gallery sh-current-work" data-cms-section="s-006" aria-label="Current Work"></section>').html(content.html);
  if(content.empty)section.attr('data-sh-current-empty','true');
  $('#past-work').before(section);
 }
 const sections=(page.sections||[]).filter(s=>!s.parent),state=page.sectionSettings||{};
 const order=orderedSections(sections,state).map(s=>s.id),rank=new Map(order.map((id,i)=>[id,i]));
 const units=main.children().toArray().filter(n=>rank.has($(n).attr('data-sh-section-order')||$(n).attr('data-cms-section')));
 for(const n of units){const el=$(n),id=el.attr('data-sh-section-order')||el.attr('data-cms-section');el.attr('data-sh-section-order',id);if(state[id]?.visible===false)el.attr('data-sh-section-hidden','true');}
 if(page.slug==='bespoke'||Object.values(state).some(s=>s?.order!=null)){
  const sorted=units.slice().sort((a,b)=>rank.get($(a).attr('data-sh-section-order'))-rank.get($(b).attr('data-sh-section-order')));
  const markers=units.map(n=>{const mark=$('<div data-sh-order-marker></div>');$(n).before(mark);return mark;});units.forEach(n=>$(n).remove());markers.forEach((m,i)=>m.replaceWith(sorted[i]));
 }
 if(page.slug==='testimonials'){
  const cfg=normalizeTestimonials(page.testimonialsDisplay);main.children().attr('data-sh-testimonials-original','true');
  main.prepend($('<section class="sh-testimonials-soon" aria-label="Testimonials"></section>').html(testimonialContent(cfg)));
  main.attr('data-sh-testimonials-mode',cfg.mode);
 }
}
export function previewSectionManagement(root,data){
 const main=root?.querySelector('main');if(!main)return;
 const state=data.sectionSettings||{},rank=new Map((data.sectionOrder||[]).map((id,i)=>[id,i]));
 const units=Array.from(main.children).filter(n=>n.hasAttribute('data-sh-section-order'));
 for(const el of units){const id=el.getAttribute('data-sh-section-order');el.toggleAttribute('data-sh-section-hidden',state[id]?.visible===false);}
 if(rank.size){const sorted=units.slice().sort((a,b)=>(rank.get(a.getAttribute('data-sh-section-order'))??999)-(rank.get(b.getAttribute('data-sh-section-order'))??999));if(sorted.some((n,i)=>n!==units[i])){const markers=units.map(n=>{const marker=main.ownerDocument.createComment('section order');n.before(marker);return marker;});units.forEach(n=>n.remove());markers.forEach((m,i)=>m.replaceWith(sorted[i]));}}
 const current=main.querySelector('#current-work');if(current&&Object.hasOwn(data,'currentWork')){const cfg=currentWorkContent(data.currentWork);if(current.dataset.shCurrentDraft!==cfg.html){current.innerHTML=cfg.html;current.dataset.shCurrentDraft=cfg.html;}current.toggleAttribute('data-sh-current-empty',cfg.empty);}
 const soon=main.querySelector('.sh-testimonials-soon');if(soon&&Object.hasOwn(data,'testimonialsDisplay')){const cfg=normalizeTestimonials(data.testimonialsDisplay);soon.innerHTML=testimonialContent(cfg);main.setAttribute('data-sh-testimonials-mode',cfg.mode);}
}
export function attachCurrentViewer(root){
 if(!root)return ()=>{};const doc=root.ownerDocument;let dialog=null,last=null;
 const close=()=>{if(dialog?.open)dialog.close();};
 const click=e=>{const btn=e.target.closest?.('[data-current-type][data-current-src]');if(!btn||!root.contains(btn))return;const src=(btn.dataset.currentType==='video'?video:image)(btn.dataset.currentSrc);if(!src)return;last=btn;
  if(!dialog){dialog=doc.createElement('dialog');dialog.className='sh-current-dialog';dialog.setAttribute('aria-label','Current Work media');const b=doc.createElement('button');b.type='button';b.textContent='Close ×';b.addEventListener('click',close);dialog.append(b,doc.createElement('div'));dialog.addEventListener('close',()=>{dialog.lastChild.replaceChildren();last?.focus();});dialog.addEventListener('click',ev=>{if(ev.target===dialog)close();});root.append(dialog);}
  const media=doc.createElement(btn.dataset.currentType==='video'?'video':'img');media.src=src;if(media.tagName==='VIDEO'){media.controls=true;media.playsInline=true;media.setAttribute('aria-label',btn.dataset.currentAlt||'Current Work video');}else media.alt=btn.dataset.currentAlt||'Current Work photograph';dialog.lastChild.replaceChildren(media);if(!dialog.open)dialog.showModal();
 };root.addEventListener('click',click);return ()=>{root.removeEventListener('click',click);dialog?.remove();};
}
