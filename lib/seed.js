import {extendSectionDefinitions} from './section-management.mjs';
import {addAppointmentFields} from './appointment-content.mjs';
import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
const base=path.join(process.cwd(),'data','seed');
// Seed files are immutable for the lifetime of a production deployment. Return
// independent objects because admin and rendering paths may modify them.
const parsedSeeds=new Map();
const read=name=>{
 if(process.env.NODE_ENV!=='production')return JSON.parse(fs.readFileSync(path.join(base,name),'utf8'));
 if(!parsedSeeds.has(name))parsedSeeds.set(name,JSON.parse(fs.readFileSync(path.join(base,name),'utf8')));
 return structuredClone(parsedSeeds.get(name));
};
export function pageSeed(slug){try{return extendSectionDefinitions(addAppointmentFields(read('pages/'+slug+'.json'),slug),slug)}catch{return null}}
export function pageManifest(){return read('manifest.json')}
export const seedProducts=()=>read('products.json');
export const seedCategories=()=>read('categories.json');
export const seedCuratedCollections=()=>read('curated-collections.json');
// Backward compatible alias for older imports.
export const seedCollections=seedCategories;
export const seedSettings=()=>read('settings.json');
export const seedForms=()=>read('forms.json');
