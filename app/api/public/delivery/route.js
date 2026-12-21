// Public delivery fragment only: no private CMS fields, no page refresh and no cache.
import {loadSettings,loadProducts,loadCategories,loadCuratedCollections,seedCategories} from '@/lib/cms-data';
import {normalizeClothingProducts} from '@/lib/clothing-catalogue.mjs';
import {deliveryPolicyMarkup,bespokeDeliveryMarkup,lookDeliveryMarkup} from '@/lib/delivery-estimates.mjs';
export const runtime='nodejs';
export const dynamic='force-dynamic';
const reply=(data,status=200)=>Response.json(data,{status,headers:{
 'Cache-Control':'private, no-store, max-age=0, must-revalidate','CDN-Cache-Control':'no-store','Vercel-CDN-Cache-Control':'no-store','X-Content-Type-Options':'nosniff'
}});
export async function GET(request){
 const params=new URL(request.url).searchParams,scope=params.get('scope');
 if(!['shipping','bespoke','look'].includes(scope))return reply({error:'Invalid delivery scope'},400);
 const id=params.get('id')||'';
 if(scope==='look'&&!/^[a-zA-Z0-9_-]{1,90}$/.test(id))return reply({error:'Invalid look'},400);
 // Read the same published values as the SSR pages, never the optional 60s cache.
 const settingsPromise=loadSettings().catch(()=>null);
 if(scope==='shipping'||scope==='bespoke'){
  const settings=await settingsPromise;
  const values=settings?.contentControl?.values||{};
  return reply({html:scope==='shipping'?deliveryPolicyMarkup(values,!!settings):bespokeDeliveryMarkup(values,!!settings)});
 }
 try{
  const [settings,products,categories,collections]=await Promise.all([
   settingsPromise,loadProducts({fresh:true}),loadCategories({fresh:true}),loadCuratedCollections({includeHidden:true,fresh:true}).catch(()=>null)
  ]);
  const look=normalizeClothingProducts(products,categories,seedCategories()).find(p=>p.id===id&&p.visible!==false);
  if(!look)return reply({error:'Look not found'},404);
  return reply({html:lookDeliveryMarkup(look,collections,settings?.contentControl?.values||{},!!settings)});
 }catch(error){console.warn('SHANERYN delivery read unavailable:',error.message);return reply({error:'Delivery estimate unavailable'},503);}
}
