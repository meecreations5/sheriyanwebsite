import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {appointmentFields,addAppointmentFields,normalisePhonePlaceholder,publicFieldPlaceholder,applyPublicFormPlaceholders} from '../lib/appointment-content.mjs';
import {mediaPreview,mediaThumbnail} from '../lib/media-optimisation.mjs';
import {emailMediaSource,emailImageUrl,emailMediaSettings} from '../lib/email-media.mjs';
import {defaultSettings,withTemplatePresentation,validateSettings,renderEmail,sampleRecord,TYPES} from '../lib/notification-templates.mjs';
const read=p=>fs.readFileSync(p,'utf8');
for(const [slug,section] of [['bespoke','s-005'],['appointment','s-001'],['styling-services','s-002']]){const fields=appointmentFields(slug);assert.equal(new Set(fields.map(f=>f.id)).size,fields.length);assert.ok(fields.every(f=>f.section===section));assert.ok(fields.some(f=>f.id.endsWith('-phonePlaceholder')));assert.ok(fields.some(f=>f.id.endsWith('-formReceived')&&f.value.includes('{{reference}}')));assert.equal(addAppointmentFields({fields:[{id:'existing'}]},slug).fields[0].id,'existing');}
assert.equal(appointmentFields('contact').length,0);assert.equal(appointmentFields('bespoke').find(f=>f.id.endsWith('phonePlaceholder')).value,'Contact number');assert.match(read('lib/render-page.js'),/applyAppointmentContent\(\$,page\)/);assert.match(read('lib/appointment-content.mjs'),/attr\('required','required'\)/);assert.doesNotMatch(read('public/contact-v67.js'),/submit\.innerHTML/);assert.match(read('public/cms-public-forms.js'),/data-sh-message-/);
console.log('PASS V1.22.2: independent appointment field registration, fixed Bespoke service and required phone wiring; message reference placeholders');
const previews=JSON.parse(read('data/media-previews.json'));for(const [source,value] of Object.entries(previews)){assert.ok(fs.existsSync('public'+source));assert.match(value,/^data:image\/webp;base64,/);assert.ok(value.length<1800);}
const publicUrl='https://firebasestorage.googleapis.com/v0/b/shanerynwesbite.firebasestorage.app/o/media%2Fsample.jpg?alt=media&token=public';const privateUrl=publicUrl.replace('media%2F','private%2F');assert.match(mediaPreview(publicUrl,{},true),/w=32/);assert.equal(mediaPreview(privateUrl,{},true),'');assert.equal(mediaThumbnail(privateUrl,true),privateUrl);assert.match(mediaThumbnail(publicUrl,true),/w=256/);assert.equal(mediaPreview(publicUrl,{},false),'');
console.log('PASS V1.22.2: same-image local blur previews, optional remote transforms, public media only');
assert.equal(emailMediaSource(publicUrl).path,'media/sample.jpg');for(const v of [privateUrl,'https://evil.example/photo.jpg','/assets/../secret.jpg','/assets/%2e%2e/private.jpg','/api/admin/requests/reference/abc'])assert.equal(emailMediaSource(v),null);assert.throws(()=>emailImageUrl('/assets/test.webp'));assert.equal(emailImageUrl('/assets/logo.png'),'/assets/logo.png');assert.equal(emailMediaSettings('logo').format,'png');assert.equal(emailMediaSettings('photo').format,'jpeg');
const config=defaultSettings({});const old=structuredClone(config);for(const t of Object.values(old.templates)){for(const k of ['logoWidth','logoAlign','showBanner','banner','bannerAlt','showServicePhoto','servicePhoto','servicePhotoAlt','showProductPhoto'])delete t.presentation[k];}assert.deepEqual(withTemplatePresentation(old),config);
for(const type of Object.keys(TYPES))for(const audience of ['customer','internal']){const key=type+'_'+audience,t=config.templates[key];Object.assign(t.presentation,{logoWidth:260,logoAlign:'center',showBanner:true,banner:'/assets/banner.jpg',bannerAlt:'<b>banner</b>',showServicePhoto:true,servicePhoto:publicUrl,showProductPhoto:true});const out=renderEmail(validateSettings(config).templates[key],sampleRecord,audience,undefined,type,{productPhoto:'/assets/product.jpg'});assert.match(out.htmlContent,/width="260"/);assert.match(out.htmlContent,/&lt;b&gt;banner&lt;\/b&gt;/);assert.ok(out.htmlContent.includes('/assets/banner.jpg'));assert.equal(out.htmlContent.includes('/assets/product.jpg'),audience==='customer');assert.doesNotMatch(out.htmlContent,/<script|loading="lazy"|data:image/);assert.ok(out.textContent.includes('Sample Customer')||audience==='internal');}
assert.match(read('app/api/admin/media/email/route.js'),/requireRole\(user,\['super_admin'\]\)/);assert.match(read('lib/email-media-server.js'),/ifGenerationMatch:0/);assert.match(read('lib/product-email-photo.js'),/x.visible!==false/);
console.log('PASS V1.22.2: all 22 template HTML renders, old settings defaults, media permissions and private URL rejection');


// V1.23.8.9: use consistent hints in all phone fields, protect useful CMS copy,
// and ensure service changes, clicks and resets do not erase the placeholder.
for(const slug of ['appointment','styling-services','bespoke']){
 assert.equal(appointmentFields(slug).find(f=>f.id.endsWith('-phonePlaceholder')).value,'Contact number');
}
for(const stale of [undefined,null,'','  ','Optional','(optional)','Required for Bespoke'])assert.equal(normalisePhonePlaceholder(stale),'Contact number');
assert.equal(normalisePhonePlaceholder('Phone number (optional)'),'Phone number');
assert.equal(normalisePhonePlaceholder('+91 98765 43210'),'+91 98765 43210');
const rendering=read('lib/render-page.js');
assert.match(rendering,/applyPublicFormPlaceholders\(\$\)/);
assert.match(read('lib/appointment-content.mjs'),/#ep-contact-form,#v67-appointment-form,#cv3-measure-form,#ld-measure-panel,\.v119-bespoke-customer/);
const phone={required:true,placeholder:'Contact number',removeAttribute(key){delete this[key]}};
const service={value:'Bespoke'};
const handlers={};
const form={querySelector:s=>s==='[name="phone"]'?phone:s==='[name="service"],#contact-interest'||s==='[name=service]'?service:null,elements:{namedItem:()=>null},addEventListener:(type,fn)=>handlers[type]=fn};
const document={querySelectorAll:s=>s==='#ep-contact-form,#v67-appointment-form'?[form]:[],getElementById:()=>null};
vm.runInNewContext(read('public/shaneryn-feedback-v1195.js'),{document,location:{pathname:'/appointment',search:''},URLSearchParams,setTimeout:callback=>callback(),requestAnimationFrame:callback=>callback()});
assert.equal(phone.placeholder,'Contact number');
for(const event of ['change','reset','click']){
 service.value='Personal Styling';handlers[event]();
 assert.equal(phone.placeholder,'Contact number');assert.equal(phone.required,true);
}
assert.match(read('components/LegacyScripts.jsx'),/src==='shaneryn-feedback-v1195\.js'\?'12389'/);
console.log('PASS V1.23.8.9: phone placeholder defaults, custom copy, all rendered customer form selectors, browser lifecycle and requiredness.');


// Audit static and CMS-configured controls through the real final renderer helper.
const controls=[
 {id:'v119-bespoke-name',type:'text',expect:'Full name'},
 {id:'v119-bespoke-email',type:'email',expect:'you@example.com'},
 {id:'v119-bespoke-phone',type:'tel',expect:'Contact number'},
 {id:'ld-customer-name',type:'text',expect:'Full name'},
 {id:'ld-customer-email',type:'email',expect:'you@example.com'},
 {id:'ld-customer-phone',type:'tel',expect:'Contact number'},
 {name:'name',type:'text',expect:'Full name'},
 {name:'email',type:'email',expect:'you@example.com'},
 {name:'phone',type:'tel',placeholder:'Optional',expect:'Contact number'},
 {name:'message',type:'textarea',expect:'Tell us about your occasion, style or requirements'},
 {name:'notes',type:'textarea',placeholder:'Add your description',expect:'Add your description'},
 {name:'requirements',type:'textarea',expect:'Share what you have in mind'},
 {name:'lookReference',type:'text',expect:'Add a look reference, if any'},
 {name:'timezone',type:'text',expect:'e.g. Asia/Kolkata (IST)'},
 {name:'customField',type:'text',label:'Your preferred fabric *',expect:'Enter your preferred fabric'},
 {name:'customNumber',type:'number',expect:'Enter a value'},
 {name:'date',type:'date'},{name:'time',type:'time'},{name:'referenceImage',type:'file'},
 {name:'website',type:'text'},{type:'hidden',name:'lookReference'},{type:'checkbox'},{type:'radio'},
].map(c=>({name:c.type==='textarea'?'textarea':'input',attrs:{...c},c}));
const options=[
 {id:'measure-select',empty:{text:''},expect:'Select a garment or look'},
 {id:'v67-book-service',empty:{text:''},expect:'SELECT HERE'},
 {id:'contact-interest',empty:{text:'SELECT HERE'},expect:'SELECT HERE'},
 {id:'v67-book-mode',empty:{text:''},expect:'Please select'},
 {id:'sh1219-garment',expect:undefined},
].map(c=>({name:'select',attrs:{id:c.id},c}));
function fakeQuery(node){
 if(typeof node==='string'){
  assert.equal(node,'#ep-contact-form,#v67-appointment-form,#cv3-measure-form,#ld-measure-panel,.v119-bespoke-customer');
  return {find:s=>({each:fn=>(s==='input,textarea'?controls:options).forEach((n,i)=>fn(i,n))})};
 }
 return {attr(k,v){if(arguments.length===1)return node.attrs[k];node.attrs[k]=v;return this},
  hasClass:()=>false,
  closest:()=>({contents:()=>({toArray:()=>[{type:'text',data:node.c.label||''}]})}),
  find:()=>({first:()=>({length:node.c.empty?1:0,text(v){if(!arguments.length)return node.c.empty?.text;node.c.empty.text=v}})})};
}
applyPublicFormPlaceholders(fakeQuery);
for(const n of controls)assert.equal(n.attrs.placeholder,n.c.expect,n.c.id||n.c.name||n.c.type);
for(const n of options)assert.equal(n.c.empty?.text,n.c.expect,n.c.id);
assert.equal(publicFieldPlaceholder({name:'name',type:'text',existing:'Please enter your legal name'}),'Please enter your legal name');
assert.equal(publicFieldPlaceholder({name:'email',type:'email',existing:'(optional)'}),'you@example.com');
console.log('PASS V1.23.8.10: all static customer fields, CMS fallback/custom copy, empty select prompts and native-control exclusions.');
