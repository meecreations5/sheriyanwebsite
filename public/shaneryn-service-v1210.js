(()=>{
 const form=document.querySelector('#v67-appointment-form[data-sh-service-catalogue]');if(!form||form.dataset.shServiceReady==='1')return;
 const select=form.elements.namedItem('service'),mode=form.elements.namedItem('mode');if(!select)return;
 let catalog;try{catalog=JSON.parse(form.dataset.shServiceCatalogue)}catch{return;}
 form.dataset.shServiceReady='1';
 const controller=new AbortController(),events={signal:controller.signal};
 const root=form.closest('.shaneryn-public-site');
 const preview=new URLSearchParams(location.search).has('cmsPreview');
 // Next.js observes History API writes: avoid redundant route-state updates.
 const replaceUrl=next=>{if(!preview&&next.href!==location.href)history.replaceState(history.state,'',next);};
 const url=new URL(location.href),origin=url.searchParams.get('origin')==='bespoke'?'bespoke':'styling-services';
 const services=catalog['styling-services']||[];let photoOrigin=origin;const img=document.querySelector('.v1195-appointment-image img');
 const defaultSrc=img?.getAttribute('src'),defaultAlt=img?.alt;
 const originField=document.createElement('input');originField.type='hidden';originField.name='originatingPage';originField.value=['bespoke','styling-services'].includes(url.searchParams.get('origin'))?origin:location.pathname;form.append(originField);
 const serviceId=document.createElement('input');serviceId.type='hidden';serviceId.name='serviceId';form.append(serviceId);
 for(const item of services){if(!item.visible){const option=[...select.options].find(o=>o.value===item.name);option?.remove();}}
 const byValue=v=>services.find(s=>s.visible&&(s.slug===v||s.name===v));
 const initial=byValue(url.searchParams.get('service'));if(initial)select.value=initial.name;
 else if(url.searchParams.has('service')&&url.searchParams.get('service')!=='Bespoke')select.value='';
 function sync(){
  const item=byValue(select.value);document.querySelector('.v119-page-intro')?.classList.toggle('sh1210-selected-service',!!item);serviceId.value=item?.slug||(select.value==='Bespoke'?'bespoke':'');
  if(img){const media=photoOrigin==='bespoke'&&item?catalog.bespoke?.find(s=>s.slug===item.slug&&s.visible)||item:item;const src=media?.photoVisible?media.source:defaultSrc;img.onerror=null;
   if(src){img.hidden=false;img.src=src;img.alt=media?.photoVisible?media.alt:defaultAlt||'';
    img.onerror=()=>{img.onerror=null;const fallback=media?.photoVisible?media.fallback:defaultSrc;if(fallback&&img.getAttribute('src')!==fallback)img.src=fallback;};}}
  const next=new URL(location.href);if(serviceId.value)next.searchParams.set('service',serviceId.value==='bespoke'?'Bespoke':serviceId.value);else next.searchParams.delete('service');
  if(mode&&select.value==='Bespoke'){if(/studio/i.test(mode.value))next.searchParams.set('mode','studio');else if(/video|online/i.test(mode.value))next.searchParams.set('mode','online');else next.searchParams.delete('mode');}else next.searchParams.delete('mode');
  replaceUrl(next);
  document.querySelectorAll('.sh1210-service-grid .v63-service-card').forEach(card=>card.classList.toggle('sh1210-active-service',card.dataset.serviceId===item?.slug));
 }
 select.dispatchEvent(new Event('change',{bubbles:true}));select.addEventListener('change',sync,events);mode?.addEventListener('change',sync,events);form.addEventListener('reset',()=>setTimeout(()=>{if(!controller.signal.aborted)sync()},0),events);sync();
 if(location.pathname==='/styling-services'){
  const target=document.getElementById('book-appointment');
  document.querySelectorAll('.sh1210-service-grid a[href]').forEach(a=>a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0||!target)return;
   const dest=new URL(a.href,location.href),item=byValue(dest.searchParams.get('service'));if(!item)return;
   e.preventDefault();originField.value='styling-services';photoOrigin='styling-services';replaceUrl(dest);select.value=item.name;select.dispatchEvent(new Event('change',{bubbles:true}));target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  },events));
  if(location.hash==='#book-appointment')requestAnimationFrame(()=>target?.scrollIntoView({block:'start'}));
 }
 root?.addEventListener('shaneryn:legacy-cleanup',()=>{controller.abort();delete form.dataset.shServiceReady;originField.remove();serviceId.remove();},{once:true});
})();
