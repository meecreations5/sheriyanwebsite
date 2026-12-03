// Only action labels; do not rewrite editorial text, URLs, user input or CMS data.
export const ARROW_MARK=/\u2197[\ufe0e\ufe0f]?/g;
export const ARROW_SVG='<svg class="sh-action-arrow" aria-hidden="true" focusable="false" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 12 4M5 4h7v7"/></svg>';
const escape=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
export function applyActionArrows($){
 $('a,button').each((_,el)=>{
  $(el).find('*').add(el).contents().each((_,node)=>{
   if(node.type!=='text'||!node.data.includes('\u2197')||$(node.parent).closest('svg,script,style,textarea,select').length)return;
   const parts=node.data.split(ARROW_MARK);if(parts.length<2)return;
   $(node).replaceWith(parts.map(escape).join(ARROW_SVG));
  });
 });
}
