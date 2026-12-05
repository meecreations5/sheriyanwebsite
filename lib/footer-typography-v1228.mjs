import {policyDestination} from './policy-consistency-v1229.mjs';
import {feedbackContactLinks} from './client-feedback-v1224.mjs';
import {contactPhone} from './contact-details.mjs';
const field=(group,label,value,kind)=>({group,label,default:value,...(kind?{kind}:{})});
export const FOOTER_TYPOGRAPHY_FIELDS={
 footerDetailsV1228:field('Footer','Details heading','DETAILS'),
 footerInformationV1228:field('Footer','Information heading','INFORMATION'),
 footerHelpV1228:field('Footer','Need help heading','NEED HELP?'),
 footerStudioNameV1228:field('Footer','Studio name','SHANERYN'),
 footerStoreLinkV1228:field('Footer','Studio location link label','Studio Location'),
 footerShippingV1228:field('Footer','Delivery and shipping link label','Delivery & Shipping'),
 footerExchangeV1228:field('Footer','Return and exchange link label','Return & Exchange'),
 footerExchangeLinkV1228:field('Footer','Return and exchange destination','/return-exchange','url'),
 footerExchangeTitleV1228:field('terms legal page','Return and exchange heading','Return & Exchange'),
 footerExchangeBodyV1228:field('exchange legal page','Return and exchange wording','Please contact the studio to confirm the return and exchange conditions applicable to your request before purchase.'),
 primaryTextV1228:field('Global typography','Primary text colour (hex)','#F2EEE6','color'),
 secondaryTextV1228:field('Global typography','Secondary text colour (hex)','#A8A398','color'),
};
const value=(v,k,d)=>typeof v?.[k]==='string'?v[k]:FOOTER_TYPOGRAPHY_FIELDS[k]?.default??d??'';
const rgb=hex=>hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
const luminance=hex=>rgb(hex).reduce((sum,x,i)=>sum+x*[.2126,.7152,.0722][i],0);
export function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
export function validFooterTypographyValue(key,v){return !['primaryTextV1228','secondaryTextV1228'].includes(key)||(/^#[0-9a-f]{6}$/i.test(v)&&contrast(v,'#382833')>=4.5&&luminance(v)>luminance('#382833'));}
export function typographyTokens(v={}){const get=k=>validFooterTypographyValue(k,value(v,k))?value(v,k):FOOTER_TYPOGRAPHY_FIELDS[k].default;return {'--sh-text-primary':get('primaryTextV1228'),'--sh-text-secondary':get('secondaryTextV1228')};}
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeLink=v=>typeof v==='string'&&(/^\/(?!\/)[^\s<>\\]*$/.test(v)||/^https:\/\/[^\s<>\\]+$/i.test(v));
const icons={location:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',phone:'<path d="m5 3 4 3-2 4c1 3 4 6 7 7l4-2 3 4c-2 5-9 1-13-3S0 5 5 3z"/>',whatsapp:'<path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4L3.5 20.5l1.4-4.1a8.5 8.5 0 1 1 15.6-4.6z"/><path d="m8 8 1 3 3 3 3 1"/>',instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',facebook:'<path d="M14 21v-8h3l.5-4H14V7c0-1 1-2 2-2h2V2h-3c-4 0-5 2-5 5v2H7v4h3v8z"/>',youtube:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',linkedin:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10v1m5 9v-7m0 3c0-4 5-4 5 0v4"/>'};
const svg=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons[k]||''}</svg>`;
const anchor=(label,href,key='',external=false)=>label&&href?`<a href="${esc(href)}"${external?' target="_blank" rel="noopener noreferrer"':''}>${key?svg(key):''}<span>${esc(label)}</span></a>`:'';
const section=(key,title,body)=>`<details class="sh1228-footer-col" data-sh-footer-section="${key}" open><summary>${esc(String(title||'').trim()||({details:'DETAILS',policies:'POLICIES',information:'INFORMATION',help:'NEED HELP?'})[key]||'Information')}</summary><div class="sh1228-footer-links">${body}</div></details>`;
const info=[['footerStory','Our Story','/story'],['footerCollection','Collections','/collections'],['footerBespoke','Bespoke','/bespoke'],['footerStyling','Styling Services','/styling-services'],['footerTestimonials','Testimonials','/testimonials']];
export function footerSocial(settings={}){
 const links=feedbackContactLinks(settings).filter(x=>x.key!=='email');
 for(const [key,hosts,label] of [['facebook',['facebook.com','fb.com'],'Facebook'],['youtube',['youtube.com','youtu.be'],'YouTube'],['linkedin',['linkedin.com'],'LinkedIn']])try{const u=new URL(settings.social?.[key]);if(u.protocol==='https:'&&!u.username&&!u.password&&u.pathname!=='/'&&hosts.some(h=>u.hostname===h||u.hostname.endsWith('.'+h)))links.push({key,label,href:u.href});}catch{}
 return `<nav class="v66-social sh1228-social" aria-label="SHANERYN social media">${links.map(x=>`<a class="v66-social-icon" aria-label="${esc(x.label)}" href="${esc(x.href)}" target="_blank" rel="noopener noreferrer">${svg(x.key)}</a>`).join('')}</nav>`;
}
export function footerColumns(settings={},existing={}){
 const v=settings.contentControl?.values||{},c=settings.contact||{};
 const link=(key,label,href)=>Object.hasOwn(existing,key)?existing[key]:anchor(value(v,key,label),safeLink(v[key+'Link'])?v[key+'Link']:href);
 const address=c.address?`<p>${esc(c.address)}</p>`:'';
 const location=safeLink(c.mapsUrl)?c.mapsUrl:'/contact';
 const phone=contactPhone(c.phone);
 const contacts=feedbackContactLinks(settings);
 const shipping=policyDestination(safeLink(v.footerDeliveryLinkV1224)?v.footerDeliveryLinkV1224:'','/terms#delivery-exchange','/delivery-shipping');
 const exchange=value(v,'footerExchangeLinkV1228');
 const details=`<p class="sh1228-studio-name">${esc(value(v,'footerStudioNameV1228'))}</p>${address}`;
 const policies=[anchor(value(v,'footerPrivacy','Privacy Policy'),'/privacy'),anchor(value(v,'footerTerms','Terms & Conditions'),'/terms'),anchor((v.footerShippingV1228??v.footerDeliveryV1224??value(v,'footerShippingV1228')),shipping),anchor(value(v,'footerExchangeV1228'),policyDestination(safeLink(exchange)?exchange:'','/terms#return-exchange','/return-exchange')),anchor(value(v,'footerCookies','Cookie Policy'),'/cookies'),`<p>${esc(value(v,'footerNoCodV1224','No COD'))}</p>`].join('');
 const information=info.map(x=>link(...x)).join('')+(existing.footerSaved??anchor(value(v,'footerSaved','Saved Looks'),'/?openSaved=1'));
 const assistance=anchor(value(v,'footerStoreLinkV1228'),location,'location')+contacts.filter(x=>x.key==='email').map(x=>anchor(x.text,x.href,x.key)).join('')+(phone?anchor(phone.text,phone.href,'phone'):'')+contacts.filter(x=>x.key!=='email').map(x=>anchor(x.label,x.href,x.key,true)).join('')+link('footerAppointment','Book Your Appointment','/appointment');
 return `<nav class="footer-grid sh1228-footer-grid" aria-label="Footer navigation">${section('details',value(v,'footerDetailsV1228'),details)}${section('policies',value(v,'footerPolicyV1224','POLICIES'),policies)}${section('information',value(v,'footerInformationV1228'),information)}${section('help',value(v,'footerHelpV1228'),assistance)}</nav>`;
}
export function applyFooterRefinement($,settings){
 const footer=$('.site-footer').first(),grid=footer.find('.footer-grid').first();if(!grid.length)return;
 const existing={};for(const [key] of [...info,['footerAppointment']]){const node=grid.find(`[data-sh-shared-key="${key}"]`).first();if(node.length)existing[key]=node.attr('hidden')!==undefined?'':$.html(node);}
 const saved=grid.find('button[data-open-saved]').first();if(saved.length)existing.footerSaved=saved.attr('hidden')!==undefined?'':$.html(saved);
 grid.replaceWith(footerColumns(settings,existing));footer.addClass('sh1228-footer');
 const masthead=footer.find('.footer-masthead').first();masthead.find('.v66-social').remove();masthead.prepend(footerSocial(settings));
 const bottom=footer.find('.footer-bottom').first();if(!bottom.find('[data-sh-cookie-preferences]').length)bottom.append($('<button type="button" data-sh-cookie-preferences>').text(value(settings.contentControl?.values,'footerPreferences','Cookie preferences')));
}
export function legalFooterMarkup(settings={}){
 const v=settings.contentControl?.values||{};
 return `<footer class="site-footer sh1228-footer sh1228-legal-footer"><div class="wrap">${footerColumns(settings)}<div class="footer-masthead">${footerSocial(settings)}<a class="footer-logo" href="/" aria-label="SHANERYN homepage"><img src="/assets/brand/shaneryn-wordmark-magenta.png" alt="SHANERYN" width="490" height="129" loading="lazy"/></a></div><div class="footer-bottom"><span>${esc(value(v,'footerCopyright','© 2026 SHANERYN'))}</span><span>${esc(value(v,'footerStatement','Personal enquiries only · No online checkout'))}</span><button type="button" data-sh-cookie-preferences>${esc(value(v,'footerPreferences','Cookie preferences'))}</button></div></div></footer>`;
}
