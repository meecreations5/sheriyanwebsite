// Correct the one retired typo without replacing unrelated CMS-configured addresses.
export const STUDIO_EMAIL='info@shaneryn.com';
export const correctStudioEmail=value=>typeof value==='string'?value.replace(/info@shenerian\.com\b/gi,STUDIO_EMAIL):value;
export function correctStudioContact(settings={}){
 const contact=settings?.contact;
 return {...settings,contact:{...contact,email:correctStudioEmail(contact?.email||STUDIO_EMAIL)}};
}
