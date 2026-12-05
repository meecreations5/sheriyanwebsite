// V1.22.6: shared Contact panel decoration; never changes form data or media URLs.
export const CONTACT_VISUAL_FIELDS={
 contactWatermarkEnabled:{group:'contact',label:'Contact form monogram watermark (yes/no)',default:'yes'},
 contactWatermarkOpacity:{group:'contact',label:'Contact monogram watermark opacity (percent, 2–10)',default:'6'}
};
export function validContactVisualValue(key,value){
 if(key==='contactWatermarkEnabled')return value==='yes'||value==='no';
 if(key==='contactWatermarkOpacity')return /^(?:[2-9]|10)$/.test(value);
 return true;
}
export function contactVisualConfig(values={}){
 const enabled=values?.contactWatermarkEnabled!=='no';
 const raw=values?.contactWatermarkOpacity;
 const opacity=typeof raw==='string'&&validContactVisualValue('contactWatermarkOpacity',raw)?Number(raw)/100:0.06;
 return {enabled,opacity};
}
export function applyContactVisual($,slug,values){
 if(slug!=='contact')return;
 const {enabled,opacity}=contactVisualConfig(values);
 const panel=$('.ep-contact-main > .ep-contact-panel').first();
 if(!panel.length)return;
 panel.attr('data-sh-contact-watermark',enabled?'on':'off');
 panel.attr('style',(panel.attr('style')||'')+';--sh-contact-watermark-opacity:'+opacity);
}
