/* Final 25 Nov 2026 client feedback: explicit, server-backed customer requests. */
(()=>{
 'use strict';
 const qs=(s,root=document)=>root.querySelector(s);
 const all=(s,root=document)=>[...root.querySelectorAll(s)];
 const param=new URLSearchParams(location.search);
 all('img[data-service-fallback]').forEach(img=>{
  const fallback=()=>{if(img.dataset.serviceFallbackUsed)return;img.dataset.serviceFallbackUsed='1';img.src=img.dataset.serviceFallback;};
  img.addEventListener('error',fallback,{once:true});
  if(img.complete&&!img.naturalWidth)fallback();
 });

 const contact=qs('#ep-contact-form');
 if(contact){
  const chosen=param.get('lookReference')||param.get('look');
  const field=contact.elements.namedItem('lookReference');
  if(field&&chosen&&!field.value)field.value=chosen.slice(0,160);
  const interest=param.get('interest');const selector=qs('#contact-interest',contact);
  if(selector&&interest&&[...selector.options].some(option=>option.value===interest))selector.value=interest;
  const message=contact.elements.namedItem('message');
  if(message&&chosen&&!message.value)message.value='I would like to enquire about '+chosen.slice(0,110)+'.';
 }
 const appointment=qs('#v67-appointment-form');
 if(appointment&&!appointment.dataset.shAppointmentController){
  appointment.dataset.shAppointmentController='true';
  const service=qs('#v67-book-service',appointment),mode=qs('#v67-book-mode',appointment);
  const allowed=['Bespoke','Color Analysis','Personal Styling','Occasion Styling'];
  const setService=value=>{
   if(!service||(value!==''&&!service.hasAttribute('data-sh-contact-service-aliases')&&!allowed.includes(value))||![...service.options].some(option=>option.value===value))return;
   service.value=value;
   all('[data-v119-service]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.v119Service===value)));
   const studioOnly=/colou?r analysis/i.test(value);
   if(mode){
    all('option',mode).forEach(option=>{
     const isRemote=/online|video|phone/i.test(option.value||option.textContent);
     option.disabled=studioOnly&&isRemote;
    });
    if(studioOnly){const studio=all('option',mode).find(o=>/studio/i.test(o.value||o.textContent));if(studio)mode.value=studio.value||studio.textContent.trim();}
   }
   if(note){
    note.hidden=!studioOnly;
    const describedBy=new Set((mode.getAttribute('aria-describedby')||'').split(/\s+/).filter(Boolean));
    if(studioOnly)describedBy.add(note.id);else describedBy.delete(note.id);
    if(describedBy.size)mode.setAttribute('aria-describedby',[...describedBy].join(' '));else mode.removeAttribute('aria-describedby');
   }
  };
  // Keep the conditional service restriction out of the two-column field grid.
  // Reuse a previously inserted note (e.g. after navigation or CMS refresh).
  const existingNotes=all('#v119-service-mode-note',appointment);
  let note=existingNotes.shift()||null;existingNotes.forEach(el=>el.remove());
  if(!appointment.hasAttribute('data-sh-bespoke-appointment')&&mode){
   if(!note){note=document.createElement('p');note.id='v119-service-mode-note';note.className='v119-small-note';}
   note.textContent='Color Analysis is available by in-studio appointment only.';note.hidden=true;
   (mode.closest('.v67-book-grid')||mode.closest('label'))?.after(note);
  }else if(note){note.remove();note=null;}
  all('[data-v119-service]').forEach(button=>button.addEventListener('click',event=>{
   // These gallery cards remain usable without JS via their native hash links.
   // Respect any custom destination explicitly set by the CMS.
   if(button.matches('a[href="#book-appointment"]'))event.preventDefault();
   if(button.matches('a')&&button.getAttribute('href')!=='#book-appointment')return;
   setService(button.dataset.v119Service);
   const target=qs('#book-appointment');target?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  }));
  service?.addEventListener('change',()=>setService(service.value));
  if(service)setService(service.value);
  const aliases={'color-analysis':'Color Analysis','personal-styling':'Personal Styling','occasion-styling':'Occasion Styling','Personal Style Consultation':'Personal Styling'};
  const preselected=param.get('service');if(preselected){let contactAliases={};try{contactAliases=JSON.parse(service?.dataset.shContactServiceAliases||'{}')}catch{}const key=preselected.toLowerCase();setService(Object.hasOwn(contactAliases,key)?contactAliases[key]:Object.hasOwn(aliases,preselected)?aliases[preselected]:preselected);}
  if(param.get('mode')==='studio'&&mode){const studio=all('option',mode).find(x=>/studio/i.test(x.textContent));if(studio)mode.value=studio.value||studio.textContent.trim();}
  if(param.get('mode')==='online'&&mode&&!/colou?r analysis/i.test(service?.value||'')){const remote=all('option',mode).find(x=>/online|video/i.test(x.textContent));if(remote)mode.value=remote.value;}
  if(param.get('look')){const ref=appointment.elements.namedItem('lookReference');if(ref)ref.value=param.get('look');}
 }
 // Bespoke: send supplied inches and contact details securely to the existing CMS enquiry store.
 const send=qs('#v119-bespoke-submit');
 if(send){
  send.addEventListener('click',async()=>{
   if(new URLSearchParams(location.search).has('cmsPreview'))return;
   const status=qs('#v119-bespoke-status');
   const name=qs('#v119-bespoke-name')?.value.trim()||'';
   const email=qs('#v119-bespoke-email')?.value.trim()||'';
   const phone=qs('#v119-bespoke-phone')?.value.trim()||'';
   const requirement=qs('#v119-bespoke-requirements')?.value.trim()||'';
   const occasion=qs('#v119-bespoke-occasion')?.value.trim()||'';
   const reference=qs('#v119-bespoke-reference')?.value.trim()||'';
   const copy=(key,fallback)=>window.SHANERYN_COPY?.(key,fallback)||fallback;
   const measurementInputs=all('#cv3-measure-fields input[data-measure-key]');
   const invalid=measurementInputs.find(x=>!x.value.trim()||!x.checkValidity());
   if(!qs('#measure-select')?.value||!measurementInputs.length||invalid){status.textContent=copy('bespokeMeasurementErrorV12212','Please complete all required measurements in inches (in).');(invalid||qs('#measure-select'))?.focus();invalid?.reportValidity();return;}
   const measurements=Object.fromEntries(measurementInputs.map(x=>[x.dataset.measureKey,String(Number(x.value))]));
   if(name.length<2){status.textContent='Please enter your name.';qs('#v119-bespoke-name')?.focus();return}
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){status.textContent='Please enter a valid email address.';qs('#v119-bespoke-email')?.focus();return}
   if(!/^[+()0-9. -]{7,35}$/.test(phone)||phone.replace(/\D/g,'').length<7||phone.replace(/\D/g,'').length>15){status.textContent='Please enter a valid phone number.';qs('#v119-bespoke-phone')?.focus();return}
   const other=qs('#v119-bespoke-other')?.value.trim()||'';
   if(qs('#v119-bespoke-other')?.required&&!other){status.textContent='Please describe your garment under Other.';qs('#v119-bespoke-other')?.focus();return}
   if(send.disabled)return;send.disabled=true;status.textContent='Sending your bespoke request securely…';
   const mode=all('[data-measure-mode]').find(b=>b.getAttribute('aria-pressed')==='true')?.dataset.measureMode||'garment';
   const selected=qs('#measure-select');const chosen=mode==='look'?selected?.selectedOptions?.[0]?.textContent||'':selected?.value||'';
   const bespokeLookId=mode==='look'?selected?.value||'':'';
   const message=['Bespoke request',`Garment / Look: ${chosen}`,...(other?['Other garment: '+other]:[]),...(occasion?['Occasion / silhouette: '+occasion]:[]),...(requirement?['Requirements: '+requirement]:[]),'Units: inches',...Object.entries(measurements).map(([k,v])=>k+': '+v+' in')].join('\n').slice(0,1600);
   try{
    const payload={kind:'enquiry',source:location.pathname,fields:{formType:'bespoke-measurements',name,email,phone,look:chosen,garmentType:mode,bespokeLookId,otherGarment:other,lookReference:reference,requirements:requirement,occasionWear:occasion,measurements,message}};
    const photo=qs('.v119-bespoke-customer input[name="referenceImage"]')?.files?.[0];
    let options={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)};
    if(photo?.size){const multipart=new FormData();multipart.append('payload',JSON.stringify(payload));multipart.append('referenceImage',photo,photo.name);options={method:'POST',body:multipart};}
    const res=await fetch('/api/requests',options);
    const result=await res.json();if(!res.ok||!result.ok)throw Error(result.error||'Unable to submit');
    status.textContent='Request received. Your reference is '+result.reference+'. SHANERYN will contact you.';
    document.dispatchEvent(new CustomEvent('shaneryn:request-sent',{detail:{kind:'enquiry'}}));
   }catch(error){status.textContent='Unable to send: '+error.message+'. Please try again.'}finally{send.disabled=false}
  });
 }
})();
