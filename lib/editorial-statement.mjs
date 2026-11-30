// The signature sentence is a single semantic heading, with independently
// editable CMS fragments. No change to persisted field IDs or stored values.
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function renderEditorialStatement(page,defaults={label:'Clothes To Empower',main:'Effortless movement',continuation:'for fun celebrations'}){
 const field=(id,fallback)=>{
  const patch=page?.patches?.[id];
  const value=patch?.visible===false?'':String(patch?.value??fallback??'').trim();
  return {id,value};
 };
 const label=field('f119-quote-small',defaults.label),main=field('f119-quote-main',defaults.main),last=field('f119-quote-last',defaults.continuation);
 const markup=({id,value},cls='')=>`<span${cls?` class="${cls}"`:''} data-cms-text-refs="${id}"><!--cms:${id}-->${escape(value)}<!--/cms:${id}--></span>`;
 const heading=[main,last].map(part=>markup(part,'sh-editorial-part')).join(' ');
 return `<section class="v119-final-quote" aria-label="SHANERYN signature message"><div class="v119-quote-inner">${markup(label)}<h2 class="sh-editorial-statement">${heading}</h2></div></section>`;
}
