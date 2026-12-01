// Enquiry-led catalogue: no invented availability, review scores or checkout offers.
const clean=v=>String(v??'').trim();
const abs=(origin,v)=>{try{const u=new URL(v,origin);return ['http:','https:'].includes(u.protocol)?u.href:undefined}catch{return undefined}};
export function structuredData({origin,slug,settings={},product,category,collection,accessory,path='/'}){
 if(!origin)return null;
 const business={'@type':'ClothingStore','@id':origin+'/#studio',name:'SHANERYN',url:origin};
 const contact=settings.contact||{};
 if(contact.address){const address=clean(contact.address);business.address={'@type':'PostalAddress',streetAddress:address,...(/\bMumbai\b/i.test(address)?{addressLocality:'Mumbai'}:{}),...(/\bMaharashtra\b/i.test(address)?{addressRegion:'Maharashtra'}:{}),...(/\bMumbai\b/i.test(address)?{addressCountry:'IN'}:{})};}
 if(contact.phone)business.telephone=clean(contact.phone);
 const logo=abs(origin,settings.branding?.logo||'/assets/brand/shaneryn-wordmark-magenta.png');if(logo)business.logo=logo;
 const sameAs=Object.values(settings.social||{}).filter(x=>/^https:\/\//i.test(x||''));if(sameAs.length)business.sameAs=sameAs;
 const graph=[business,{'@type':'WebSite','@id':origin+'/#website',url:origin,name:'SHANERYN',publisher:{'@id':business['@id']}}];
 const item=product||accessory;const title=clean(item?.title||item?.name||category?.name||collection?.name||slug);
 if(path!=='/'){
  const crumbs=[{'@type':'ListItem',position:1,name:'Home',item:origin+'/'}];
  if((product||category||collection)&&!path.startsWith('/accessories/'))crumbs.push({'@type':'ListItem',position:2,name:'Collections',item:origin+'/collections'});
  if(path.startsWith('/accessories/'))crumbs.push({'@type':'ListItem',position:2,name:'Accessories',item:origin+'/accessories'});
  if(crumbs.at(-1).item!==origin+path)crumbs.push({'@type':'ListItem',position:crumbs.length+1,name:title,item:origin+path});
  graph.push({'@type':'BreadcrumbList',itemListElement:crumbs});
 }
 if(item){
  const images=[item.catalogueImg,item.img,item.image,...(item.gallery||[]).map(x=>x.src)].filter(Boolean).map(v=>abs(origin,v)).filter(Boolean);
  const p={'@type':'Product','@id':origin+path+'#product',name:title,url:origin+path,brand:{'@type':'Brand',name:'SHANERYN'}};
  if(images.length)p.image=[...new Set(images)];if(item.description)p.description=clean(item.description);if(item.styleNumber||item.sku)p.sku=clean(item.styleNumber||item.sku);
  // Price and availability vary with garment options and require studio confirmation.
  graph.push(p);
 }
 return {'@context':'https://schema.org','@graph':graph};
}
export const safeJsonLd=value=>JSON.stringify(value).replace(/</g,'\\u003c');
