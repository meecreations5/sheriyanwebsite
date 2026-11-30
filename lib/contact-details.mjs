// Contact page only: use published Global Settings, never a hardcoded number.
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function contactPhone(value){
 const text=String(value??'').trim();
 if(!/^\+?[\d\s().-]+$/.test(text))return null;
 const digits=text.replace(/\D/g,'');
 if(!/^\d{7,15}$/.test(digits))return null;
 return {text,href:'tel:'+(text.startsWith('+')?'+':'')+digits};
}
export function contactWhatsApp(value){
 const text=String(value??'').trim();
 const link=text.match(/^https:\/\/(?:wa\.me\/|api\.whatsapp\.com\/send\?phone=)(\d{10,15})(?:[?&#].*)?$/i);
 const phone=contactPhone(text),digits=link?.[1]||(phone?text.replace(/\D/g,''):'');
 if(!/^\d{10,15}$/.test(digits))return null;
 return {text:link?'+'+digits:text,href:'https://wa.me/'+digits};
}
export function contactDetailRows(contact={}){
 const phone=contactPhone(contact.phone),whatsapp=contactWhatsApp(contact.whatsapp);
 return [['phone','PHONE',phone],['whatsapp','WHATSAPP',whatsapp]].filter(([, ,detail])=>detail).map(([key,label,detail])=>`<div class="cv3-contact-detail sh1215-contact-channel" data-contact-channel="${key}"><span>${label}</span><a href="${esc(detail.href)}"${key==='whatsapp'?' target="_blank" rel="noopener noreferrer"':''}>${esc(detail.text)}</a></div>`).join('');
}
export function patchContactDetails($,settings){
 const contact=settings?.contact||{};
 const email=$('#v67-contact-email').first();if(!email.length)return;
 const panel=email.parent();panel.attr('data-sh-contact-managed','true');
 panel.find('.sh1215-contact-channel').remove();
 const address=panel.children('.cv3-contact-detail').not('.v67-social-contact').first();
 if(address.length){
  address.attr('data-contact-channel','address');
  const value=String(contact.address??'').trim();
  if(value){address.find('p').first().text(value);}else{address.attr('hidden','hidden');panel.parent().find('.cv3-map-placeholder').attr('hidden','hidden');}
 }
 const mail=String(contact.email??'').trim();
 if(/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(mail)){
  email.empty().append($('<a class="cv3-email"></a>').attr('href','mailto:'+mail).text(mail));
 }else email.attr('hidden','hidden');
 email.after(contactDetailRows(contact));
}
