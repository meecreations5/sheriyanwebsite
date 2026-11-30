// Contact service choices are independent of the four enquiry categories.
// Stable existing values keep older deep links and appointment rules working.
const services=[
 ['Look Details','A SHANERYN Look'],['Collections','Collections'],['Accessories','Accessories'],
 ['Bespoke','Bespoke Design'],['In-Studio Bespoke','In-Studio Bespoke'],['Online Bespoke','Online Bespoke'],
 ['Occasion Wear','Occasion Wear'],['Bridal Wear (Women)','Bridal Wear (Women)'],['Bridal Wear (Men)','Bridal Wear (Men)'],['Formal Corporate Wear','Formal Corporate Wear'],
 ['Color Analysis','Color Analysis'],['Personal Styling','Personal Style Consultation'],['Occasion Styling','Occasion Styling'],['Other Consultation','Other Consultation'],['General Enquiry','General Enquiry']
];
const aliases={'a shaneryn look':'Look Details','bespoke design':'Bespoke','bespoke couture':'Bespoke','bespoke / customisation':'Bespoke','bridal couture':'Bridal Wear (Women)','corporate wear':'Formal Corporate Wear','colour analysis':'Color Analysis','color-analysis':'Color Analysis','personal style consultation':'Personal Styling','personal-styling':'Personal Styling','occasion-styling':'Occasion Styling','occasion / wedding styling':'Occasion Styling','other enquiry':'General Enquiry'};
export function contactServiceChoices(config={}){
 const choices=new Map(services.map(([value,label])=>[value.toLowerCase(),{value,label}]));
 for(const [kind,names] of [['enquiry',['interest','garmentType']],['appointment',['service']]]){
  for(const f of config?.[kind]?.fields||[]){if(!names.includes(f.name)||f.visible===false)continue;
   for(const item of (Array.isArray(f.options)?f.options:[])){
    const value=String(item||'').trim();if(!value||value.toLowerCase()==='styling enquiry')continue;
    const normalized=value.toLowerCase();const key=(Object.hasOwn(aliases,normalized)?aliases[normalized]:value).toLowerCase();if(!choices.has(key))choices.set(key,{value,label:value});
   }
  }
 }
 return [...choices.values()];
}
export function contactServiceAliases(){return {...aliases};}
