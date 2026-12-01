// Keep only legacy, uncustomised copy in sync with updated SHANERYN editorial defaults.
// User-edited CMS copy remains untouched.
const EDITORIAL_COPY_UPDATES = Object.freeze({
  f00217: ['MADE TO MEASURE', 'MEASUREMENTS REQUIRED'],
  f00227: ['ENQUIRE WITH MEASUREMENTS ', 'SUBMIT YOUR MEASUREMENTS '],
  f00235: ['MADE FOR THE MOMENT', 'clothes to empower'],
  f00236: ['Clothing that lives ', 'effortless moments'],
  f00238: ['Considered silhouettes. Personal expression. Your own way of being.', 'for fun celebrations'],
});
export function upgradeLookEditorialPatches(slug, patches, collectionEditorialVersion=0) {
  if (!patches || typeof patches !== 'object') return patches || {};
  if(slug==='collections'||slug==='collection'){
    if(collectionEditorialVersion>=1)return patches;
    const fields=slug==='collections'?{f00157:[['THE CURVE EDIT / SHANERYN','COLLECTION / SHANERYN'],'HAND-CRAFTED'],f00162:[['The edit.','Live in Luxury'],'GLAM COMFORT']}:{f00160:[['THE SHANERYN EDIT','COLLECTION / SHANERYN'],'HAND-CRAFTED'],f00166:[['The Pant Sets edit.','Live in Luxury'],'GLAM COMFORT']};
    const next={...patches};
    for(const [id,[oldValues,value]] of Object.entries(fields))if(oldValues.includes(next[id]?.value))next[id]={...next[id],value};
    return next;
  }
  if(slug!=='look')return patches;
  const next = {...patches};
  for (const [id, [before, after]] of Object.entries(EDITORIAL_COPY_UPDATES)) {
    const patch = next[id];
    if (patch && typeof patch === 'object' && patch.value === before) next[id] = {...patch, value:after};
  }
  return next;
}
