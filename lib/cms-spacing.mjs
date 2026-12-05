// Shared server/preview layout policy. Only CMS-owned editorial copy is eligible.
// Do not sweep arbitrary empty containers: galleries, controls and live regions
// may be populated by legacy scripts after the initial server render.
export const EMPTY='data-sh-cms-empty';
const CANDIDATE='data-sh-cms-spacing-candidate';
const COPY='data-sh-cms-copy';
const FALLBACK='data-sh-cms-heading-fallback';
const textTags=new Set(['h1','h2','h3','h4','h5','h6','p','span','em','strong','small','figcaption','blockquote','li','a','div']);
const protectedTags=new Set(['button','input','textarea','select','option','label','form','fieldset','legend','summary','details','img','picture','video','audio','iframe','canvas','object','embed','svg','table','ul','ol','nav','section','main','script','style','hr','figure']);
const tag=n=>(n?.tagName||n?.name||'').toLowerCase();
const children=n=>Array.from(n?.childNodes||n?.children||[]);
const parent=n=>n?.parentElement||n?.parent||null;
const isText=n=>n?.nodeType===3||n?.type==='text';
const isElement=n=>n?.nodeType===1||['tag','script','style'].includes(n?.type);
export const hasText=v=>String(v??'').replace(/[\s\u00a0\u200b-\u200d\ufeff]/gu,'').length>0;
const attr=(n,k)=>n?.getAttribute?n.getAttribute(k):n?.attribs?.[k]??null;
const has=(n,k)=>attr(n,k)!==null;
const set=(n,k,v)=>{if(n.setAttribute)n.setAttribute(k,v);else (n.attribs??={})[k]=v;};
const unset=(n,k)=>{if(n.removeAttribute)n.removeAttribute(k);else if(n.attribs)delete n.attribs[k];};
const hidden=n=>has(n,'hidden')||attr(n,'aria-hidden')==='true'||/(?:^|;)\s*display\s*:\s*none\b/i.test(attr(n,'style')||'');
const decorativeArrow=n=>tag(n)==='svg'&&attr(n,'aria-hidden')==='true'&&/(?:^|\s)sh-action-arrow(?:\s|$)/.test(attr(n,'class')||'');
function protectedNode(n){
 if(!isElement(n)||decorativeArrow(n))return false;
 return protectedTags.has(tag(n))||has(n,'aria-live')||has(n,'contenteditable')||has(n,'data-cms-background')||has(n,'data-sh-server-hero')||has(n,'tabindex')||/^(status|alert|log|timer|progressbar|button|dialog|group)$/i.test(attr(n,'role')||'')||/(?:background(?:-image)?\s*:.*url\(|--sh-hero-)/i.test(attr(n,'style')||'')||children(n).some(protectedNode);
}
function meaningful(n){
 if(isText(n))return hasText(n.data??n.nodeValue);
 if(!isElement(n)||hidden(n)||decorativeArrow(n)||tag(n)==='br')return false;
 if(protectedTags.has(tag(n))||has(n,'aria-label'))return true;
 return children(n).some(meaningful);
}
function eligible(n){return textTags.has(tag(n))&&!has(n,FALLBACK)&&!protectedNode(n)&&!has(n,'aria-label')&&(!['div','a'].includes(tag(n))||has(n,'data-cms-text-refs')||has(n,COPY)||has(n,'data-sh-feedback-key')||has(n,'data-sh-cms-spacing-group'));}
function ids(n){return ['data-cms-text-refs','data-cms-visibility','data-cms-src','data-cms-background'].flatMap(k=>String(attr(n,k)||'').split(/\s+/).filter(Boolean));}
export function affectedPatchIds(patches={}){return new Set(Object.entries(patches).filter(([,p])=>p&&typeof p==='object'&&(p.visible===false||p.value===false||typeof p.value==='string'&&!hasText(p.value))).map(([id])=>id));}
const source=n=>has(n,COPY)||has(n,'data-sh-feedback-key')||has(n,'data-sh-cms-spacing-group');
// Nodes are provided in document order. This works with Cheerio nodes and native DOM.
export function reconcileSpacing(nodes,patches={}){
 const affected=affectedPatchIds(patches),candidates=new Set();
 for(const n of nodes){
  if(has(n,CANDIDATE))candidates.add(n);
  if(!source(n)&&!ids(n).some(id=>affected.has(id)))continue;
  for(let cur=n;cur&&textTags.has(tag(cur));cur=parent(cur)){
   if(eligible(cur))candidates.add(cur);
   // Walk only inline/text wrappers, never promote arbitrary layout containers.
   if(tag(cur)==='div'&&!has(cur,'data-sh-cms-spacing-group')&&!has(cur,'data-cms-text-refs')&&!has(cur,COPY))break;
  }
 }
 for(const n of candidates){
  if(!eligible(n)){unset(n,EMPTY);unset(n,CANDIDATE);continue;}
  set(n,CANDIDATE,'true');
  if(children(n).some(meaningful))unset(n,EMPTY);else set(n,EMPTY,'true');
  // A multi-line heading with a cleared first/last line must not keep a blank line.
  if(/^h[1-6]$/.test(tag(n))){const c=children(n);for(let i=0;i<c.length;i++){if(tag(c[i])!=='br')continue;const left=c.slice(0,i).reverse(),right=c.slice(i+1);const segment=a=>{const index=a.findIndex(x=>tag(x)==='br');return (index<0?a:a.slice(0,index)).some(meaningful);};if(!segment(left)||!segment(right))set(c[i],EMPTY,'true');else unset(c[i],EMPTY);}}
 }
 return candidates;
}
const policyNames={privacy:'Privacy Policy',cookies:'Cookie Policy',terms:'Terms & Conditions','delivery-shipping':'Delivery & Shipping','return-exchange':'Return & Exchange'};
function fallbackNeeded(headings){const normal=headings.filter(n=>!has(n,FALLBACK));const collapsed=normal.some(n=>has(n,EMPTY));return collapsed&&!normal.some(n=>{for(let cur=n;cur;cur=parent(cur)){if(hidden(cur)||has(cur,EMPTY))return false;if(tag(cur)==='main')break;}return children(n).some(meaningful);});}
export function applyCmsSpacing($,page,policySlug){
 const main=$('main').first();
 if(policySlug)main.find('h1,h2,h3,p,a').attr(COPY,'policy');
 $('.sh1228-footer-links p,.sh1228-footer-links a,.footer-bottom > span').attr(COPY,'footer');
 // Known text-only wrapper groups. Media grids and interactive panels are not opted in.
 $('.ep-section-row,.v119-quote-inner').attr('data-sh-cms-spacing-group','true');
 reconcileSpacing($('*').toArray(),page.patches||{});
 if(main.length){const title=policyNames[policySlug]||String(page.name||page.title||'SHANERYN').trim()||'SHANERYN';main.attr('data-sh-cms-page-heading',title);
  if(fallbackNeeded(main.find('h1').toArray()))main.prepend($('<h1>').attr(FALLBACK,'true').text(title));}
}
export function refreshCmsPreviewSpacing(root,patches={}){
 if(!root)return;
 reconcileSpacing(root.querySelectorAll('*'),patches);
 const main=root.querySelector('main[data-sh-cms-page-heading]');if(!main)return;
 const need=fallbackNeeded(Array.from(main.querySelectorAll('h1')));
 let fallback=main.querySelector('['+FALLBACK+']');
 if(need&&!fallback){fallback=main.ownerDocument.createElement('h1');fallback.setAttribute(FALLBACK,'true');fallback.textContent=main.getAttribute('data-sh-cms-page-heading');main.prepend(fallback);}
 if(fallback)fallback.hidden=!need;
}
