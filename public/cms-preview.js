/* Same-origin admin frame; never enable editing or submissions from public pages. */
(()=>{if(window.parent===window||!new URLSearchParams(location.search).has('cmsPreview'))return;
 const allowedUrl=value=>/^(https:\/\/|\/(?!\/)|assets\/|#|mailto:|tel:|[a-z0-9][\w/-]*\.html(?:[?#].*)?$)/i.test(String(value||''))&&!/[<>]/.test(String(value||''));
 const original=new WeakMap();
 function show(el,visible){if(!original.has(el))original.set(el,{display:el.style.display,hidden:el.getAttribute('aria-hidden')});const prior=original.get(el);if(visible){el.style.removeProperty('display');if(prior.display&&prior.display!=='none')el.style.display=prior.display;el.removeAttribute('aria-hidden')}else{el.style.setProperty('display','none','important');el.setAttribute('aria-hidden','true')}}
 function apply(data){
  const {patches={},sectionSettings={},heroImages={},homeFilmMedia={},filmMedia={}}=data;
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_COMMENT),comments=[];
  while(walker.nextNode())comments.push(walker.currentNode);
  for(const comment of comments){const id=String(comment.data||'');if(!id.startsWith('cms:'))continue;const patch=patches[id.slice(4)];if(!patch)continue;const end='/'+id;let n=comment.nextSibling;const nodes=[];while(n&&(n.nodeType===Node.TEXT_NODE||(n.nodeType===Node.ELEMENT_NODE&&n.classList.contains('sh-action-arrow')))){nodes.push(n);n=n.nextSibling}if(n?.nodeType===Node.COMMENT_NODE&&n.data===end){nodes.forEach(node=>node.remove());comment.after(document.createTextNode(patch.visible===false&&!/f1222-appointment-(?:submit|serviceDisplay|\w+Label)$/.test(id)?'':String(patch.value??'')))}const parent=comment.parentElement;if(parent){if(patch.fontSize)parent.style.fontSize=Number(patch.fontSize)+'px';if(['left','center','right'].includes(patch.textAlign))parent.style.textAlign=patch.textAlign;if([300,400,500,600,700].includes(Number(patch.fontWeight)))parent.style.fontWeight=String(patch.fontWeight)}}
  for(const [id,patch] of Object.entries(patches)){if(!patch||!/^[-\w]+$/.test(id))continue;for(const attr of ['src','href','background','visibility','alt','title','placeholder','aria_label'])for(const el of document.querySelectorAll(`[data-cms-${attr}="${id}"]`)){
   if(attr==='visibility'){show(el,patch.visible!==false&&patch.value!==false);continue}
   if(attr==='placeholder'){el.setAttribute('placeholder',patch.visible===false?'':String(patch.value??''));continue}
   show(el,patch.visible!==false);if(patch.visible===false)continue;
   if(['src','href','background'].includes(attr)){if(!allowedUrl(patch.value))continue;if(attr==='background'){if(el.hasAttribute('data-sh-legacy-film-image'))el.dataset.shLegacyFilmImage=patch.value;else el.style.backgroundImage=`url(${JSON.stringify(patch.value)})`;} else {if(attr==='src')el.removeAttribute('srcset');el.setAttribute(attr,patch.value)}}else el.setAttribute(attr.replace('_','-'),String(patch.value??''));
  }}
  if(heroImages.mobile||heroImages.desktop){const banner=document.querySelector('#hero-image');const desktop=heroImages.desktop||heroImages.mobile,mobile=heroImages.mobile||desktop;if(banner&&allowedUrl(desktop)&&allowedUrl(mobile)){if(banner.hasAttribute('data-sh-server-hero')){banner.setAttribute('data-sh-draft-hero','true');banner.style.removeProperty('background-image');banner.style.setProperty('--sh-hero-desktop','url('+JSON.stringify(desktop)+')');banner.style.setProperty('--sh-hero-mobile','url('+JSON.stringify(mobile)+')')}else{banner.style.backgroundImage='url('+JSON.stringify(window.matchMedia('(max-width:720px)').matches?mobile:desktop)+')'}}}
  for(const [id,p] of Object.entries(sectionSettings)){if(!/^[-\w]+$/.test(id))continue;const section=document.querySelector(`[data-cms-section="${id}"]`);if(section)show(section,p.visible!==false)}
  if(Object.hasOwn(filmMedia,'poster')){const film=document.querySelector('[data-film-motion]');if(film)film.setAttribute('poster',filmMedia.poster&&allowedUrl(filmMedia.poster)?filmMedia.poster:'/assets/brand/Shaneryn7047.webp');}
  document.dispatchEvent(new CustomEvent("shaneryn:home-film-preview",{detail:homeFilmMedia}));
  document.dispatchEvent(new CustomEvent("shaneryn:section-management-preview",{detail:data}));
  document.dispatchEvent(new CustomEvent("shaneryn:cms-spacing-preview",{detail:{patches}}));
 }
 let last=null;
 const receive=ev=>{if(ev.origin!==location.origin||ev.source!==window.parent||ev.data?.type!=='shaneryn-cms-preview')return;last=ev.data;apply(last)};
 window.addEventListener('message',receive);
 const ready=()=>{if(last)apply(last);window.parent.postMessage({type:'shaneryn-cms-ready'},location.origin)};
 document.addEventListener('shaneryn:legacy-ready',ready);ready();
 document.addEventListener('submit',e=>{e.preventDefault();e.stopImmediatePropagation()},true);
 document.addEventListener('click',e=>{
  const target=e.target.closest('[data-cms-src],[data-cms-background],[data-cms-text-refs],[data-cms-href],[data-cms-placeholder]');
  if(target){e.preventDefault();e.stopImmediatePropagation();const id=target.getAttribute('data-cms-placeholder')||target.getAttribute('data-cms-src')||target.getAttribute('data-cms-background')||target.getAttribute('data-cms-text-refs')?.split(' ')[0]||target.getAttribute('data-cms-href');if(id)window.parent.postMessage({type:'shaneryn-cms-select',id},location.origin);return}
  if(e.target.closest('a,#ld-enquire-measures,#v119-bespoke-submit,button[type="submit"]')){e.preventDefault();e.stopImmediatePropagation()}
 },true);
})();
