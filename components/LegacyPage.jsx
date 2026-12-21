import {mediaPreview} from '@/lib/media-optimisation.mjs';
import {heroSources} from '@/lib/hero-performance.mjs';
import imageManifest from '@/data/optimized-images.json';
import mediaPreviews from '@/data/media-previews.json';
import {publicSiteOrigin} from '@/lib/seo-utils';
import {structuredData,safeJsonLd} from '@/lib/structured-data.mjs';
import {accessoryPath,accessoryCollectionPath,accessoryCategoryPath} from '@/lib/catalogue-model.mjs';
import {clothingCategoryPath} from '@/lib/clothing-catalogue.mjs';
import {publicPageStyles} from '@/lib/page-presentation.mjs';
import cssBundles from '@/data/public-css-bundles.json';
import {matchingCssBundle} from '@/lib/performance-v1235.mjs';
import {notFound} from 'next/navigation';
import {loadPage,loadProducts,loadSettings,loadCategories,loadCuratedCollections,loadAccessories,loadAccessoryCategories,loadForms,pageSeed,seedProducts,seedSettings,seedCategories,seedForms} from '@/lib/cms-data';
import {withBespokeReadFallback,withBespokeRenderFallback} from '@/lib/bespoke-resilience.mjs';
import {renderPage} from '@/lib/render-page';
import {productPath} from '@/lib/product-paths';
import {decorateLookAccessories} from '@/lib/catalogue-model.mjs';
import {normalizeClothingProducts} from '@/lib/clothing-catalogue.mjs';
import LegacyScripts from '@/components/LegacyScripts';
import DeliveryLive from '@/components/DeliveryLive';
import {toPlainClientData} from '@/lib/plain-client-data';
export default async function LegacyPage({slug,activeProductId=null,curatedCollection=null,activeClothingCategory=null,accessoryCollection=null,accessoryCategory=null,activeAccessoryId=null,policySlug=null}){
 // Start independent shared-page reads alongside the main CMS batch.
 const appointmentServicesPromise=['appointment','styling-services'].includes(slug)?Promise.all([loadPage('styling-services'),loadPage('bespoke')]).then(value=>({value}),error=>({error})):null;
 const sharedCurrentWorkPromise=slug==='index'?loadPage('bespoke').then(p=>p?.currentWork).catch(error=>{console.error('Current Work unavailable',error.message);return null}):null;
 const [page,allProducts,settings,categories,allCuratedCollections,forms,accessories,accessoryCategories]=policySlug?await Promise.all([Promise.resolve({...pageSeed('testimonials'),slug,bodyAttrs:{class:'theme-white','data-page':'legal-page'}}),loadProducts().catch(()=>[]),loadSettings().catch(()=>({deliverySettingsUnavailable:true})),loadCategories().catch(()=>[]),[],{},[],[]]):await withBespokeReadFallback(slug,
  ()=>Promise.all([loadPage(slug),loadProducts({fresh:slug==='look'}),loadSettings(),loadCategories({fresh:slug==='look'}),['index','collections','accessories','look'].includes(slug)?loadCuratedCollections({includeHidden:slug==='look',fresh:slug==='look'}).catch(error=>{if(slug!=='look')throw error;console.warn('Look delivery collection read unavailable',error.message);return null}):Promise.resolve([]),['contact','bespoke','appointment','styling-services'].includes(slug)?loadForms():Promise.resolve({}),
    ['accessories','look'].includes(slug)?loadAccessories().catch(error=>{console.error('Accessory CMS read unavailable',error.message);return []}):Promise.resolve([]),
    slug==='accessories'?loadAccessoryCategories().catch(error=>{console.error('Accessory category CMS read unavailable',error.message);return []}):Promise.resolve([])]),
  ()=>[pageSeed('bespoke'),seedProducts(),{...seedSettings(),deliverySettingsUnavailable:true},seedCategories(),[],seedForms(),[],[]]
 );
 // Keep unpublished collection records available only to the server-side delivery resolver.
 // Otherwise an archived embroidered collection ID can be mistaken for an active one.
 const curatedCollections=(allCuratedCollections||[]).filter(c=>c.visible!==false);
 const normalizedProducts=normalizeClothingProducts(allProducts,categories,seedCategories());
 // Category detail pages keep the full catalogue available for category switching.
 // Their page script filters the visible grid by the selected immutable ID.
 const baseProducts=curatedCollection?normalizedProducts.filter(x=>(x.collectionIds||[]).includes(curatedCollection.id)):normalizedProducts;
 const products=slug==='look'?decorateLookAccessories(baseProducts,accessories):baseProducts;
 if(!page||page.visible===false)notFound();
 const appointmentResult=await appointmentServicesPromise;
 if(appointmentResult?.error)throw appointmentResult.error;
 const appointmentServices=appointmentResult?.value||[];
 const sharedCurrentWork=await sharedCurrentWorkPromise;
 const hero=slug==='index'?heroSources(page,imageManifest,process.env.SHANERYN_IMAGE_OPTIMIZER==='1'):null;
 const markup=withBespokeRenderFallback(slug,
  ()=>renderPage(slug==='index'?{...page,homeCurrentWork:sharedCurrentWork}:page,products,settings,forms,curatedCollections,curatedCollection,categories,activeProductId,
    {policySlug,heroSources:hero,appointmentServices,deliveryCollections:allCuratedCollections,accessories,accessoryCategories,accessoryCollection,accessoryCategory,activeClothingCategory,activeAccessory:accessories.find(a=>a.id===activeAccessoryId)||null}),
  ()=>pageSeed('bespoke')?.bodyHtml||'<main id="main-content"><p>Our Bespoke collection is temporarily unavailable. Please try again.</p></main>'
 );
 // The CMS may contain Firestore Timestamp instances (e.g. product.updatedAt).
 // React Server Components only accept plain data, so normalize every client prop.
 const clientProps=toPlainClientData({
  scripts:page.scripts,
  products:products.map(p=>({...p,publicPath:productPath(p)})),
  settings:{contentValues:settings.contentControl?.values||{},founderLinkedin:settings.founderLinkedin,social:settings.social,contact:settings.contact},collections:categories,curatedCollections,
  page:{slug:page.slug,name:page.name,title:page.title,bodyAttrs:page.bodyAttrs,heroImages:page.heroImages,filmMedia:page.filmMedia,fields:(page.fields||[]).filter(f=>f.kind==='background'&&f.section==='s-000'),patches:Object.fromEntries((page.fields||[]).filter(f=>f.kind==='background'&&f.section==='s-000'&&page.patches?.[f.id]).map(f=>[f.id,page.patches[f.id]]))},activeProductId,activeClothingCategoryId:activeClothingCategory?.id||null,remoteImageOptimisation:process.env.SHANERYN_IMAGE_OPTIMIZER==='1'
 });
 const remote=process.env.SHANERYN_IMAGE_OPTIMIZER==='1';
 const desktopPreview=mediaPreview(hero?.desktopOriginal,mediaPreviews,remote);const mobilePreview=mediaPreview(hero?.mobileOriginal,mediaPreviews,remote);
 const desktopHero=hero&&!hero.hidden?hero.desktop:'';
 const mobileHero=hero&&!hero.hidden?hero.mobile:'';
 const brandAccent=String(settings?.branding?.accent||'').trim();
 const customAccent=/^#[a-f0-9]{6}$/i.test(brandAccent)&&brandAccent.toLowerCase()!=='#c33583'?brandAccent:null;
 const product=activeProductId?products.find(p=>p.id===activeProductId):null;
 const accessory=activeAccessoryId?accessories.find(a=>a.id===activeAccessoryId):null;
 const path=product?productPath(product):accessory?accessoryPath(accessory):activeClothingCategory?clothingCategoryPath(activeClothingCategory):curatedCollection?'/collections/'+encodeURIComponent(curatedCollection.id):accessoryCollection?accessoryCollectionPath(accessoryCollection):accessoryCategory?accessoryCategoryPath(accessoryCategory):slug==='index'?'/':'/'+slug;
 const schema=structuredData({origin:publicSiteOrigin(),slug:page.name||slug,settings,product,accessory,category:activeClothingCategory||accessoryCategory,collection:curatedCollection||accessoryCollection,path});
 const sheets=publicPageStyles(page,slug);
 const bundledSheets=process.env.NODE_ENV==='production'&&process.env.SHANERYN_CSS_BUNDLES!=='0'?matchingCssBundle(sheets,cssBundles[slug]):null;
 return <>
  {desktopHero&&desktopHero===mobileHero?<link rel="preload" as="image" fetchPriority="high" href={desktopHero}/>:<>{desktopHero&&<link rel="preload" as="image" fetchPriority="high" href={desktopHero} media="(min-width: 721px)"/>}{mobileHero&&<link rel="preload" as="image" fetchPriority="high" href={mobileHero} media="(max-width: 720px)"/>}</>}
  {hero&&<style>{`#hero-image[data-sh-server-hero]:not([data-sh-draft-hero]){background-image:var(--sh-hero-desktop)${desktopPreview?',url("'+desktopPreview+'")':''}}@media(max-width:720px){#hero-image[data-sh-server-hero]:not([data-sh-draft-hero]){background-image:var(--sh-hero-mobile)${mobilePreview?',url("'+mobilePreview+'")':''}}}#hero-image[data-sh-draft-hero]{background-image:var(--sh-hero-desktop)}@media(max-width:720px){#hero-image[data-sh-draft-hero]{background-image:var(--sh-hero-mobile)}}`}</style>}
  {slug!=='index'&&<><link rel="preload" as="image" href="/assets/brand/shaneryn-monogram-outline.svg"/><link rel="preload" as="image" href="/assets/brand/shaneryn-wordmark-light.png"/></>}
  {!policySlug&&schema&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(schema)}}/>}
  {customAccent&&<style>{`:root{--accent:${customAccent};--ep-accent:${customAccent};--home-accent:${customAccent};--signature-magenta:${customAccent}}`}</style>}
  {bundledSheets?bundledSheets.map(sheet=><link rel="stylesheet" href={'/'+sheet} key={sheet}/>):sheets.map(sheet=><link rel="stylesheet" href={'/'+sheet+'?v='+(['footer-redesign.css','shaneryn-forms-labels-v1208.css'].includes(sheet)?'12201':['shaneryn-final-v119.css','shaneryn-feedback-v1195.css','shaneryn-typography-v1205.css'].includes(sheet)?'1216':sheet==='shaneryn-catalogue-v1193.css'?'1217':sheet==='contact-v67.css'?'1215':sheet==='signature-v51.css'?'1225':sheet==='media-loader-v1222.css'?'12203':sheet==='home-film-v1225.css'?'12383':sheet==='contact-visual-v1226.css'?'1227':sheet==='client-feedback-v1224.css'?'12381':sheet==='design-system-v1231.css'?'123815':sheet==='design-system-v1230.css'?'12388':'1228')+'&theme=1234'} key={sheet}/>)}
  <div className="shaneryn-public-site" data-cms-page={slug} data-legacy-page={page.bodyAttrs?.['data-page']||slug} dangerouslySetInnerHTML={{__html:markup}} suppressHydrationWarning/>
  <LegacyScripts {...clientProps}/>
  {policySlug==='delivery-shipping'?<DeliveryLive scope="shipping"/>:slug==='bespoke'?<DeliveryLive scope="bespoke"/>:slug==='look'&&activeProductId?<DeliveryLive scope="look" lookId={activeProductId}/>:null}
 </>
}
