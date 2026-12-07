// Rendering metadata belongs to the versioned template, not editable CMS records.
export function mergePagePresentation(base,published,slug){
 if(!base&&!published)return null;
 return {...(base||{}),...(published||{}),slug,
  fields:base?.fields||published?.fields||[],sections:base?.sections||published?.sections||[],
  bodyHtml:base?.bodyHtml||published?.bodyHtml||'',
  styles:base?.styles??published?.styles??[],scripts:base?.scripts??published?.scripts??[],
  bodyAttrs:base?.bodyAttrs??published?.bodyAttrs??{}};
}
const pages={index:'home',collections:'collections',collection:'collection-edit',category:'collection-edit',look:'look',bespoke:'bespoke-page','styling-services':'styling-services',appointment:'appointment',story:'story-page',contact:'contact-page',accessories:'accessories',film:'film-page',testimonials:'testimonials-page',privacy:'legal-page',cookies:'legal-page',terms:'legal-page','delivery-shipping':'legal-page','return-exchange':'legal-page'};
export function publicBodyPage(pathname){const slug=String(pathname||'/').split('/').filter(Boolean)[0]||'index';return Object.hasOwn(pages,slug)?pages[slug]:null;}
export function publicPageStyles(page,slug){
 const base=[...(page.styles||[])];
 // A legacy template may list the same final sheet as the explicit final layer.
 // Keep the final occurrence, preserving cascade order.
 const list=[...base,'cms-bridges.css',
 ...(slug==='index'?['shaneryn-v190-refinements.css']:[]),
 ...(slug==='bespoke'?['shaneryn-v1914-bespoke-borderless.css','occasion-reference.css']:[]),
 ...(['collections','collection'].includes(slug)?['shaneryn-v1815-collection-prices.css']:[]),
 ...(slug==='look'?['shaneryn-v1816-feedback-audit.css']:[]),
 'shaneryn-final-v119.css','shaneryn-feedback-v1195.css','shaneryn-v1196-page-consistency.css',
 ...(slug==='story'?['shaneryn-my-story-v1192.css']:[]),
 ...(['index','accessories','look'].includes(slug)?['shaneryn-catalogue-v1193.css']:[]),
 'shaneryn-mobile-v120.css','shaneryn-mobile-v1202.css','shaneryn-mobile-v1203.css',
 'shaneryn-typography-v1205.css','shaneryn-forms-labels-v1208.css','shaneryn-service-v1210.css','media-loader-v1222.css','client-feedback-v1224.css','home-film-v1225.css','cms-spacing-v12210.css','section-management-v12211.css',...(slug==='contact'?['contact-visual-v1226.css']:[]),'footer-typography-v1228.css',...(slug==='bespoke'?['bespoke-form-v12212.css']:[]),...(['privacy','cookies','terms','delivery-shipping','return-exchange'].includes(slug)?['policy-consistency-v1229.css']:[]),'design-system-v1230.css','design-system-v1231.css'];
 return list.filter((sheet,i)=>list.lastIndexOf(sheet)===i);
}
