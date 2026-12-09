// V1.22.4: narrowly scoped editorial overrides, applied after legacy rendering.
// New keys avoid rewriting any saved page patches or older customised copy.
const field=(group,label,value,kind)=>({group,label,default:value,...(kind?{kind}:{})});
export const FEEDBACK_FIELDS={
 savedAdded:field('Saved Looks','Saved confirmation','Added to Saved Looks'),
 savedRemoved:field('Saved Looks','Removed confirmation','Removed from Saved Looks'),
 savedAction:field('Saved Looks','Saved action','SAVED TO SAVED LOOKS'),
 saveAction:field('Saved Looks','Save action','SAVE TO SAVED LOOKS'),
 savedEnquireV1224:field('Saved Looks','Saved Looks enquiry button','ENQUIRE ABOUT SAVED LOOKS'),
 lookKickerV1224:field('Look Details','Label above product name (blank hides)',''),
 lookMeasurementsV1224:field('Look Details','Measurement heading (blank hides)',''),
 lookSignatureV1224:field('Look Details','Editorial statement','HANDCRAFTED'),
 lookRelatedKickerV1224:field('Look Details','Related looks supporting heading (blank hides)',''),
 lookRelatedTitleV1224:field('Look Details','Related looks heading (blank hides)',''),
 lookRelatedLinkV1224:field('Look Details','Related looks link label (blank hides)',''),
 founderDesktopSize:field('Our Story','Founder description desktop size (px)','16'),
 founderMobileSize:field('Our Story','Founder description mobile size (px)','14'),
 bespokeWaysKickerV1224:field('Bespoke','Experience supporting heading','IN-STUDIO BESPOKE / ONLINE BESPOKE'),
 bespokeWaysTitleV1224:field('Bespoke','Experience main heading','Choose Your Experience'),
 bespokeStudioKickerV1224:field('Bespoke','Studio card label (blank hides)',''),
 bespokeOnlineKickerV1224:field('Bespoke','Online card label (blank hides)',''),
 bespokeStepDescriptions:field('Bespoke','Show process descriptions (yes/no)','no'),
 measurementHeadingV1224:field('Shared forms','Measurement unit heading','Body measurements in inches (in)'),
 measurementGroupV1224:field('Shared forms','Measurement group label (blank hides visually)',''),
 garmentInstructionV1224:field('Shared forms','Garment selection instruction','Select a garment, then enter its measurements.'),
 appointmentDisclaimerV1224:field('Shared forms','Appointment confirmation and privacy note','Confirmed on studio acceptance. Details shared with SHANERYN only.'),
 appointmentPrivacyV1224:field('Shared forms','Appointment privacy link','Privacy'),
 reasonHintV1224:field('Shared forms','Reason selection instruction','Select a reason. Your selection stays saved.'),
 describeLookV1224:field('Shared forms','Describe your look label','DESCRIBE YOUR LOOK'),
 describePlaceholderV1224:field('Shared forms','Describe your look placeholder','Add your description'),
 occasionRequirementsV1224:field('Shared forms','Occasion requirements wording','Occasion, style or requirements'),
 stylingKickerV1224:field('Styling Services','Intro supporting heading (blank hides)',''),
 menuOrderV1224:field('Shared navigation','Expanded menu order (comma-separated IDs; omit to hide)','home,collection,bespoke,styling,saved,accessories,testimonials,contact,appointment'),
 menuAppointmentV1224:field('Shared navigation','Appointment menu label','Book Your Appointment'),
 footerExploreV1224:field('Footer','First navigation heading (blank hides)',''),
 footerWorldV1224:field('Footer','Second navigation heading (blank hides)',''),
 footerConnectV1224:field('Footer','Third navigation heading (blank hides)',''),
 footerStylesV1224:field('Footer','Shop by Style link (blank hides)',''),
 footerAccessoriesV1224:field('Footer','Accessories link (blank hides)',''),
 footerRequestV1224:field('Footer','Request Details link (blank hides)',''),
 footerLocationV1224:field('Footer','Location heading','Store location'),
 footerPolicyV1224:field('Footer','Policies heading','Policies'),
 footerNoCodV1224:field('Footer','Payment note','No COD'),
 footerDeliveryV1224:field('Footer','Delivery and exchange link label','Delivery and exchange'),
 footerDeliveryLinkV1224:field('Footer','Delivery and exchange destination','/delivery-shipping','url'),
 deliveryPolicyTitleV1224:field('terms legal page','Delivery and exchange heading','Delivery and exchange'),
 deliveryPolicyBodyV1224:field('shipping legal page','Delivery and exchange wording','Please contact the studio for the delivery and exchange conditions that apply to your request before confirming a purchase.'),
 footerPhoneV1224:field('Footer','Telephone label','Phone'),
 contactEmailV1224:field('Shared contact','Email label','Email'),
 contactWhatsAppV1224:field('Shared contact','WhatsApp label','WhatsApp'),
 contactInstagramV1224:field('Shared contact','Instagram label','Instagram'),
 contactAssistanceV1224:field('Shared contact','Assistance heading','Contact the studio'),
};
export const feedbackValue=(v,k)=>typeof v?.[k]==='string'?v[k]:FEEDBACK_FIELDS[k]?.default??'';
export function validFeedbackValue(key,value){if(['founderDesktopSize','founderMobileSize'].includes(key))return /^\d+$/.test(value)&&Number(value)>=12&&Number(value)<=24;if(key==='bespokeStepDescriptions')return ['yes','no'].includes(value);if(key==='menuOrderV1224'){const keys=value.split(',').map(x=>x.trim());return keys.length>0&&new Set(keys).size===keys.length&&keys.every(x=>['home','collection','bespoke','styling','saved','accessories','testimonials','contact','appointment','story','film'].includes(x));}return true;}
export function founderDescriptionStyle(values={}){const size=k=>{const v=feedbackValue(values,k);return validFeedbackValue(k,v)?v:FEEDBACK_FIELDS[k].default;};return `--sh-founder-desktop:${size('founderDesktopSize')}px;--sh-founder-mobile:${size('founderMobileSize')}px;`;}
export function feedbackContactLinks(settings={}){const c=settings.contact||{},s=settings.social||{},v=settings.contentControl?.values;const out=[];const mail=String(c.email||'').trim();if(/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(mail))out.push({key:'email',label:feedbackValue(v,'contactEmailV1224'),href:'mailto:'+mail,text:mail});const raw=String(c.whatsapp||s.whatsapp||'').trim();const digits=raw.match(/^https:\/\/(?:wa\.me\/|api\.whatsapp\.com\/send\?phone=)(\d{10,15})(?:[?&#].*)?$/i)?.[1]||(/^[+\d\s().-]+$/.test(raw)?raw.replace(/\D/g,''):'');if(/^\d{10,15}$/.test(digits))out.push({key:'whatsapp',label:feedbackValue(v,'contactWhatsAppV1224'),href:'https://wa.me/'+digits});try{const u=new URL(s.instagram);if(u.protocol==='https:'&&['instagram.com','www.instagram.com'].includes(u.hostname)&&u.pathname!=='/'&&!u.username&&!u.password)out.push({key:'instagram',label:feedbackValue(v,'contactInstagramV1224'),href:u.href});}catch{}return out;}
export function applyClientFeedback($,page,settings={}){
 const v=settings.contentControl?.values||{},val=k=>feedbackValue(v,k),slug=page.slug;
 // Optional content can be restored via Content Control without reviving old patches.
 const copy=(selector,key)=>$(selector).each((_,node)=>{const el=$(node),text=val(key);el.text(text).attr('data-sh-feedback-key',key);if(!text.trim())el.attr('hidden','hidden').attr('style',(el.attr('style')||'')+';display:none!important');});
 const label=(selector,key,placeholder)=>$(selector).each((_,node)=>{const el=$(node),l=el.closest('label');if(l.length){l.contents().filter((_,n)=>n.type==='text'||(n.type==='comment'&&/^\/?cms:/.test(n.data||''))).remove();l.prepend($('<span>').text(val(key)+(el.attr('required')!==undefined?' *':''))).attr('data-sh-feedback-key',key);}else if(el.attr('id')){$('label').filter((_,n)=>$(n).attr('for')===el.attr('id')).text(val(key));}if(placeholder)el.attr('placeholder',val(placeholder));});
 if(slug==='look'){
  copy('.ld-sticky-kicker','lookKickerV1224');copy('.ld-made .ld-field-top strong','lookMeasurementsV1224');if(!val('lookMeasurementsV1224'))$('.ld-made .ld-field-top').attr('hidden','hidden').attr('style','display:none!important');
  $('.v119-final-quote .v119-quote-inner>span').remove();copy('.v119-final-quote .sh-editorial-statement','lookSignatureV1224');
  copy('.ep-related .ep-section-row .ep-kicker','lookRelatedKickerV1224');copy('.ep-related .ep-section-row h2','lookRelatedTitleV1224');copy('.ep-related .ep-section-row>a','lookRelatedLinkV1224');if(!['lookRelatedKickerV1224','lookRelatedTitleV1224','lookRelatedLinkV1224'].some(k=>val(k).trim()))$('.ep-related .ep-section-row').attr('style','display:none!important');
  $('.ep-related').addClass('sh1224-related');
 }
 // Both founder letters use the existing Our Story size controls. Preserve other inline declarations.
 if(['story','index'].includes(slug)){
  const selector=slug==='story'?'.v63-story-founder .shaneryn-my-story':'.founder-v55 .founder-letter';
  const sizes=founderDescriptionStyle(v);
  $(selector).each((_,node)=>{const el=$(node);el.attr('style',`${el.attr('style')||''};${sizes}`);});
 }
 if(slug==='bespoke'){
  copy('#ways-to-work > .v119-wrap > .v119-eyebrow','bespokeWaysKickerV1224');copy('#ways-to-work > .v119-wrap > h2','bespokeWaysTitleV1224');copy('.v119-journey-card:first-child > .v119-eyebrow','bespokeStudioKickerV1224');copy('.v119-journey-card:nth-child(2) > .v119-eyebrow','bespokeOnlineKickerV1224');
  if(val('bespokeStepDescriptions')!=='yes')$('.v119-journey-card li > span').attr('style','display:none!important');
  copy('#v49-measure-mode-help,.cv3-measurement .cv3-measure-wrap > p:first-of-type','garmentInstructionV1224');
  label('#v119-bespoke-occasion','describeLookV1224','describePlaceholderV1224');label('#v119-bespoke-reference','describeLookV1224','describePlaceholderV1224');
  // Keep one free-text description, and retain the reference upload beside it.
  $('#v119-bespoke-reference').closest('label').attr('hidden','hidden').attr('style','display:none!important');
  // Keep the principal description and reference upload; avoid a second duplicate question.
  $('#v119-bespoke-requirements').closest('label').remove();
 }
 copy('.v119-inches-rule strong','measurementHeadingV1224');
 if(slug==='styling-services')copy('.v119-page-intro > .v119-eyebrow','stylingKickerV1224');
 label('#v67-appointment-form [name=notes]','occasionRequirementsV1224','occasionRequirementsV1224');
 label('#v67-appointment-form [name=lookReference],#ep-contact-form [name=lookReference],#ep-contact-form [name=look]','describeLookV1224','describePlaceholderV1224');
 // Contact message is required by backend, so keep it and simplify its placeholder.
 label('#ep-contact-form [name=message]','describeLookV1224','describePlaceholderV1224');
 $('#ep-contact-form [name=look],#ep-contact-form [name=lookReference]').each((_,n)=>{const field=$(n);field.removeAttr('required');field.closest('label').attr('hidden','hidden').attr('style','display:none!important');});
 $('#v67-appointment-form [name=requirements]').closest('label').remove();
 label('#inquiry-form [name=message]','describeLookV1224','describePlaceholderV1224');
 copy('.v51-intent-hint','reasonHintV1224');
 $('#v67-appointment-form .ep-smallnote').first().attr('data-sh-appointment-privacy','true').empty().append($('<span>').text(val('appointmentDisclaimerV1224')+' '),$('<a href="/privacy">').text(val('appointmentPrivacyV1224')));
 // Move menu nodes rather than rebuilding them, preserving buttons and CMS destinations.
 const nav=$('#mobile-menu'),order=val('menuOrderV1224');if(nav.length&&validFeedbackValue('menuOrderV1224',order)){
  const nodes=new Map();nav.children('[data-sh-menu-key]').each((_,n)=>nodes.set($(n).attr('data-sh-menu-key'),$(n)));nav.children('[data-sh-menu-key]').remove();
  order.split(',').map(x=>x.trim()).forEach((key,i)=>{const n=nodes.get(key);if(!n)return;if(key==='appointment'){const small=n.find('small').remove();n.text(val('menuAppointmentV1224')).append(small);}n.find('small').text(String(i+1).padStart(2,'0'));nav.append(n);});
 }
 const footer=$('.site-footer .footer-grid');if(footer.length){
  copy('.footer-grid .footer-col:nth-child(1) h4','footerExploreV1224');copy('.footer-grid .footer-col:nth-child(2) h4','footerWorldV1224');copy('.footer-grid .footer-col:nth-child(3) h4','footerConnectV1224');
  // Empty accordion headings must not collapse the remaining links on mobile.
  footer.find('h4[hidden]').remove();
  copy('.footer-grid [data-sh-shared-key="footerStyles"]','footerStylesV1224');copy('.footer-grid [data-sh-shared-key="footerAccessories"]','footerAccessoriesV1224');copy('.footer-grid [data-sh-shared-key="footerContact"]','footerRequestV1224');
  footer.find('a[href^="mailto:"]').remove();footer.find('.footer-direct').remove();
  const policy=$('<div class="footer-col sh1224-footer-policy">').append($('<h4>').text(val('footerPolicyV1224')),$('<a href="/privacy">').text(v.footerPrivacy??'Privacy Policy'),$('<a href="/terms">').text(v.footerTerms??'Terms & Conditions'),$('<a href="/cookies">').text(v.footerCookies??'Cookie Policy'),$('<p>').text(val('footerNoCodV1224')));
  const url=val('footerDeliveryLinkV1224');if(/^\/(?!\/)[^\s<>\\]*$|^https:\/\/[^\s<>\\]+$/.test(url))policy.append($('<a>').attr('href',url).text(val('footerDeliveryV1224')));footer.append(policy);
  const loc=$('<div class="footer-col sh1224-footer-location">').append($('<h4>').text(val('footerLocationV1224')));const c=settings.contact||{};if(c.address)loc.append($('<p>').text(c.address));const phone=String(c.phone||'').trim(),digits=phone.replace(/\D/g,'');if(/^[+\d\s().-]+$/.test(phone)&&/^\d{7,15}$/.test(digits))loc.append($('<a>').attr('href','tel:'+(phone.startsWith('+')?'+':'')+digits).text(val('footerPhoneV1224')+': '+phone));footer.append(loc);
  const links=feedbackContactLinks(settings);for(const item of links){const a=$('<a>').attr('href',item.href).attr('data-sh-contact-channel',item.key).text(item.text||item.label);if(item.key==='whatsapp'||item.key==='instagram'){a.attr('target','_blank').attr('rel','noopener noreferrer');const svg=item.key==='instagram'?'<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>':'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-12 7l-5 1 1.5-4.5A8 8 0 1 1 20 12z"/><path d="m8 8 1 3 3 3 3 1"/></svg>';a.prepend(svg);}loc.append(a);}footer.addClass('sh1224-footer-grid');
 }
 // Existing Contact panel already renders the shared social links; add assistance on enquiry-led pages.
 if(['look','appointment','bespoke','styling-services'].includes(slug)){
  const links=feedbackContactLinks(settings);if(links.length){const row=$('<aside class="sh1224-assistance">').append($('<p>').text(val('contactAssistanceV1224')));for(const item of links)row.append($('<a>').attr('href',item.href).text(item.label));const anchor=slug==='look'?$('.ld-made').first():$('#v67-appointment-form').first();if(anchor.length)anchor.after(row);}
 }
}
