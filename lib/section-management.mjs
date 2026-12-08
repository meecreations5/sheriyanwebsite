import {normalizeHomeFilm} from './home-film.mjs';
export const CURRENT_WORK='s-006';
export const HOME_CURRENT_WORK='s-007';
const bespokeOrder=['s-000','s-004','s-001','s-002',CURRENT_WORK,'s-003','s-005'];
export function extendSectionDefinitions(page,slug){
 if(!page)return page;
 if(slug==='index')return {...page,sections:[...(page.sections||[]).filter(s=>s.id!==HOME_CURRENT_WORK),{id:HOME_CURRENT_WORK,title:'Current Work',originalId:'current-work',parent:false,visible:true,order:5.5}]};
 if(slug!=='bespoke')return page;
 const sections=[...(page.sections||[]).filter(s=>s.id!==CURRENT_WORK),{id:CURRENT_WORK,title:'Current Work',originalId:'current-work',parent:false,visible:true,order:4}];
 return {...page,sections:sections.map(s=>({...s,order:bespokeOrder.includes(s.id)?bespokeOrder.indexOf(s.id):s.order}))};
}
export function orderedSections(sections=[],state={}){
 const sorted=sections.map((s,i)=>({s,i,order:Number(state[s.id]?.order??s.order??i)})).sort((a,b)=>a.order-b.order||Number(a.s.order??a.i)-Number(b.s.order??b.i)||a.i-b.i).map(x=>x.s);
 const current=sorted.find(s=>s.id===HOME_CURRENT_WORK&&s.originalId==='current-work');
 if(current&&state[HOME_CURRENT_WORK]?.order==null){const i=sorted.indexOf(current);sorted.splice(i,1);const after=sorted.findIndex(s=>s.originalId==='bespoke');sorted.splice(after<0?sorted.length:after+1,0,current);}
 return sorted;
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
 return {heading:text(v.heading??'Current Work',180),description:text(v.description,2000),media:(Array.isArray(v.media)?v.media:[]).slice(0,60).map((m,i)=>{const type=m?.type==='video'?'video':'image';return {id:/^[\w-]{1,90}$/.test(m?.id||'')?m.id:`current-${i+1}`,type,src:(type==='video'?video:image)(m?.src),poster:type==='video'?image(m?.poster):'',alt:text(m?.alt,180),visible:m?.visible!==false,showOnHomepage:m?.showOnHomepage!==false};})};
}
export function normalizeTestimonials(raw={}){const v=raw&&typeof raw==='object'?raw:{};return {mode:v.mode==='live'?'live':'coming-soon',heading:text(v.heading??'Coming Soon',180)||'Coming Soon',description:text(v.description,2000)};}
export function currentWorkContent(raw){return homeCurrentWorkContent(raw,false);}
export function homeCurrentWorkContent(raw,home=true){
 const v=normalizeCurrentWork(raw),items=v.media.filter(m=>m.visible&&(!home||m.showOnHomepage)&&m.src);
 if(home){
  const cards=items.map((m,i)=>`<button type="button" class="occasion-ref-card sh-home-current-card" data-current-type="${m.type}" data-current-src="${esc(m.src)}" data-current-alt="${esc(m.alt)}" aria-label="View ${esc(m.alt||'Current Work '+(i+1))}" style="--cw-mobile-column:${Math.floor(i/4)*2+i%2+1};--cw-mobile-row:${Math.floor(i%4/2)+1}">${m.type==='image'||m.poster?`<img src="${esc(m.type==='image'?m.src:m.poster)}" alt="${esc(m.alt||'Current Work photograph')}" loading="lazy" decoding="async"/>`:`<span class="sh-home-current-video" aria-hidden="true">▶</span>`}<span class="occasion-ref-copy"><span class="occasion-ref-name">${m.alt?`<strong>${esc(m.alt)}</strong>`:''}</span><span class="occasion-ref-arrow" aria-hidden="true">↗</span></span></button>`).join('');
  return {empty:!items.length,html:`<div class="wrap occasion-ref-wrap"><div class="occasion-ref-heading"><div class="occasion-ref-title">${v.heading?`<h2>${esc(v.heading)}</h2><span aria-hidden="true" class="occasion-ref-underline"></span>`:''}${v.description?`<p class="sh-home-current-description">${esc(v.description)}</p>`:''}</div></div><div class="sh-current-controls" hidden><button type="button" data-current-scroll="-1" aria-label="Previous work">&#8592;</button><button type="button" data-current-scroll="1" aria-label="Next work">&#8594;</button></div><div class="occasion-ref-grid sh-current-track${items.length>4?' sh-home-current-overflow':''}" tabindex="0" aria-label="Scroll Current Work">${cards}</div></div>`};
 }
 const cards=items.map((m,i)=>`<button type="button" class="v63-work-item" data-current-type="${m.type}" data-current-src="${esc(m.src)}" data-current-alt="${esc(m.alt)}" aria-label="View ${esc(m.alt||'Current Work '+(i+1))}">${m.type==='image'||m.poster?`<img src="${esc(m.type==='image'?m.src:m.poster)}" alt="${esc(m.alt||'Current Work photograph')}" loading="lazy" decoding="async"/>`:`<span class="sh-home-current-video" aria-hidden="true">▶</span>`}<span class="v63-work-overlay" aria-hidden="true"><span>${String(i+1).padStart(2,'0')} / ${m.type==='video'?'PLAY':'VIEW'}</span><span>↗</span></span></button>`).join('');
 return {empty:!items.length,html:`<div class="wrap v63-section-head"><div>${v.heading?`<h2>${esc(v.heading)}</h2>`:''}</div>${v.description?`<p>${esc(v.description)}</p>`:''}</div><div class="wrap sh-current-past-wrap"><div class="sh-current-controls" hidden><button type="button" data-current-scroll="-1" aria-label="Previous work">&#8592;</button><button type="button" data-current-scroll="1" aria-label="Next work">&#8594;</button></div><div class="v63-gallery-columns sh-current-track" tabindex="0" aria-label="Scroll Current Work">${cards}</div></div>`};
}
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
 if(page.slug==='index'){
  const content=homeCurrentWorkContent(page.homeCurrentWork);
  const section=$('<section id="home-current-work" class="occasion-section shop-v4 occasion-reference sh-home-current-work" data-cms-section="s-007" aria-label="Current Work"></section>').html(content.html);
  if(content.empty)section.attr('data-sh-current-empty','true');
  main.children('#bespoke').after(section);
 }
 const sections=(page.sections||[]).filter(s=>!s.parent),state=page.sectionSettings||{};
 const order=orderedSections(sections,state).map(s=>s.id),rank=new Map(order.map((id,i)=>[id,i]));
 const units=main.children().toArray().filter(n=>rank.has($(n).attr('data-sh-section-order')||$(n).attr('data-cms-section')));
 for(const n of units){const el=$(n),id=el.attr('data-sh-section-order')||el.attr('data-cms-section');el.attr('data-sh-section-order',id);if(state[id]?.visible===false)el.attr('data-sh-section-hidden','true');}
 if(page.slug==='bespoke'||page.slug==='index'||Object.values(state).some(s=>s?.order!=null)){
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
 const refresh=()=>root.querySelectorAll('.sh-current-track').forEach(track=>{const controls=track.previousElementSibling;if(!controls?.classList.contains('sh-current-controls'))return;const max=track.scrollWidth-track.clientWidth;controls.hidden=max<=2;controls.firstElementChild.disabled=track.scrollLeft<=2;controls.lastElementChild.disabled=track.scrollLeft>=max-2;});
 const onScroll=e=>{if(e.target.matches?.('.sh-current-track'))refresh();};
 const observer=new MutationObserver(refresh);observer.observe(root,{childList:true,subtree:true});doc.defaultView.addEventListener('resize',refresh);root.addEventListener('scroll',onScroll,true);refresh();
 const click=e=>{const arrow=e.target.closest?.('[data-current-scroll]');if(arrow&&root.contains(arrow)){const track=arrow.parentElement.nextElementSibling;track.scrollBy({left:Number(arrow.dataset.currentScroll)*track.clientWidth,behavior:doc.defaultView.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;}const btn=e.target.closest?.('[data-current-type][data-current-src]');if(!btn||!root.contains(btn))return;const src=(btn.dataset.currentType==='video'?video:image)(btn.dataset.currentSrc);if(!src)return;last=btn;
  const archive=!!btn.closest('#current-work');
  if(dialog&&dialog.classList.contains('v63-work-dialog')!==archive){dialog.remove();dialog=null;}
  if(!dialog){dialog=doc.createElement('dialog');dialog.className=archive?'v63-work-dialog sh-current-archive-dialog':'sh-current-dialog';dialog.setAttribute('aria-label','Current Work media');
   if(archive){dialog.innerHTML='<div class="v63-work-dialog-shell"><button type="button" class="v63-close" aria-label="Close media viewer">×</button><div class="sh-current-archive-media"></div><div class="v63-work-dialog-footer"><button type="button" aria-label="Previous work">←</button><span aria-live="polite"></span><button type="button" aria-label="Next work">→</button></div></div>';dialog.querySelector('.v63-close').addEventListener('click',close);const footer=dialog.querySelector('.v63-work-dialog-footer');const step=direction=>{const cards=Array.from(root.querySelectorAll('#current-work [data-current-src]'));const i=cards.indexOf(last);if(cards.length)cards[(i+direction+cards.length)%cards.length].click();};footer.firstElementChild.addEventListener('click',()=>step(-1));footer.lastElementChild.addEventListener('click',()=>step(1));dialog.addEventListener('keydown',ev=>{if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();step(ev.key==='ArrowLeft'?-1:1);}});
   }else{const b=doc.createElement('button');b.type='button';b.textContent='Close ×';b.addEventListener('click',close);dialog.append(b,doc.createElement('div'));}
   dialog.addEventListener('close',()=>{(dialog.querySelector('.sh-current-archive-media')||dialog.lastChild).replaceChildren();last?.focus();});dialog.addEventListener('click',ev=>{if(ev.target===dialog)close();});root.append(dialog);}
  const media=doc.createElement(btn.dataset.currentType==='video'?'video':'img');media.src=src;if(media.tagName==='VIDEO'){media.controls=true;media.playsInline=true;media.setAttribute('aria-label',btn.dataset.currentAlt||'Current Work video');}else media.alt=btn.dataset.currentAlt||'Current Work photograph';(dialog.querySelector('.sh-current-archive-media')||dialog.lastChild).replaceChildren(media);if(archive){const cards=Array.from(root.querySelectorAll('#current-work [data-current-src]'));dialog.querySelector('.v63-work-dialog-footer span').textContent=String(cards.indexOf(btn)+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');}if(!dialog.open)dialog.showModal();
 };root.addEventListener('click',click);return ()=>{root.removeEventListener('click',click);root.removeEventListener('scroll',onScroll,true);doc.defaultView.removeEventListener('resize',refresh);observer.disconnect();dialog?.remove();};
}
