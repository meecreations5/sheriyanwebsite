// Published garment-specific rules shared by browser and request API. Inches only.
const body=names=>Object.freeze(names.split('|'));
export const BESPOKE_GARMENTS=Object.freeze({
 'Other':body('Height|Chest|Bust|Waist|Hip|Shoulder'),
 'Occasion Wear':body('Height|Chest|Bust|Waist|Hip|Shoulder|Armhole|Sleeve Length|Garment Length'),
 'Bridal Wear (Women)':body('Height|Chest|Bust|Under Bust|Waist|Hip|Shoulder|Armhole|Sleeve Length|Garment Length'),
 'Bridal Wear (Men)':body('Height|Neck|Chest|Waist|Hip|Shoulder|Armhole|Sleeve Length|Garment Length'),
 'Formal Corporate Wear':body('Height|Neck|Chest|Waist|Hip|Shoulder|Armhole|Sleeve Length|Garment Length')
});
export function measurementNames(groups){return [...new Set(Object.values(groups||{}).filter(Array.isArray).flat().filter(n=>typeof n==='string').map(n=>n.trim().replace(/Shoulder width/gi,'Shoulder')).filter(Boolean))];}
export const measurementKey=name=>'Body Measurements / '+name;
export const isBespokeMeasurement=input=>input?.kind==='enquiry'&&(String(input.source||'').split('?')[0].replace(/\/$/,'').toLowerCase()==='/bespoke'||input.fields?.formType==='bespoke-measurements');
const invalid=message=>{throw Object.assign(new Error(message),{status:400})};
export function validateBespokeMeasurements(fields,products=[]){
 const mode=fields.garmentType,choice=String(fields.look||'').trim();let names,look=choice,lookId='';
 if(mode==='garment'&&Object.hasOwn(BESPOKE_GARMENTS,choice)){names=BESPOKE_GARMENTS[choice];if(choice==='Other'&&(typeof fields.otherGarment!=='string'||!fields.otherGarment.trim()))invalid('Please describe your garment under Other.');}
 else if(mode==='look'){
  const product=products.find(p=>p.visible!==false&&p.id===fields.bespokeLookId);
  if(!product||product.title!==choice)invalid('Please select a valid SHANERYN look.');
  names=measurementNames(product.measurementGroups);look=product.title;lookId=product.id;
 }else invalid('Please select a garment or SHANERYN look.');
 if(!names.length)invalid('Measurements are not configured for this selection. Please contact the studio.');
 const values=fields.measurements;
 if(!values||typeof values!=='object'||Array.isArray(values))invalid('Please complete all required measurements in inches (in).');
 const keys=names.map(measurementKey);
 if(Object.keys(values).some(k=>!keys.includes(k)))invalid('Measurement fields have changed. Refresh the page and select your garment again.');
 const lines=keys.map(k=>{const value=Object.hasOwn(values,k)?values[k]:undefined;const text=typeof value==='number'||typeof value==='string'?String(value).trim():'';const n=Number(text);if(!/^\d+(?:\.\d)?$/.test(text)||!Number.isFinite(n)||n<0.1||n>140)invalid('Enter a valid measurement in inches (0.1 to 140) for '+k.slice(20)+'.');return `${k}: ${n} in`;});
 const summary=lines.join(' | ');if(summary.length>1600)invalid('Too many measurement details. Please contact the studio.');
 return {formType:'bespoke-measurements',garmentType:mode,look,bespokeLookId:lookId,measurementSummary:summary,measurementUnit:'in',measurementsValidated:'yes',message:['Bespoke measurement request',`Garment / Look: ${look}`,`Measurements: ${summary}`].join('\n').slice(0,1600)};
}
