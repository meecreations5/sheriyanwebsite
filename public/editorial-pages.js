/* SHANERYN editorial pages: shared prototype lookbook and honest request flow. */
(() => {
 'use strict';
 const looks = window.SHANERYN_LOOKS || [];
 const assetSrc=v=>/^(https?:\/\/|assets\/|\/)/i.test(String(v||''))?v:'assets/'+v;
 const $ = selector => document.querySelector(selector);
 const key = 'shaneryn_demo_saved_looks_v1';
 const cats = [...new Set((window.SHANERYN_LOOKS||[]).map(p=>p.cat).filter(c=>c&&(!Array.isArray(window.SHANERYN_VISIBLE_CATEGORIES)||window.SHANERYN_VISIBLE_CATEGORIES.includes(c))))];
 const categories = {
  'Pant Sets':{image:'product-detail/sunshine/01.webp',copy:'Considered lines and confident proportions. Discover a new perspective on the pant set.'},
  'Cropped Pant Sets':{image:'product-detail/bellona/01.webp',copy:'A fresh play on proportion, in silhouettes made to feel personal.'},
  'Skirt Sets':{image:'product-detail/starlight/01.webp',copy:'Ease, elegance and the little details that make a silhouette memorable.'},
  'Tunics':{image:'product-detail/lozen/01.webp',copy:'Expressive layers and effortless forms, imagined for your individual point of view.'},
  'Dresses':{image:'product-detail/blaze/01.webp',copy:'An edit that moves with the moment, from quiet statements to the unforgettable.'},
  'Statement Outfits':{image:'product-detail/fire-and-heart/01.webp',copy:'An occasion calls for expression. Explore silhouettes with presence and possibility.'}
 };
 Object.assign(categories,window.SHANERYN_CATEGORIES||{});
 const saved = () => {try {const ids=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(ids)?ids:[]}catch{return []}};
 const escapeText = s => String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 const responsive=src=>{const set=window.SHANERYN_RESPONSIVE_IMAGE?.(src);return set?`srcset="${escapeText(set)}" sizes="(max-width: 767px) 50vw, 33vw"`:'';};
 const priceLabel = value => {const raw=String(value ?? '').trim();if(!raw)return '';return /^(?:\d{1,3}(?:,\d{2,3})*|\d+)(?:\.\d{1,2})?$/.test(raw)?'₹'+Number(raw.replace(/,/g,'')).toLocaleString('en-IN',{maximumFractionDigits:2}):raw;};
 const card = (p,showPrice=false) => `<article class="ep-card"><a href="${p.publicPath}" aria-label="Explore ${escapeText(p.title)}"><img loading="lazy" src="${escapeText(assetSrc(p.catalogueImg||p.img))}" ${responsive(assetSrc(p.catalogueImg||p.img))} alt="Full-length SHANERYN look: ${escapeText(p.title)}"></a><div class="ep-card-caption"><div><small>${escapeText(p.cat)}</small><h3><a href="${p.publicPath}">${escapeText(p.title)}</a></h3><p>${escapeText(p.styleNumber||p.id)}</p>${showPrice&&priceLabel(p.price)?`<p class="ep-card-price">${escapeText(priceLabel(p.price))}</p>`:''}</div><a href="${p.publicPath}" aria-label="Look details">↗</a></div></article>`;
 const params = new URLSearchParams(location.search);
 if ($('body[data-page="look"]')) {
  const id = window.SHANERYN_ACTIVE_LOOK_ID || params.get('id') || looks[0]?.id;
  const p = looks.find(x=>x.id===id) || looks[0];
  if (p) {
   $('#detail-title').textContent=p.title;$('#detail-breadcrumb').textContent=p.id;
   $('#detail-category').textContent=p.cat;$('#detail-code').textContent=p.styleNumber||p.id;const tone=$('#detail-tone');if(tone)tone.textContent=p.tone||'On request';
   $('#detail-image').src=assetSrc(p.img);$('#detail-image').alt='Illustrative preview: '+p.title;
   $('#detail-crop').src=assetSrc(p.img);$('#detail-crop').alt='Editorial crop of '+p.title;
   $('#detail-enquire').href='contact.html?look='+encodeURIComponent(p.id)+'&interest='+encodeURIComponent('Look Details');
   $('#detail-details-request').href=$('#detail-enquire').href;
   $('#detail-related').innerHTML=looks.filter(x=>x.id!==p.id && x.cat===p.cat).concat(looks.filter(x=>x.id!==p.id && x.cat!==p.cat)).slice(0,3).map(card).join('');
   document.title='SHANERYN | '+p.title;
   const b=$('#detail-save');const update=()=>{const active=saved().includes(p.id);b.setAttribute('aria-pressed',String(active));b.innerHTML=active?'♥ &nbsp; Saved look':'♡ &nbsp; Save look';document.querySelectorAll('[data-saved-count]').forEach(el=>el.textContent=String(saved().length));};
   b.addEventListener('click',()=>{const a=saved();const ids=a.includes(p.id)?a.filter(id=>id!==p.id):[...a,p.id];try{localStorage.setItem(key,JSON.stringify(ids))}catch{} document.dispatchEvent(new CustomEvent('shaneryn:wishlist',{detail:{id:p.id,saved:ids.includes(p.id)}}));update();});update();
  }
 }
 if ($('body[data-page="collection-edit"]')) {
  const definitions=Array.isArray(window.SHANERYN_CATEGORY_DEFINITIONS)?window.SHANERYN_CATEGORY_DEFINITIONS:[];
  const raw=window.SHANERYN_ACTIVE_CATEGORY_ID||params.get('category')||decodeURIComponent(location.pathname.match(/^\/category\/([^/]+)/)?.[1]||'')||cats[0];
  const definition=definitions.find(c=>c.id===raw||c.name===raw);
  let category=definition?.name||raw||cats[0]||'Collection';if(!definition&&cats.length&&!cats.includes(category))category=cats[0];
  const item=categories[category]||{copy:"Discover the looks.",image:(looks.find(p=>p.cat===category)?.catalogueImg||looks[0]?.catalogueImg||""),title:category};$('#edit-title').textContent=category+'.';$('#edit-crumb').textContent=category.toUpperCase();
  $('#edit-description').textContent=item.copy;const hero=$('#edit-hero-image');if(item.image)hero.src=assetSrc(item.image);else hero.removeAttribute('src');hero.alt='Full-length SHANERYN studio catalogue photograph for '+category;
  const group=looks.filter(p=>p.cat===category||(definition&&p.categoryId===definition.id));
  $('#edit-count').textContent=`${group.length.toString().padStart(2,'0')} ${group.length===1?'look':'looks'}`;
  const request=$('#v49-category-request');if(request)request.href='contact.html?interest=Collections&look='+encodeURIComponent(category);
  $('#edit-look-grid').innerHTML=group.length?group.map(p=>card(p,true)).join(''):'<div class="cv3-empty-category"><span>THE CATEGORY EDIT</span><h3>Collection coming soon.</h3><p>Final garment photography and styles for this category will be added after approval. In the meantime, explore the full lookbook or discuss a personalised design.</p><a class="ep-text-link" href="bespoke.html">Discover bespoke ↗</a></div>';
  document.title='SHANERYN | '+category;
 }
 const form=$('#ep-contact-form');
 if(form){
  const look=params.get('look');const interest=params.get('interest');
  if(look)$('#contact-look').value=look;
  if(interest){const sel=$('#contact-interest');let aliases={};try{aliases=JSON.parse(sel.dataset.shContactServiceAliases||'{}')}catch{}const value=Object.hasOwn(aliases,interest.toLowerCase())?aliases[interest.toLowerCase()]:interest;const option=[...sel.options].find(o=>o.value.toLowerCase()===value.toLowerCase());if(option)sel.value=option.value;}
  const garmentField=$('#contact-garment');
  const selectedType=params.get('garmentType')||(['Occasion Wear','Bridal Wear (Women)','Bridal Wear (Men)','Formal Corporate Wear'].includes(look)?look:'');
  if(garmentField && selectedType && [...garmentField.options].some(o=>o.value===selectedType))garmentField.value=selectedType;
  const status=$('#ep-contact-status');
  const contact=window.SHANERYN_CONTACT||{};
  // Contact submit copy is resolved by the server, including page-owned CMS overrides.
  function build(){const d=new FormData(form);return `SHANERYN / REQUEST DETAILS\nName: ${d.get('name')||''}\nEmail: ${d.get('email')||''}\nPhone: ${d.get('phone')||'Not provided'}\nInterest: ${d.get('interest')||''}\nGarment type: ${d.get('garmentType')||'Not specified'}\nLook reference: ${d.get('look')||'Not specified'}\n\nMessage:\n${d.get('message')||''}`;}
  function valid(){const needed=[...form.querySelectorAll('[required]')];needed.forEach(el=>el.setAttribute('aria-invalid',String(!el.value.trim() || (el.type==='email' && !el.checkValidity()))));const bad=needed.find(el=>el.getAttribute('aria-invalid')==='true');if(bad){bad.focus();status.textContent='Please complete your name, valid email and message.';return false}return true}
  async function copy(){const text=build();try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text)}else{let ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();if(!document.execCommand('copy'))throw new Error('No clipboard access');ta.remove()}status.textContent='Request copied. Share it with SHANERYN using the confirmed business contact channel.';}catch{status.textContent='Clipboard unavailable in this browser. Please copy your details manually.';}}
  $('#ep-contact-copy').addEventListener('click',()=>{if(valid())copy()});
  form.addEventListener('submit',event=>{event.preventDefault();if(!valid())return;
   if(contact.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)){const href='mailto:'+encodeURIComponent(contact.email)+'?subject='+encodeURIComponent('SHANERYN Enquiry — '+(form.elements['look'].value||form.elements['interest'].value))+'&body='+encodeURIComponent(build());status.textContent='Opening your email application. Review and send the draft to complete your enquiry.';location.href=href;}
   else copy();
  });
 }
})();
