// Combine only the known, ordered template styles. Root-level files preserve relative URLs.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {publicPageStyles} from '../lib/page-presentation.mjs';
const pages=Object.fromEntries(fs.readdirSync('data/seed/pages').filter(f=>f.endsWith('.json')).map(f=>[f.slice(0,-5),JSON.parse(fs.readFileSync('data/seed/pages/'+f,'utf8'))]));
const routes=Object.fromEntries(Object.entries(pages).map(([slug,page])=>[slug,publicPageStyles(page,slug)]));
for(const slug of ['privacy','cookies','terms','delivery-shipping','return-exchange'])routes[slug]=publicPageStyles(pages.testimonials,slug);
const lists=Object.values(routes);let prefix=0,suffix=0;
while(lists.every(list=>list[prefix]===lists[0][prefix]&&prefix<list.length))prefix++;
while(lists.every(list=>suffix<list.length-prefix&&list[list.length-1-suffix]===lists[0][lists[0].length-1-suffix]))suffix++;
const generated=new Set();const manifest={};
function emit(sheets){
 if(!sheets.length)return null;
 const contents=sheets.map((name,index)=>{if(!/^[a-z0-9-]+\.css$/i.test(name))throw Error('Unexpected stylesheet '+name);const css=fs.readFileSync('public/'+name,'utf8');if(/@(?:charset|namespace)\b/i.test(css)||index>0&&/@import\b/i.test(css))throw Error('Cannot safely concatenate '+name);return css;}).join('\n');
 const hash=createHash('sha256').update(contents).digest('hex').slice(0,20);const file='sh-css-'+hash+'.css';fs.writeFileSync('public/'+file,contents);generated.add(file);return file;
}
for(const [slug,sheets] of Object.entries(routes)){
 const files=[emit(sheets.slice(0,prefix)),emit(sheets.slice(prefix,suffix?-suffix:undefined)),emit(suffix?sheets.slice(-suffix):[])].filter(Boolean);
 manifest[slug]={sheets,files};
}
for(const file of fs.readdirSync('public'))if(/^sh-css-[a-f0-9]{20}\.css$/.test(file)&&!generated.has(file))fs.unlinkSync('public/'+file);
fs.writeFileSync('data/public-css-bundles.json',JSON.stringify(manifest,null,2)+'\n');
console.log(`Built ${generated.size} content-addressed CSS bundles for ${lists.length} routes (${prefix} common leading, ${suffix} common trailing sheets)`);
