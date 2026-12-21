import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {publicPageStyles} from '../lib/page-presentation.mjs';
import {contrast,typographyTokens} from '../lib/footer-typography-v1228.mjs';
import {BESPOKE_GARMENTS,measurementKey,validateBespokeMeasurements} from '../lib/bespoke-measurements.mjs';
const read=p=>fs.readFileSync(p,'utf8');
const css=read('public/design-system-v1230.css');
for(const file of fs.readdirSync('data/seed/pages')){const slug=file.replace('.json','');const styles=publicPageStyles(JSON.parse(read('data/seed/pages/'+file)),slug);assert.equal(styles.at(-2),'design-system-v1230.css');assert.equal(styles.filter(s=>s==='design-system-v1230.css').length,1);}
for(const slug of ['privacy','cookies','terms','delivery-shipping','return-exchange'])assert.deepEqual(publicPageStyles({},slug).slice(-3),['policy-consistency-v1229.css','design-system-v1230.css','design-system-v1231.css']);
assert.equal(typographyTokens()['--sh-text-primary'],'#F2EEE6');assert.equal(typographyTokens({'primaryTextV1228':'#ffffff'})['--sh-text-primary'],'#ffffff');
for(const [fg,bg,min] of [['#F2EEE6','#211B23',4.5],['#A8A398','#171318',4.5],['#211B23','#F9F5F7',4.5],['#665B62','#F9F5F7',4.5],['#94506F','#EEE5EA',4.5],['#857680','#171318',3],['#81747D','#F9F5F7',3]])assert.ok(contrast(fg,bg)>=min,`${fg} on ${bg}: ${contrast(fg,bg)}`);
assert.match(css,/--sh-field-height:50px/);assert.match(css,/--sh-field-height:48px/);assert.match(css,/data-sh-surface="light"/);assert.match(css,/prefers-reduced-motion/);
const bespokeScript=read('public/feedback-v3.js');
assert.match(bespokeScript,/sh-measure-label.*required aria-required="true"/);
// V1.23.8.7: evaluate the actual label expression for canonical and legacy names.
const labelExpression=bespokeScript.match(/class="sh-measure-label">\$\{([^}]+)\} \*<\/span>/)?.[1];
assert.ok(labelExpression,'Bespoke measurement label and required asterisk remain present');
const renderLabel=new Function('name','esc','return '+labelExpression);
for(const name of ['Height','Chest','Bust','Waist','Hip','Shoulder','Armhole','Sleeve Length','Garment Length']){
 assert.equal(renderLabel(name,v=>v),name+' (in)');
 assert.equal(renderLabel(name+' (in)',v=>v),name+' (in)');
}
assert.match(read('components/LegacyScripts.jsx'),/\['feedback-v3\.js','look-detail-v45\.js'\]\.includes\(src\)\?'123810'/);
assert.match(read('public/look-detail-v45.js'),/sh-measure-label.*required aria-required="true"/);assert.match(read('public/look-detail-v45.js'),/sh-measure-label.*\(in\)/);
assert.match(read('lib/render-page.js'),/sh-measure-unit-heading/);
for(const [look,fields] of Object.entries(BESPOKE_GARMENTS)){const body={garmentType:'garment',look,otherGarment:look==='Other'?'Custom':'',measurements:Object.fromEntries(fields.map(f=>[measurementKey(f),'32']))};assert.equal(validateBespokeMeasurements(body).measurementsValidated,'yes');delete body.measurements[measurementKey(fields[0])];assert.throws(()=>validateBespokeMeasurements(body));}
console.log('PASS V1.23.0: final cascade on 12 base and five policy routes; accessible default colour pairs; required Look and Bespoke measurements; Look and Bespoke labels show inches');


// V1.23.8.8: the dark standalone appointment and light inline booking surface
// retain separate palette roles. The conditional mode note never consumes a
// field-grid cell, and a second legacy-script initialization is harmless.
const rhythm=read('public/design-system-v1231.css');
const surface=css.match(/\[data-sh-surface="light"\],[\s\S]*?\{[^}]+\}/)?.[0];
assert.ok(surface.includes('body[data-page="styling-services"]'));
assert.ok(!surface.includes('data-page="appointment"'));
const appointmentSurface=rhythm.match(/body\[data-page="appointment"\] \.shaneryn-public-site #book-appointment \{([^}]+)\}/)?.[1];
assert.match(appointmentSurface,/--sh-field-scheme:dark/);
assert.match(appointmentSurface,/--sh-surface-ink:var\(--sh-text-primary,#F2EEE6\)/);
assert.match(appointmentSurface,/--sh-surface-accent:#D89AB9/);
for(const fg of ['#F2EEE6','#A8A398','#D89AB9'])assert.ok(contrast(fg,'#241d26')>=4.5);
assert.ok(contrast('#F2EEE6','#171318')>=4.5);
assert.match(read('lib/render-page.js'),/page.slug==='appointment'\)\$\('#book-appointment'\).attr\('data-sh-surface','dark'\)/);
assert.match(rhythm,/#v67-appointment-form #v119-service-mode-note\[hidden\] \{\s*display:none!important/);
assert.match(rhythm,/V1\.23\.8\.8:[\s\S]*@media\(max-width:767px\)[\s\S]*grid-template-columns:minmax\(0,1fr\)!important/);

const controller=read('public/shaneryn-final-v119.js');
function runAppointmentController(bespoke=false){
 const notes=[],gridNotes=[];
 const removeNote=n=>{for(const list of [notes,gridNotes]){const i=list.indexOf(n);if(i>=0)list.splice(i,1);}};
 const makeNote=()=>({id:'v119-service-mode-note',remove(){removeNote(this)}});
 const eventTarget=()=>({handlers:{},addEventListener(type,callback){(this.handlers[type]??=[]).push(callback)}});
 const service={...eventTarget(),value:'',options:['','Bespoke','Color Analysis','Personal Styling','Occasion Styling'].map(value=>({value})),hasAttribute:()=>false};
 const attrs={'aria-describedby':'existing-hint'};
 const grid={after(n){removeNote(n);notes.push(n)}};
 const mode={value:'',options:['','Online video consultation','Studio appointment (subject to confirmation)','Phone consultation'].map(value=>({value,textContent:value,disabled:false})),closest:sel=>sel==='.v67-book-grid'?grid:null,getAttribute:k=>attrs[k],setAttribute:(k,v)=>attrs[k]=v,removeAttribute:k=>delete attrs[k]};
 const form={dataset:{},hasAttribute:k=>bespoke&&k==='data-sh-bespoke-appointment',querySelector:s=>s==='#v67-book-service'?service:s==='#v67-book-mode'?mode:null,querySelectorAll:s=>s==='#v119-service-mode-note'?[...gridNotes,...notes]:[]};
 mode.querySelectorAll=s=>s==='option'?mode.options:[];
 const document={querySelector:s=>s==='#v67-appointment-form'?form:null,querySelectorAll:()=>[],createElement:()=>makeNote()};
 // Simulate an earlier controller that left duplicate notes inside the grid.
 if(!bespoke)gridNotes.push(makeNote(),makeNote());
 const context={document,location:{search:''},URLSearchParams};
 vm.runInNewContext(controller,context);
 vm.runInNewContext(controller,context);
 assert.equal(service.handlers.change.length,1);
 assert.equal(gridNotes.length,0);
 assert.equal(notes.length,bespoke?0:1);
 if(!bespoke){
  assert.equal(notes[0].hidden,true);assert.equal(attrs['aria-describedby'],'existing-hint');
  service.value='Color Analysis';service.handlers.change[0]();
  assert.equal(notes[0].hidden,false);assert.match(notes[0].textContent,/in-studio appointment only/);
  assert.equal(mode.options[1].disabled,true);assert.equal(mode.options[3].disabled,true);assert.match(mode.value,/Studio/);
  assert.equal(attrs['aria-describedby'],'existing-hint v119-service-mode-note');
  service.value='Personal Styling';service.handlers.change[0]();
  assert.equal(notes[0].hidden,true);assert.equal(mode.options[1].disabled,false);
  assert.equal(attrs['aria-describedby'],'existing-hint');
 }
}
runAppointmentController();runAppointmentController(true);
assert.match(read('components/LegacyScripts.jsx'),/src==='shaneryn-final-v119\.js'\?'12388'/);
assert.match(read('components/LegacyPage.jsx'),/sheet==='design-system-v1231\.css'\?'123813':sheet==='design-system-v1230\.css'\?'12388'/);
console.log('PASS V1.23.8.8: dark appointment surface, readable default palette, responsive field grid, single conditional note, service restrictions and cache versions.');


// Execute the actual Look Details measurements markup generator, including
// a component/garment switch, and check every generated numeric input.
const lookSource=read('public/look-detail-v45.js');
const ms=lookSource.indexOf('  function renderMeasures(){');
const me=lookSource.indexOf("  fields.addEventListener('input'",ms);
assert.ok(ms>=0&&me>ms);
const status={textContent:'pending'},measureFields={innerHTML:''};
const lookContext={fields:measureFields,groups:{Body:['Chest','Waist','Shoulder']},canonicalInches:new Map(),round1:n=>Math.round(n*10)/10,esc:String,$:()=>status};
vm.runInNewContext(lookSource.slice(ms,me)+'\nrenderMeasures();',lookContext);
assert.equal((measureFields.innerHTML.match(/placeholder="Enter inches"/g)||[]).length,3);
assert.equal((measureFields.innerHTML.match(/required aria-required="true"/g)||[]).length,3);
lookContext.groups={Sleeve:['Sleeve Length']};lookContext.canonicalInches.set('Sleeve / Sleeve Length',12.5);
vm.runInNewContext('renderMeasures();',lookContext);
assert.match(measureFields.innerHTML,/placeholder="Enter inches" value="12.5"/);
console.log('PASS V1.23.8.10: Look Details dynamic measurement hints, requiredness and retained values.');
