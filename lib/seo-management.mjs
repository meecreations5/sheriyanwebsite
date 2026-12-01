export const SEO_RESOURCES={pages:'cms_pages',products:'cms_products',categories:'cms_categories',collections:'cms_curated_collections',accessories:'cms_accessories','accessory-categories':'cms_accessory_categories'};
const clip=(v,n)=>String(v??'').trim().slice(0,n);
export function seoPatch(resource,input){
 if(!Object.hasOwn(SEO_RESOURCES,resource))throw Error('Invalid SEO resource');
 const image=clip(input.image,2000);
 if(image&&!/^(https:\/\/[^\s<>]+|\/(?!\/)[^\s<>]+|assets\/[^\s<>]+)$/.test(image))throw Error('Invalid social image URL');
 const title=clip(input.title,180),description=clip(input.description,500);
 if(resource==='pages'&&(!title||!description))throw Error('Page title and description are required');
 return resource==='pages'?{title,description,socialImage:image,seoIndex:input.index!==false}:{seoTitle:title,seoDescription:description.slice(0,350),seoImage:image,seoIndex:input.index!==false};
}
