// Central delivery estimates for public policy copy and product/collection CMS.
export const DELIVERY_PROFILES=Object.freeze({
 collection:{label:'The Collection',key:'deliveryCollectionDaysV123811',days:'10–12'},
 embroidered:{label:'The Embroidered Collection',key:'deliveryEmbroideredDaysV123811',days:'15–20'},
 bespoke:{label:'Bespoke',key:'deliveryBespokeDaysV123811',days:'20–25'},
 bridal:{label:'Bridal',key:'deliveryBridalDaysV123811',days:'40–45'},
});
export const DELIVERY_FIELDS=Object.fromEntries(Object.values(DELIVERY_PROFILES).map(p=>[p.key,{group:'shipping legal page',label:p.label+' delivery (days, e.g. '+p.days+')',default:p.days}]));
export const DELIVERY_PROFILE_OPTIONS=[{value:'',label:'Automatic / inherited'},...Object.entries(DELIVERY_PROFILES).map(([value,p])=>({value,label:p.label}))];
export const EMBROIDERY_STATUS_OPTIONS=[{value:'auto',label:'Automatic / inherited'},{value:'yes',label:'Yes — embroidered'},{value:'no',label:'No — not embroidered'}];
export function cleanEmbroideryStatus(value){
 if(!EMBROIDERY_STATUS_OPTIONS.some(o=>o.value===value))throw Error('Invalid embroidery status. Choose Automatic, Yes or No.');
 return value;
}
// The legacy description is optional and also covers non-embroidery finishes.
// Infer only recognisable embroidery work, not every nonempty description.
export function embroideryStatus(product={}){
 if(product.embroideryStatus==='yes'||product.embroideryStatus==='no')return product.embroideryStatus;
 const text=String(product.productDetails?.embroidery||'').trim().toLowerCase();
 if(!text||/\b(?:no|without|not)\s+(?:(?:any|hand|machine|visible)\s+)?embroider(?:y|ed|ing)\b|\bnon[- ]embroidered\b/.test(text))return 'auto';
 return /\bembroider(?:y|ed|ing)\b|\b(?:thread[ -]?work|bead[ -]?work|zari|zardozi|aari|chikankari|appliqu[eé]|hand[ -]?embroidered|sequin[ -]?work|mirror[ -]?work|french knots)\b/.test(text)?'yes':'auto';
}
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
// Blank product override means inherit. Reject malformed edits rather than silently promising a different estimate.
export function cleanDeliveryDaysOverride(value){
 if(typeof value!=='string')throw Error('Invalid delivery estimate. Enter a number or range of 1–365 days, or leave it blank.');
 if(!value.trim())return '';
 const parsed=parseDeliveryDays(value);
 if(!parsed)throw Error('Invalid delivery estimate. Enter a number or range of 1–365 days, or leave it blank.');
 return parsed.text;
}
export function deliveryDefaults(values={}){
 return Object.fromEntries(Object.values(DELIVERY_PROFILES).map(p=>[p.key,parseDeliveryDays(values?.[p.key])?.text||p.days]));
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
export function resolveDeliveryProfile(product={},collections=[],values={}){
 const explicit=cleanDeliveryProfile(product.deliveryProfile);
 // Bespoke/Bridal are service timelines, independent of embroidery.
 if(explicit==='bespoke'||explicit==='bridal')return explicit;
 const embroidery=embroideryStatus(product);
 const clothing=embroidery==='yes'?'embroidered':embroidery==='no'?'collection':'';
 if(explicit)return clothing||explicit;
 const hasIds=Array.isArray(product.collectionIds),ids=hasIds?product.collectionIds:[];
 const available=Array.isArray(collections)?collections:[];
 const assigned=available.filter(c=>c&&c.type!=='accessories'&&c.visible!==false&&(hasIds?ids.includes(c.id):(Array.isArray(c.productIds)&&c.productIds.includes(product.id))));
 const candidates=[...assigned.map(c=>cleanDeliveryProfile(c.deliveryProfile)||fromName(c.name)||fromName(c.id)),
   ...ids.filter(id=>!available.some(c=>c?.id===id)).map(fromName)].filter(Boolean);
 if(!candidates.length)candidates.push(fromName(product.cat),fromName(product.categoryId));
 // A product-level embroidery choice overrides the ordinary clothing category,
 // but never silently shortens an inherited Bespoke or Bridal service timeline.
 const services=candidates.filter(p=>p==='bespoke'||p==='bridal');
 const effective=clothing?(services.length?services:[clothing]):candidates;
 const ordered=['bridal','bespoke','embroidered','collection'].filter(p=>effective.includes(p));
 // Use the currently configured upper bound (not a fixed category ranking).
 const defaults=deliveryDefaults(values);
 const duration=p=>parseDeliveryDays(defaults[DELIVERY_PROFILES[p].key]);
 return ordered.sort((a,b)=>duration(b).max-duration(a).max||duration(b).min-duration(a).min)[0]||'collection';
}
export function productDeliveryEstimate(product={},collections=[],values={}){
 const profile=resolveDeliveryProfile(product,collections,values);
 const custom=parseDeliveryDays(product.deliveryDays);
 const suggested=deliveryEstimate(profile,values);
 return {profile,suggested,custom:custom?.text||'',estimate:custom?custom.text+' days':suggested};
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const details='<a href="/delivery-shipping#delivery-estimates">Details</a>';
export function deliveryPolicyMarkup(values={}){
 return '<section class="sh-delivery-estimates" id="delivery-estimates" aria-labelledby="sh-delivery-heading"><h2 id="sh-delivery-heading">Estimated delivery time</h2><dl>'+Object.entries(DELIVERY_PROFILES).map(([key,p])=>'<div><dt>'+esc(p.label)+'</dt><dd>'+esc(deliveryEstimate(key,values))+'</dd></div>').join('')+'</dl><p>Delivery estimates are calculated from order confirmation. Individual looks may have a different estimate, shown on their Look Details page. The studio will confirm the expected timeline for your order.</p></section>';
}
export function lookDeliveryMarkup(product,collections,values){
 const {profile,estimate}=productDeliveryEstimate(product,collections,values);
 return '<p class="sh-delivery-note" data-sh-delivery-profile="'+profile+'">Estimated delivery: <strong>'+esc(estimate)+'</strong> from order confirmation. '+details+'</p>';
}
export function bespokeDeliveryMarkup(values){
 return '<p class="sh-delivery-note sh-bespoke-delivery-note">Estimated delivery: <strong>Bespoke '+esc(deliveryEstimate('bespoke',values))+'</strong> · <strong>Bridal '+esc(deliveryEstimate('bridal',values))+'</strong> from order confirmation. '+details+'</p>';
}
