// Only public catalogue identifiers and predefined event names may leave the site.
const id=value=>typeof value==='string'&&/^[a-zA-Z0-9_-]{1,90}$/.test(value)?value:undefined;
const names=new Set(['page_view','view_item_list','view_item','select_item','select_garment','buy_now_click','form_start','generate_lead','appointment_start','appointment_request','add_to_wishlist','remove_from_wishlist','whatsapp_click','phone_click','email_click','video_start','select_service']);
export function safePageLocation(value){try{const u=new URL(value);if(!['http:','https:'].includes(u.protocol))return '';return u.origin+u.pathname;}catch{return ''}}
export function eventPayload(name,params={}){
 if(!names.has(name))return null;
 const out={};
 for(const k of ['item_id','item_list_id','garment_id','service_id','form_id','method']){const v=id(params[k]);if(v)out[k]=v;}
 if(['view_item','select_item','add_to_wishlist'].includes(name)&&out.item_id)out.items=[{item_id:out.item_id}];
 if(name==='view_item_list'&&Array.isArray(params.itemIds))out.items=params.itemIds.map(id).filter(Boolean).slice(0,50).map(item_id=>({item_id}));
 return out;
}
