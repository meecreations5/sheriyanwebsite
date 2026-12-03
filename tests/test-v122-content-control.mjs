import assert from 'node:assert/strict';
import fs from 'node:fs';
import {CONTENT_FIELDS,contentValue,validateContentValues,safeContentLink,applyContentControl} from '../lib/content-control.mjs';
import {defaultSettings,validateSettings,withTemplatePresentation,renderEmail,sampleRecord} from '../lib/notification-templates.mjs';
const read=p=>fs.readFileSync(p,'utf8');
assert.equal(contentValue({},'collectionsExplore'),'EXPLORE THE LOOKS');
assert.equal(contentValue({collectionsExplore:''},'collectionsExplore'),'');
assert.deepEqual(validateContentValues({collectionsExplore:'New heading',menuLink_home:'/collections'}),{collectionsExplore:'New heading',menuLink_home:'/collections'});
for(const values of [{unknown:'x'},{menuLink_home:'javascript:alert(1)'},{menuLink_home:'//evil.example'},{cookieAccept:''},{formReceived:'Done'},{formError:'Oops'}])assert.throws(()=>validateContentValues(values));
assert.equal(safeContentLink('/collections?cat=1'),true);assert.equal(safeContentLink('https://shaneryn.com/'),true);assert.equal(safeContentLink('/\\evil.example'),false);
console.log('PASS V1.22: content registry validation, explicit overrides, safe link schemes and required message references');
// Renderer adapter fixture: no actual Cheerio or Next runtime in this environment.
const heading={children:[{type:'text',data:'Original'}]},button={children:[{type:'text',data:'SEND ENQUIRY '},{type:'tag',name:'span'}]};
const hrefA={attrs:{href:'/'},children:[{type:'text',data:'Homepage'},{type:'tag',name:'small'}]},hrefB={attrs:{href:'/collections'},children:[{type:'text',data:'Collection'},{type:'tag',name:'small'}]};
const selectors={'.collections-top .eyebrow':[heading],'#ep-contact-submit':[button],'#mobile-menu a':[hrefA,hrefB]};
function wrap(nodes){return {each(fn){nodes.forEach((n,i)=>fn(i,n));return this},filter(fn){return wrap(nodes.filter((n,i)=>fn(i,n)))},attr(k,v){if(v===undefined)return nodes[0]?.attrs?.[k];nodes.forEach(n=>{n.attrs??={};n.attrs[k]=v});return this},text(v){nodes.forEach(n=>{n.children=[{type:'text',data:v}]});return this}}}
const $=x=>wrap(typeof x==='string'?(selectors[x]||[]):[x]);
applyContentControl($,'collections',{collectionsExplore:'<b>safe text</b>',menuLink_home:'/collections',menu_collection:'The Collection',menuLink_collection:'/bespoke'});
assert.equal(heading.children[0].data,'<b>safe text</b>');assert.equal(hrefA.attrs.href,'/collections');assert.equal(hrefB.attrs.href,'/bespoke');assert.equal(hrefB.children[0].data,'The Collection');assert.equal(hrefB.children[1].name,'small');
applyContentControl($,'contact',{contactSubmit:'SEND NOW '});assert.equal(button.children[0].data,'SEND NOW ');assert.equal(button.children[1].name,'span');
console.log('PASS V1.22: scoped renderer adapter fixture preserves nested button icons and menu numbers; avoids link collision');
const config=defaultSettings({});const legacy=structuredClone(config);for(const t of Object.values(legacy.templates))delete t.presentation;assert.deepEqual(withTemplatePresentation(legacy),config);
const t=config.templates.contact_customer;t.presentation.showSummary=false;t.presentation.showCTA=false;t.presentation.showLogo=false;t.presentation.showFooter=false;t.presentation.accent='#123456';const checked=validateSettings(config);const out=renderEmail(checked.templates.contact_customer,sampleRecord,'customer');assert.doesNotMatch(out.htmlContent,/<img|<a href|background:#f8f1f5/);assert.doesNotMatch(out.textContent,/https:\/\/shaneryn.com/);assert.ok(out.htmlContent.includes('Sample Customer'));
t.presentation.showSummary=true;t.presentation.showCTA=true;t.presentation.ctaLabel='<script>bad</script>';t.presentation.labels.reference='Request ID';const rendered=renderEmail(validateSettings(config).templates.contact_customer,sampleRecord,'customer');assert.ok(rendered.htmlContent.includes('&lt;script&gt;bad&lt;/script&gt;'));assert.ok(rendered.htmlContent.includes('Request ID'));assert.ok(rendered.htmlContent.includes('#123456'));
t.presentation.ctaUrl='javascript:alert(1)';assert.throws(()=>validateSettings(config));t.presentation.ctaUrl='/admin';assert.throws(()=>validateSettings(config));
console.log('PASS V1.22: old email configurations retain defaults; custom branding, summary labels, visibility, HTML escaping and URL safety');
for(const p of ['app/privacy/page.js','app/terms/page.js','app/cookies/page.js','components/CookieConsent.jsx','components/LegalShell.jsx']){for(const m of read(p).matchAll(/copy\("(\w+)",/g))assert.ok(Object.hasOwn(CONTENT_FIELDS,m[1]),p+': '+m[1]);}
assert.match(read('app/api/admin/content-control/route.js'),/requireRole\(user,\['super_admin'\]\)/);assert.match(read('app/api/admin/content-control/route.js'),/current.version!==body.version/);assert.match(read('app/api/admin/content-control/route.js'),/tx\.update\(ref,\{contentControl:next\}\)/);assert.match(read('app/api/admin/content-control/route.js'),/revalidateTag\('sh-public-content'/);assert.match(read('components/admin/CmsApp.jsx'),/<ContentControl\/>/);assert.match(read('lib/render-page.js'),/applyContentControl\(\$,page.slug,settings\?\.contentControl\?\.values\)/);assert.match(read('components/LegacyScripts.jsx'),/window.SHANERYN_COPY/);
console.log('PASS V1.22: source wiring for legal/cookie fields, privileged publishing, version conflict checks, cache invalidation and browser labels');
