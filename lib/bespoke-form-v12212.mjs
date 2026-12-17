const field=(label,value)=>({group:'Bespoke',label,default:value});
export const BESPOKE_FORM_FIELDS={
 bespokeShowAppointmentIntroV12212:field('Show appointment supporting description (yes/no)','no'),
 bespokeMeasurementRequiredV12212:field('Required measurements instruction','Complete all measurements for your selected garment in inches (in).'),
 bespokeMeasurementErrorV12212:field('Missing or invalid measurements message','Please complete all required measurements in inches (in).'),
 bespokeMeasurementUnavailableV12212:field('Unavailable measurement selection message','Measurements are not configured for this selection. Please contact the studio.'),
 bespokeMeasurementPlaceholderV12212:field('Measurement input placeholder','Enter inches'),
 bespokeAppointmentDescriptionV12212:field('Appointment description label','Describe your look'),
 bespokeAppointmentPlaceholderV12212:field('Appointment description placeholder','Add your description'),
 bespokeShowAppointmentAssistanceV12212:field('Show studio contact options (yes/no)','yes'),
 bespokeNameLabelV12212:field('Measurement customer name label','Name'),
 bespokeEmailLabelV12212:field('Measurement customer email label','Email'),
 bespokePhoneLabelV12212:field('Measurement customer phone label','Phone number'),
 bespokeMeasurementReviewV12212:field('Measurement review privacy note','Review your measurements before submitting them securely to the studio.'),
 bespokeSelectGarmentV12212:field('Garment selection placeholder','Select a garment or look'),
};
export function validBespokeFormValue(key,value){if(!Object.hasOwn(BESPOKE_FORM_FIELDS,key))return true;if(key.startsWith('bespokeShow'))return ['yes','no'].includes(value);return !!value.trim()&&value.length<=500;}
const icons={email:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',whatsapp:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-12 7l-5 1 1.5-4.5A8 8 0 1 1 20 12z"/><path d="m8 8 1 3 3 3 3 1"/></svg>',instagram:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>'};
export function applyBespokeForm($,page,settings={}){
 if(page.slug!=='bespoke')return;
 const v=settings.contentControl?.values||{},val=k=>typeof v[k]==='string'?v[k]:BESPOKE_FORM_FIELDS[k].default;
 const section=$('#book-appointment.v119-bespoke-booking'),form=section.find('#v67-appointment-form');
 if(val('bespokeShowAppointmentIntroV12212')!=='yes')section.find('.v67-book-note').remove();
 form.attr('data-sh-bespoke-appointment','true');
 form.find('#v67-book-copy').remove();
 form.find('#v119-service-mode-note,.v119-small-note').remove();
 const notes=form.find('[name=notes]'),label=notes.closest('label');
 if(notes.length){label.contents().filter((_,n)=>n.type==='text'||n.type==='comment'||n.name==='span').remove();label.prepend($('<span>').text(val('bespokeAppointmentDescriptionV12212')));notes.removeAttr('required').attr('placeholder',val('bespokeAppointmentPlaceholderV12212'));}
 // Preserve programmatic reference to a selected look, without showing a duplicate text field.
 form.find('[name=lookReference]').attr('type','hidden').removeAttr('required').each((_,n)=>{const el=$(n);form.append(el);});
 form.find('.v119-appointment-references label').each((_,n)=>{const el=$(n);if(!el.find('input,textarea,select').length)el.remove();});
 const assistance=section.find('.sh1224-assistance');
 if(val('bespokeShowAppointmentAssistanceV12212')==='yes'&&assistance.length&&form.length){assistance.find('a').each((_,n)=>{const a=$(n),href=a.attr('href')||'',key=href.startsWith('mailto:')?'email':href.includes('wa.me/')?'whatsapp':'instagram';a.prepend(icons[key]);});form.append(assistance);}else assistance.remove();
 const phone=form.find('[name=phone]');phone.attr('required','required');const phoneLabel=phone.closest('label');const star=phoneLabel.find('span').first();if(star.length&&!star.text().trim().endsWith('*'))star.text(star.text().trim()+' *');else if(!star.length){const txt=phoneLabel.contents().filter((_,n)=>n.type==='text').first();if(txt.length&&!txt.text().trim().endsWith('*'))txt.replaceWith($('<span>').text(txt.text().trim()+' * '));}
 // Remove the obsolete contact handoff so the mandatory measurement submission cannot be skipped.
 $('#cv3-measure-review .v51-bespoke-handoff').remove();
 $('#cv3-measure-review > small').text(val('bespokeMeasurementReviewV12212'));
 const measure=$('#cv3-measure-form');measure.attr('data-sh-required-measurements','true');
 $('#measure-select').attr('required','required').attr('aria-required','true');
 measure.prepend($('<p class="sh12212-measure-instruction">').text(val('bespokeMeasurementRequiredV12212')));
 for(const [id,key] of [['name','bespokeNameLabelV12212'],['email','bespokeEmailLabelV12212'],['phone','bespokePhoneLabelV12212']]){const input=$('#v119-bespoke-'+id);const parent=input.closest('label');parent.contents().filter((_,n)=>n.type==='text'||n.type==='comment').remove();parent.prepend($('<span>').text(val(key)+' *'));input.attr('required','required');}
}
