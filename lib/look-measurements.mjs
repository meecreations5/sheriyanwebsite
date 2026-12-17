// Validate the same group/field keys rendered by Look Details, against the published product.
const bad=message=>{throw Object.assign(new Error(message),{status:400})};
export function validateLookMeasurements(groups,values){
 const keys=[...new Set(Object.entries(groups||{}).flatMap(([group,names])=>
  Array.isArray(names)?names.map(name=>group+' / '+name):[]))];
 if(!values||typeof values!=='object'||Array.isArray(values))bad('Please complete all required measurements in inches.');
 if(Object.keys(values).some(key=>!keys.includes(key)))bad('Measurement fields have changed. Refresh the look and try again.');
 const lines=keys.map(key=>{
  const value=Object.hasOwn(values,key)?values[key]:undefined;
  const raw=typeof value==='string'||typeof value==='number'?String(value).trim():'';
  const n=Number(raw);
  if(!/^\d+(?:\.\d)?$/.test(raw)||!Number.isFinite(n)||n<0.1||n>140)bad('Enter a valid measurement in inches (0.1 to 140) for '+key+'.');
  return key+': '+n+' in';
 });
 const summary=lines.join(' | ');
 if(summary.length>1600)bad('Too many measurement details. Please contact the studio.');
 return {measurementSummary:summary,measurementUnit:'in',measurementsValidated:'yes'};
}
