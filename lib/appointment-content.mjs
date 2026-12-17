// Stable, page-owned IDs for appointment copy injected after legacy rendering.
const messages=[['formRequired','Please complete the required fields.'],['formSending','Sending your request securely…'],['formReceived','Request received. Your reference is {{reference}}.'],['formError','Unable to send: {{error}}. Please try again.'],['formAppointmentReceived','The studio will confirm availability.']];
const sectionByPage={bespoke:'s-005',appointment:'s-001','styling-services':'s-002'};
const shared=[['heading','text','#v67-book-title','Book Your Appointment'],['intro','text','.v67-book-note','Select a preferred time. The studio will confirm availability separately. An appointment is not booked until you receive confirmation.'],['kicker','text','#v67-appointment-form > .ep-kicker','BOOK AN APPOINTMENT / REQUEST'],['note','text','#v67-appointment-form .ep-smallnote','This sends an appointment request to the studio. Your preferred time is not confirmed until the studio accepts it.'],['submit','text','#v67-book-submit','SEND APPOINTMENT REQUEST']];
const labels={name:'Your name *',email:'Email address *',phone:'Phone number *',service:'What would you like to discuss? *',date:'Preferred date *',time:'Preferred time *',mode:'Appointment type *',timezone:'Your time zone *',notes:'Tell us more (optional)',lookReference:'SELECT LOOK / REFERENCE',requirements:'Tell us about your occasion, style or requirements'};
const placeholders={name:'Full name',email:'you@example.com',phone:'Contact number',timezone:'e.g. Asia/Kolkata (IST)',notes:'Your occasion, preferred look or anything we should know',lookReference:'Add a look reference, if any',requirements:'Share what you have in mind'};
// Retain meaningful CMS copy, but replace outdated optional/required-only
// hints and missing values with a usable, international-friendly placeholder.
export function normalisePhonePlaceholder(value){
 const text=String(value??'').trim().replace(/\s*\(optional\)\s*$/i,'').trim();
 return !text||/^(?:optional|required for bespoke)$/i.test(text)?placeholders.phone:text;
}
// All public form text controls, including CMS-added fields, get a useful
// hint if no meaningful placeholder is already configured. Native date,
// time, file, checkbox and radio controls keep their browser UI.
const placeholderById={
 'v119-bespoke-name':'Full name','v119-bespoke-email':'you@example.com',
 'v119-bespoke-phone':'Contact number','v119-bespoke-other':'Describe the garment you would like',
 'v119-bespoke-occasion':'Describe the garment or silhouette you have in mind',
 'v119-bespoke-reference':'Add a look reference, if any',
 'v119-bespoke-requirements':'Tell the studio what you have in mind',
 'ld-customer-name':'Full name','ld-customer-email':'you@example.com','ld-customer-phone':'Contact number',
};
export function publicFieldPlaceholder({id='',name='',type='text',existing='',label=''}) {
 if(type==='tel'||['phone','customerPhone'].includes(name)||['v119-bespoke-phone','ld-customer-phone'].includes(id))return normalisePhonePlaceholder(existing);
 const text=String(existing??'').trim().replace(/\s*\(optional\)\s*$/i,'').trim();
 if(text&&!/^optional$/i.test(text))return text;
 if(Object.hasOwn(placeholderById,id))return placeholderById[id];
 if(Object.hasOwn(placeholders,name))return placeholders[name];
 if(name==='customerName')return 'Full name';
 if(name==='customerEmail'||type==='email')return 'you@example.com';
 if(name==='look')return 'Add a look reference, if any';
 if(name==='message')return 'Tell us about your occasion, style or requirements';
 if(type==='number')return 'Enter a value';
 const title=String(label||name).replace(/\s*\(optional\)\s*$/i,'').replace(/\*+$/,'').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/[_-]/g,' ').trim();
 return title?'Enter '+title.charAt(0).toLowerCase()+title.slice(1):type==='textarea'?'Enter your details':'Enter value';
}
export function applyPublicFormPlaceholders($){
 const fields='#ep-contact-form,#v67-appointment-form,#cv3-measure-form,#ld-measure-panel,.v119-bespoke-customer';
 $(fields).find('input,textarea').each((_,node)=>{
  const el=$(node),type=node.name==='textarea'?'textarea':(el.attr('type')||'text').toLowerCase();
  if(!['text','email','tel','number','search','url','textarea'].includes(type)||el.hasClass('cms-honeypot')||el.attr('name')==='website')return;
  const label=el.closest('label').contents().toArray().filter(n=>n.type==='text'||n.name==='span').map(n=>n.type==='text'?n.data:$(n).text()).join(' ').trim();
  el.attr('placeholder',publicFieldPlaceholder({id:el.attr('id'),name:el.attr('name'),type,existing:el.attr('placeholder'),label}));
 });
 $(fields).find('select').each((_,node)=>{
  const el=$(node),empty=el.find('option[value=""]').first();
  // Never replace a preselected service or full-set/garment purchase choice.
  if(empty.length&&!empty.text().trim()){
   const id=el.attr('id');empty.text(id==='measure-select'?'Select a garment or look':id==='v67-book-service'||id==='contact-interest'?'SELECT HERE':'Please select');
  }
 });
}
export function appointmentFields(slug){if(!sectionByPage[slug])return [];const entries=shared.map(x=>[...x]);if(slug==='styling-services')entries[0][3]='Select a Service & Book Your Appointment';for(const [name,label] of Object.entries(labels))entries.push([name+'Label','text',`#v67-appointment-form [name="${name}"]`,label,'label']);for(const [name,label] of Object.entries(placeholders))entries.push([name+'Placeholder','placeholder',`#v67-appointment-form [name="${name}"]`,label]);entries.push(['servicePlaceholder','text','#v67-book-service option[value=""]','SELECT HERE']);if(slug==='bespoke')entries.push(['serviceDisplay','text','#v67-book-service option[value="Bespoke"]','Bespoke']);for(const [key,value] of messages)entries.push([key,'text','#v67-appointment-form',value,'message']);return entries.map(([key,kind,selector,value,target])=>({id:'f1222-appointment-'+key,kind,selector,value,target,visible:true,section:sectionByPage[slug],tag:'span',label:'Appointment: '+key.replace(/([A-Z])/g,' $1').toLowerCase()}));}
const contactCopy=[['f00207','contactClarity','#v49-contact-clarity','Your enquiry will be sent securely to the SHANERYN team. We will contact you using the details you provide.'],['f00208','contactSubmit','#ep-contact-submit','SEND ENQUIRY'],['f00211','contactNote','#ep-contact-form .ep-smallnote','Your request is saved securely and reviewed by the SHANERYN studio team.']];
const contactMessages=[...messages.filter(([k])=>k!=='formAppointmentReceived'),['formEnquiryReceived','Our team will be in touch.']];
export function contactMessageFields(){return contactMessages.map(([key,value])=>({id:'f1223-contact-'+key,kind:'text',selector:'#ep-contact-form',value,target:'message',visible:true,section:'s-000',tag:'span',label:'Enquiry: '+key.replace(/([A-Z])/g,' $1').toLowerCase()}));}
export function addAppointmentFields(page,slug){if(!page)return page;const fields=(page.fields||[]).map(f=>{const match=slug==='contact'&&contactCopy.find(x=>x[0]===f.id);return match?{...f,value:match[3]}:f;});return {...page,fields:[...fields,...appointmentFields(slug),...(slug==='contact'?contactMessageFields():[])]};}
export function applyContactContent($,page,values={}){if(page.slug!=='contact')return;const form=$('#ep-contact-form');if(!form.length)return;
 for(const [id,key,selector,fallback] of contactCopy){const el=$(selector).first();if(!el.length)continue;const patch=page.patches?.[id];const text=String(patch?.value??values?.[key]??fallback);const required=id==='f00208';const copy=patch?.visible===false&&!required?'':(required&&!text.trim()?fallback:text);const escape=copy.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));if(required)el.contents().filter((_,n)=>n.type==='text'||(n.type==='comment'&&/^\/?cms:/.test(n.data||''))).remove();else el.empty();el.prepend(`<!--cms:${id}-->${escape}<!--/cms:${id}-->${required?' ':''}`).attr('data-cms-text-refs',id);if(required)el.attr('aria-label',copy);}
 for(const f of contactMessageFields()){const patch=page.patches?.[f.id];if(!patch||patch.visible===false)continue;const key=f.id.replace('f1223-contact-',''),text=String(patch.value??f.value);if(text.trim()&&(key!=='formReceived'||text.includes('{{reference}}'))&&(key!=='formError'||text.includes('{{error}}')))form.attr('data-sh-message-'+key.toLowerCase(),text);}
}
export function applyAppointmentContent($,page){const form=$('#v67-appointment-form');if(!form.length||!sectionByPage[page.slug])return; // Keep fixed Bespoke context and mandatory contact details.
 if(page.slug==='bespoke'){const select=form.find('[name=service]');select.empty().append($('<option>').attr({value:'Bespoke',selected:'selected'}).text('Bespoke'));form.find('[name=phone]').attr('required','required').closest('label').removeAttr('aria-hidden').removeAttr('style');}
 for(const field of appointmentFields(page.slug)){let el=$(field.selector).first();if(!el.length)continue;const patch=page.patches?.[field.id];if(field.target==='message'){if(patch&&patch.visible!==false){const key=field.id.replace('f1222-appointment-','');const text=String(patch.value??field.value);if(text.trim()&&(key!=='formReceived'||text.includes('{{reference}}'))&&(key!=='formError'||text.includes('{{error}}')))el.attr('data-sh-message-'+key.toLowerCase(),text);}continue;}if(field.kind==='placeholder'){el.attr('data-cms-placeholder',field.id);if(patch)el.attr('placeholder',patch.visible===false?'':String(patch.value??field.value));continue;}
 if(field.target==='label')el=el.closest('label');if(!el.length)continue;const preserveChildren=field.target==='label'||field.id.endsWith('-submit');const current=preserveChildren?el.contents().toArray().filter(n=>n.type==='text').map(n=>n.data).join('').trim():el.text().trim();const protectedCopy=field.target==='label'||field.id.endsWith('-submit')||field.id.endsWith('-serviceDisplay');const text=patch?(patch.visible===false&&!protectedCopy?'':String(patch.value??field.value).trim()||(protectedCopy?current||field.value:'')):current||field.value;
 if(preserveChildren)el.contents().filter((_,n)=>n.type==='text'||(n.type==='comment'&&/^\/?cms:/.test(n.data||''))).remove();else el.empty();
 // Text nodes are escaped by Cheerio; preserve nested controls and action arrow.
 const escaped=text.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));el.prepend(`<!--cms:${field.id}-->${escaped}<!--/cms:${field.id}-->${preserveChildren?' ':''}`);el.attr('data-cms-text-refs',field.id);
 if(patch?.fontSize)el.css('font-size',Number(patch.fontSize)+'px');if(patch?.textAlign)el.css('text-align',patch.textAlign);if(patch?.fontWeight)el.css('font-weight',String(patch.fontWeight));
 }
}
