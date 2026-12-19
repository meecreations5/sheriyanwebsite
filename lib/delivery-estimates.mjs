// Central delivery estimates for public policy copy and product/collection CMS.
export const DELIVERY_PROFILES=Object.freeze({
 collection:{label:'The Collection',key:'deliveryCollectionDaysV123811',days:'10–12'},
 embroidered:{label:'The Embroidered Collection',key:'deliveryEmbroideredDaysV123811',days:'15–20'},
 bespoke:{label:'Bespoke',key:'deliveryBespokeDaysV123811',days:'20–25'},
 bridal:{label:'Bridal',key:'deliveryBridalDaysV123811',days:'40–45'},
});
export const DELIVERY_FIELDS=Object.fromEntries(Object.values(DELIVERY_PROFILES).map(p=>[p.key,{group:'shipping legal page',label:p.label+' delivery (days, e.g. '+p.days+')',default:p.days}]));
export const DELIVERY_PROFILE_OPTIONS=[{value:'',label:'Automatic / inherited'},...Object.entries(DELIVERY_PROFILES).map(([value,p])=>({value,label:p.label}))];
export function cleanDeliveryProfile(value){
 return typeof value==='string'&&Object.hasOwn(DELIVERY_PROFILES,value)?value:'';
}
export function parseDeliveryDays(value){
 const match=String(value??'').trim().match(/^(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?$/);
 if(!match)return null;
 const min=Number(match[1]),max=match[2]?Number(match[2]):min;
 if(min<1||max<min||max>365)return null;
 return {min,max,text:min===max?String(min):min+'–'+max};
}
export const validDeliveryValue=(key,value)=>!Object.hasOwn(DELIVERY_FIELDS,key)||!!parseDeliveryDays(value);
export function deliveryEstimate(profile,values={}){
 const p=DELIVERY_PROFILES[cleanDeliveryProfile(profile)||'collection'];
 return (parseDeliveryDays(values?.[p.key])?.text||p.days)+' days';
}
const fromName=value=>{
 const text=String(value||'').toLowerCase().replace(/[_-]/g,' ');
 if(/\bbridal\b/.test(text))return 'bridal';
 if(/\bbespoke\b/.test(text))return 'bespoke';
 if(/\bembroider(?:ed|y)\b/.test(text))return 'embroidered';
 return '';
};
export function resolveDeliveryProfile(product={},collections=[]){
 const explicit=cleanDeliveryProfile(product.deliveryProfile);
 if(explicit)return explicit;
 const ids=Array.isArray(product.collectionIds)?product.collectionIds:[];
 const assigned=(Array.isArray(collections)?collections:[]).filter(c=>c&&c.type!=='accessories'&&c.visible!==false&&(ids.includes(c.id)||(Array.isArray(c.productIds)&&c.productIds.includes(product.id))));
 const candidates=[...assigned.map(c=>cleanDeliveryProfile(c.deliveryProfile)||fromName(c.name)||fromName(c.id)),
   ...ids.filter(id=>!assigned.some(c=>c.id===id)).map(fromName)].filter(Boolean);
 if(!candidates.length)candidates.push(fromName(product.cat),fromName(product.categoryId));
 // Multiple collections may apply. Prefer the longer estimate rather than
 // promising the shorter one; an explicit look-level choice always wins.
 return ['bridal','bespoke','embroidered','collection'].find(p=>candidates.includes(p))||'collection';
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const details='<a href="/delivery-shipping#delivery-estimates">Details</a>';
export function deliveryPolicyMarkup(values={}){
 return '<section class="sh-delivery-estimates" id="delivery-estimates" aria-labelledby="sh-delivery-heading"><h2 id="sh-delivery-heading">Estimated delivery time</h2><dl>'+Object.entries(DELIVERY_PROFILES).map(([key,p])=>'<div><dt>'+esc(p.label)+'</dt><dd>'+esc(deliveryEstimate(key,values))+'</dd></div>').join('')+'</dl><p>Delivery estimates are calculated from order confirmation. The studio will confirm the expected timeline for your order.</p></section>';
}
export function lookDeliveryMarkup(product,collections,values){
 const profile=resolveDeliveryProfile(product,collections);
 return '<p class="sh-delivery-note" data-sh-delivery-profile="'+profile+'">Estimated delivery: <strong>'+esc(deliveryEstimate(profile,values))+'</strong> from order confirmation. '+details+'</p>';
}
export function bespokeDeliveryMarkup(values){
 return '<p class="sh-delivery-note sh-bespoke-delivery-note">Estimated delivery: <strong>Bespoke '+esc(deliveryEstimate('bespoke',values))+'</strong> · <strong>Bridal '+esc(deliveryEstimate('bridal',values))+'</strong> from order confirmation. '+details+'</p>';
}
