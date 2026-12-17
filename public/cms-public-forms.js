/* SHANERYN CMS: attach actual Firestore-backed submissions to the approved V6.9 forms. */
(()=>{
 const selectors={'ep-contact-form':'enquiry','v67-appointment-form':'appointment'};
 function clean(value){return String(value==null?'':value).slice(0,1600)}
 // Purpose-specific privacy notice near customer request forms. This is not
 // optional analytics consent: submitted details are needed to answer requests.
 for(const form of document.querySelectorAll('#ep-contact-form,#v67-appointment-form,#cv3-measure-form')){
  if(form.querySelector('.sh-form-privacy-note,[data-sh-appointment-privacy]'))continue;
  const note=document.createElement('p');note.className='sh-form-privacy-note';
  note.innerHTML='Your details and any reference photo are sent to the SHANERYN studio to respond to your request. <a href="/privacy" target="_blank" rel="noopener">Privacy policy</a>.';
  note.firstChild.textContent=(window.SHANERYN_COPY?.("formPrivacy","Your details and any reference photo are sent to the SHANERYN studio to respond to your request.")??"Your details and any reference photo are sent to the SHANERYN studio to respond to your request.")+' ';note.querySelector('a').textContent=(window.SHANERYN_COPY?.("formPrivacyLink","Privacy policy")??"Privacy policy");form.appendChild(note);
 }
 document.addEventListener('submit',async event=>{
  const form=event.target;if(!form||!selectors[form.id])return;
  event.preventDefault();event.stopImmediatePropagation();
  if(new URLSearchParams(location.search).has('cmsPreview'))return;
  const copy=(key,fallback)=>form.getAttribute('data-sh-message-'+key.toLowerCase())??window.SHANERYN_COPY?.(key,fallback)??fallback;
  const kind=selectors[form.id];const raw=new FormData(form);const photo=raw.get('referenceImage');const fields=Object.fromEntries([...raw].filter(([,v])=>typeof v==='string').map(([k,v])=>[k,clean(v)]));
  const status=form.querySelector('#ep-contact-status,#v67-appointment-status,.modal-info,[role=status]');
  if(!form.checkValidity()){form.reportValidity();if(status)status.textContent=copy("formRequired","Please complete the required fields.");return}
  if(!/^[+()0-9. -]{7,35}$/.test(fields.phone||'')||(fields.phone||'').replace(/\D/g,'').length<7||(fields.phone||'').replace(/\D/g,'').length>15){if(status)status.textContent='Please enter a valid phone number.';form.querySelector('[name=phone]')?.focus();return;}
  const button=form.querySelector('button[type="submit"]');if(button?.dataset.cmsSending==='1')return;if(button){button.disabled=true;button.dataset.cmsSending='1'}
  if(status)status.textContent=copy("formSending","Sending your request securely…");
  try{
   const payload={kind,fields,source:location.pathname+location.search};
   let options={method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)};
   if(photo instanceof File && photo.size){const body=new FormData();body.append('payload',JSON.stringify(payload));body.append('referenceImage',photo,photo.name);options={method:'POST',body};}
   const reply=await fetch('/api/requests',options);
   const data=await reply.json();if(!reply.ok||!data.ok||!data.reference)throw new Error(data.error||'Could not submit your request');
   if(status)status.textContent=copy("formReceived","Request received. Your reference is {{reference}}.").replaceAll('{{reference}}',()=>String(data.reference))+' '+(kind==='appointment'?copy("formAppointmentReceived","The studio will confirm availability."):copy("formEnquiryReceived","Our team will be in touch."));
   document.dispatchEvent(new CustomEvent('shaneryn:request-sent',{detail:{kind}}));
   form.reset();
  }catch(err){if(status)status.textContent=copy("formError","Unable to send: {{error}}. Please try again.").replaceAll('{{error}}',()=>err.message)}
  finally{if(button){button.disabled=false;delete button.dataset.cmsSending}}
 },true);
})();
