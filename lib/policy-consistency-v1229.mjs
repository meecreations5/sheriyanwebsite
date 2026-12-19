import {deliveryPolicyMarkup} from './delivery-estimates.mjs';
// Policy content and presentation helpers. No database mutation or policy promises.
const field=(group,label,value)=>({group,label,default:value});
export const POLICY_FIELDS={
 stylingShowAppointmentIntroV1229:field('styling-services','Show appointment supporting description (yes/no)','no'),
 shippingTitleV1229:field('shipping legal page','Page title','Delivery & Shipping'),
 shippingEyebrowV1229:field('shipping legal page','Supporting heading','HOUSE OF SHANERYN'),
 shippingContactV1229:field('shipping legal page','Contact link label','Contact the studio'),
 exchangeTitleV1229:field('exchange legal page','Page title','Return & Exchange'),
 exchangeEyebrowV1229:field('exchange legal page','Supporting heading','HOUSE OF SHANERYN'),
 exchangeContactV1229:field('exchange legal page','Contact link label','Contact the studio'),
};
export const POLICY_SLUGS=['privacy','cookies','terms','delivery-shipping','return-exchange'];
export const validPolicyValue=(key,value)=>key!=='stylingShowAppointmentIntroV1229'||['yes','no'].includes(value);
export const showStylingIntro=values=>values?.stylingShowAppointmentIntroV1229==='yes';
export function policyDestination(value,legacy,destination){return !value||value===legacy?destination:value;}
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Existing text keys remain the single source of truth, including custom saved terms.
export function policyMarkup(slug,values,fields){
 if(!POLICY_SLUGS.includes(slug))throw Error('Unknown policy page');
 const copy=k=>esc(typeof values?.[k]==='string'?values[k]:fields[k]?.default??'');
 const p=(k,cls='')=>`<p${cls?' class="'+cls+'"':''}>${copy(k)}</p>`;
 const h=(k,id='')=>`<h2${id?' id="'+id+'"':''}>${copy(k)}</h2>`;
 const link=k=>`<a href="/contact">${copy(k)}</a>`;
 const pair=(prefix,n)=>h(prefix+n)+p(prefix+(n+1));
 let title,eyebrow,body;
 if(slug==='privacy'){
  title=copy('privacyTitle');eyebrow=copy('privacyEyebrow');
  body=p('privacyText1','sh-legal-intro')+[2,4,6,8,10].map(n=>pair('privacyText',n)).join('')+h('privacyText12')+`<p>${copy('privacyText13')}${link('privacyText14')}${copy('privacyText15')}</p>`+pair('privacyText',16)+p('privacyText18','sh-legal-updated');
 }else if(slug==='cookies'){
  title=copy('cookiesTitle');if(!values?.cookiesTitle||values.cookiesTitle==='Cookies & storage')title='Cookie Policy';eyebrow=copy('cookiesEyebrow');
  body=p('cookiesText1','sh-legal-intro')+pair('cookiesText',2)+h('cookiesText4')+`<p>${copy('cookiesText5')}<code>${copy('cookiesText6')}</code>${copy('cookiesText7')}</p>`+pair('cookiesText',8)+pair('cookiesText',10)+`<p><button type="button" class="sh-legal-cta" data-sh-cookie-preferences>${copy('cookiesText12')}</button></p>`+p('cookiesText13','sh-legal-updated');
 }else if(slug==='terms'){
  title=copy('termsTitle');if(!values?.termsTitle||values.termsTitle==='Website Terms')title='Terms &amp; Conditions';eyebrow=copy('termsEyebrow');
  body=p('termsText1','sh-legal-intro')+[2,4,6,8].map(n=>pair('termsText',n)).join('')+h('termsText10')+`<p>${copy('termsText11')}${link('termsText12')}${copy('termsText13')}</p>`+h('deliveryPolicyTitleV1224','delivery-exchange')+p('deliveryPolicyBodyV1224')+h('footerExchangeTitleV1228','return-exchange')+p('footerExchangeBodyV1228')+p('termsText14','sh-legal-updated');
 }else{
  const shipping=slug==='delivery-shipping',prefix=shipping?'shipping':'exchange';
  title=copy(prefix+'TitleV1229');eyebrow=copy(prefix+'EyebrowV1229');
  body=(shipping?deliveryPolicyMarkup(values):'')+p(shipping?'deliveryPolicyBodyV1224':'footerExchangeBodyV1228','sh-legal-intro')+`<p>${link(prefix+'ContactV1229')}</p>`;
 }
 return `<main id="main-content" class="sh-legal-main sh1229-policy-main"><p class="sh-legal-eyebrow">${eyebrow}</p><h1>${title}</h1>${body}</main>`;
}
