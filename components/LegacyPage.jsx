import {publicPageStyles} from '@/lib/page-presentation.mjs';
import {notFound} from 'next/navigation';
import {loadPage,loadProducts,loadSettings,loadCategories,loadCuratedCollections,loadAccessories,loadAccessoryCategories,loadForms,pageSeed,seedProducts,seedSettings,seedCategories,seedForms} from '@/lib/cms-data';
import {withBespokeReadFallback,withBespokeRenderFallback} from '@/lib/bespoke-resilience.mjs';
import {renderPage} from '@/lib/render-page';
import {productPath} from '@/lib/product-paths';
import {decorateLookAccessories} from '@/lib/catalogue-model.mjs';
import {normalizeClothingProducts} from '@/lib/clothing-catalogue.mjs';
import LegacyScripts from '@/components/LegacyScripts';
import {toPlainClientData} from '@/lib/plain-client-data';
export default async function LegacyPage({slug,activeProductId=null,curatedCollection=null,activeClothingCategory=null,accessoryCollection=null,accessoryCategory=null,activeAccessoryId=null}){
 const [page,allProducts,settings,categories,curatedCollections,forms,accessories,accessoryCategories]=await withBespokeReadFallback(slug,
  ()=>Promise.all([loadPage(slug),loadProducts(),loadSettings(),loadCategories(),['index','collections','accessories'].includes(slug)?loadCuratedCollections():Promise.resolve([]),loadForms(),
    ['accessories','look'].includes(slug)?loadAccessories().catch(error=>{console.error('Accessory CMS read unavailable',error.message);return []}):Promise.resolve([]),
    slug==='accessories'?loadAccessoryCategories().catch(error=>{console.error('Accessory category CMS read unavailable',error.message);return []}):Promise.resolve([])]),
  ()=>[pageSeed('bespoke'),seedProducts(),seedSettings(),seedCategories(),[],seedForms(),[],[]]
 );
 const normalizedProducts=normalizeClothingProducts(allProducts,categories,seedCategories());
 // Category detail pages keep the full catalogue available for category switching.
 // Their page script filters the visible grid by the selected immutable ID.
 const baseProducts=curatedCollection?normalizedProducts.filter(x=>(x.collectionIds||[]).includes(curatedCollection.id)):normalizedProducts;
 const products=slug==='look'?decorateLookAccessories(baseProducts,accessories):baseProducts;
 if(!page||page.visible===false)notFound();
 const appointmentServices=['appointment','styling-services'].includes(slug)?await Promise.all([loadPage('styling-services'),loadPage('bespoke')]):[];
 const markup=withBespokeRenderFallback(slug,
  ()=>renderPage(page,products,settings,forms,curatedCollections,curatedCollection,categories,activeProductId,
    {appointmentServices,accessories,accessoryCategories,accessoryCollection,accessoryCategory,activeClothingCategory,activeAccessory:accessories.find(a=>a.id===activeAccessoryId)||null}),
  ()=>pageSeed('bespoke')?.bodyHtml||'<main id="main-content"><p>Our Bespoke collection is temporarily unavailable. Please try again.</p></main>'
 );
 // The CMS may contain Firestore Timestamp instances (e.g. product.updatedAt).
 // React Server Components only accept plain data, so normalize every client prop.
 const clientProps=toPlainClientData({
  scripts:page.scripts,
  products:products.map(p=>({...p,publicPath:productPath(p)})),
  settings,collections:categories,curatedCollections,page,activeProductId,activeClothingCategoryId:activeClothingCategory?.id||null
 });
 const brandAccent=String(settings?.branding?.accent||'').trim();
 const customAccent=/^#[a-f0-9]{6}$/i.test(brandAccent)&&brandAccent.toLowerCase()!=='#c33583'?brandAccent:null;
 return <>
  {customAccent&&<style>{`:root{--accent:${customAccent};--ep-accent:${customAccent};--home-accent:${customAccent};--signature-magenta:${customAccent}}`}</style>}
  {publicPageStyles(page,slug).map(sheet=><link rel="stylesheet" href={'/'+sheet+'?v='+(['footer-redesign.css','shaneryn-forms-labels-v1208.css'].includes(sheet)?'1218':['shaneryn-final-v119.css','shaneryn-feedback-v1195.css','shaneryn-typography-v1205.css'].includes(sheet)?'1216':sheet==='shaneryn-catalogue-v1193.css'?'1217':sheet==='contact-v67.css'?'1215':'1213')} key={sheet}/>)}
  <div className="shaneryn-public-site" data-cms-page={slug} data-legacy-page={page.bodyAttrs?.['data-page']||slug} dangerouslySetInnerHTML={{__html:markup}} suppressHydrationWarning/>
  <LegacyScripts {...clientProps}/>
 </>
}
