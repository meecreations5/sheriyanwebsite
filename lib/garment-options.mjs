// Optional product-level configuration. Old products remain complete-look only.
const text=(v,n=100)=>String(v??'').trim().slice(0,n);
export function normalizeGarmentOptions(input){
 const rows=Array.isArray(input?.components)?input.components.slice(0,20):[];
 const seen=new Set(['complete-set']),names=new Set();
 const components=[];
 for(const row of rows){
  const id=text(row?.id,80),name=text(row?.name,100),price=text(row?.price,100);
  if(!/^[a-zA-Z0-9-]{1,80}$/.test(id)||seen.has(id)||!name||names.has(name.toLowerCase()))continue;
  seen.add(id);names.add(name.toLowerCase());
  const measurements=[...new Set((Array.isArray(row.measurements)?row.measurements:[]).map(v=>text(v,60)).filter(Boolean))].slice(0,30);
  components.push({id,name,price,available:row.available!==false,measurements});
 }
 return {enabled:input?.enabled===true,components};
}
export function validateGarmentOptions(input){
 const config=normalizeGarmentOptions(input);
 if(!config.enabled)return config;
 if(!Array.isArray(input.components)||config.components.length!==input.components.length||!config.components.length)throw Error('Invalid garment options: add uniquely identified named pieces.');
 for(const row of config.components){if(row.available&&(!row.price||!row.measurements.length))throw Error('Each available garment must have a price and at least one measurement field.');}
 return config;
}
export function purchaseOptions(product){
 const config=normalizeGarmentOptions(product?.garmentOptions);
 if(!config.enabled)return [];
 const parts=config.components.filter(c=>c.available&&c.price&&c.measurements.length);
 if(!parts.length)return [];
 return [{id:'complete-set',name:'Complete Set',price:text(product.price),measurementGroups:product.measurementGroups||{}},...parts.map(c=>({id:c.id,name:c.name+' Only',price:c.price,measurementGroups:{[c.name]:c.measurements}}))];
}
export function resolvePurchase(product,id,submittedPrice){
 const option=purchaseOptions(product).find(c=>c.id===id);
 if(!option)throw Object.assign(Error('This garment selection is no longer available. Refresh the look and try again.'),{status:400});
 if(String(submittedPrice??'')!==option.price)throw Object.assign(Error('The garment price has changed. Refresh the look before sending your request.'),{status:400});
 return {garmentOptionId:option.id,selectedGarment:option.name,selectedGarmentPrice:option.price};
}
