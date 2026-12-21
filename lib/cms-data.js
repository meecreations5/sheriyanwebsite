import {mergePagePresentation} from './page-presentation.mjs';
import 'server-only';
import {cache} from 'react';
import {unstable_cache} from 'next/cache';
import {toPlainClientData} from '@/lib/plain-client-data';
import {getDocFromServer as getPublicDoc,getDocsFromServer as getPublicDocs,doc,collection} from 'firebase/firestore';
import {publicCmsDb} from '@/lib/firebase-public-server';
import {adminDb} from '@/lib/cms-admin-server';
import {pageSeed,pageManifest,seedProducts,seedCategories,seedCuratedCollections,seedSettings,seedForms} from '@/lib/seed';
import {upgradeLookEditorialPatches} from '@/lib/look-editorial-defaults.mjs';
import {collectionType} from '@/lib/catalogue-model.mjs';

// Public content is rendered on the Next.js server. Read it through the same
// Firestore project/identity used for CMS publishing, avoiding a common case
// where the CMS saves successfully but website reads are rejected by rules.
// The public Web SDK remains a fallback for development environments without
// server credentials. NEVER silently substitute seed imagery after read errors.
const PUBLIC_CONTENT_COLLECTIONS=new Set([
 'cms_pages','cms_products','cms_collections','cms_categories',
 'cms_curated_collections','cms_accessories','cms_accessory_categories','cms_forms','cms_settings'
]);
function assertPublicCollection(name){
 if(!PUBLIC_CONTENT_COLLECTIONS.has(name))throw Error('Invalid public CMS content collection');
}
async function readContentDoc(collectionName,id){
 assertPublicCollection(collectionName);
 try{
  const snap=await adminDb().collection(collectionName).doc(id).get();
  return snap.exists?snap.data():null;
 }catch(serverError){
  console.warn('SHANERYN server CMS read unavailable:',collectionName,serverError.message);
  try{
   const snap=await getPublicDoc(doc(publicCmsDb,collectionName,id));
   return snap.exists()?snap.data():null;
  }catch(publicError){
   console.error('SHANERYN published CMS read failed:',collectionName,publicError.message);
   throw Error('Published CMS content cannot be loaded from Firestore');
  }
 }
}
async function readContentCollection(collectionName){
 assertPublicCollection(collectionName);
 try{
  const snap=await adminDb().collection(collectionName).get();
  return snap.docs.map(d=>({id:d.id,...d.data()}));
 }catch(serverError){
  console.warn('SHANERYN server CMS list unavailable:',collectionName,serverError.message);
  try{
   const snap=await getPublicDocs(collection(publicCmsDb,collectionName));
   return snap.docs.map(d=>({id:d.id,...d.data()}));
  }catch(publicError){
   console.error('SHANERYN published CMS list failed:',collectionName,publicError.message);
   throw Error('Published CMS content cannot be loaded from Firestore');
  }
 }
}
// Request memoization also deduplicates metadata + page reads. Cross-request caching
// is opt-in until the hosting runtime is verified; CMS writes expire the shared tag.
const cachedDoc=unstable_cache(async (name,id)=>toPlainClientData(await readContentDoc(name,id)),['sh-public-doc-v1221'],{revalidate:60,tags:['sh-public-content']});
const cachedList=unstable_cache(async name=>toPlainClientData(await readContentCollection(name)),['sh-public-list-v1221'],{revalidate:60,tags:['sh-public-content']});
// Delivery inputs bypass the cross-request cache, even when opt-in public
// caching is enabled. React cache only deduplicates reads within a request.
const freshContentDoc=cache(readContentDoc);
const freshContentCollection=cache(readContentCollection);
const contentDoc=cache((name,id)=>process.env.SHANERYN_PUBLIC_CACHE==='1'?cachedDoc(name,id):freshContentDoc(name,id));
const contentCollection=cache(name=>process.env.SHANERYN_PUBLIC_CACHE==='1'?cachedList(name):freshContentCollection(name));
export const loadPage=cache(async function loadPage(slug){const base=pageSeed(slug);const published=await contentDoc('cms_pages',slug);const page=mergePagePresentation(base,published,slug);if(!page)return null;return {...page,patches:upgradeLookEditorialPatches(slug,published?.patches||{},published?.collectionEditorialVersion)};});
export async function loadProducts({fresh=false}={}){const baseline=seedProducts();const saved=await (fresh?freshContentCollection('cms_products'):contentCollection('cms_products'));const all=new Map(baseline.map(p=>[p.id,p]));saved.forEach(p=>all.set(p.id,{...(all.get(p.id)||{}),...p}));return [...all.values()].filter(p=>p.visible!==false).sort((a,b)=>(a.sortOrder||0)-(b.sortOrder||0))}
export async function loadCategories({fresh=false}={}){
 const baseline=seedCategories();
 const read=fresh?freshContentCollection:contentCollection;
 const [legacy,saved]=await Promise.all([read('cms_collections'),read('cms_categories')]);
 const all=new Map(baseline.map(p=>[p.id,p]));
 for(const p of legacy)all.set(p.id,{...(all.get(p.id)||{}),...p});
 for(const p of saved)all.set(p.id,{...(all.get(p.id)||{}),...p});
 return [...all.values()].map(p=>p.id==='gowns'&&/^gowns$/i.test(p.name||'')?{...p,name:'Statement Outfits'}:p).filter(p=>p.visible!==false).sort((a,b)=>(a.sortOrder||0)-(b.sortOrder||0));
}
export async function loadCuratedCollections({includeHidden=false,fresh=false}={}){
 const saved=await (fresh?freshContentCollection:contentCollection)('cms_curated_collections');
 const all=new Map(seedCuratedCollections().map(c=>[c.id,c]));
 for(const c of saved)all.set(c.id,{...(all.get(c.id)||{}),...c});
 return [...all.values()].map(c=>({...c,type:collectionType(c)}))
  .filter(c=>includeHidden||c.visible!==false).sort((a,b)=>(a.sortOrder||0)-(b.sortOrder||0));
}
export async function loadAccessories(){
 return (await contentCollection('cms_accessories')).filter(a=>a.visible!==false)
  .sort((a,b)=>(a.sortOrder||0)-(b.sortOrder||0));
}
export async function loadAccessoryCategories(){
 return (await contentCollection('cms_accessory_categories')).filter(c=>c.visible!==false)
  .sort((a,b)=>(a.sortOrder||0)-(b.sortOrder||0));
}
// Public sitemap uses only visible CMS pages; private user data is never queried.
export async function loadPublicPageSlugs() {
 const baseline = pageManifest().map(page=>page.slug);
 const saved = await contentCollection('cms_pages');
 const slugs = new Set([...baseline, ...saved.map(page=>page.slug||page.id)]);
 return [...slugs].filter(slug=>/^[a-z0-9-]+$/.test(slug));
}
// Legacy name used for website category filtering; keep its behavior.
export const loadCollections=loadCategories;
export const loadSettings=cache(async function loadSettings(){return {...seedSettings(),...(await freshContentDoc('cms_settings','site')||{})}});
export async function loadForms(){const forms=seedForms();const saved=await contentCollection('cms_forms');saved.forEach(x=>{forms[x.id]=x});return forms}
export {pageManifest,pageSeed,seedProducts,seedCategories,seedCuratedCollections,seedForms,seedSettings};
