// One published gallery source for initial HTML and interactive detail viewer.
export function lookGallery(product={}){
 const srcOf=value=>{const s=String(value||'').trim();return /^https:\/\//i.test(s)||/^\/(?!\/)/.test(s)?s:/^assets\//.test(s)?'/'+s:'';};
 const supplied=Array.isArray(product.gallery)?product.gallery:[];
 const entries=supplied.map(i=>({src:srcOf(i?.src),alt:i?.alt||'Product photograph'})).filter(i=>i.src);
 const candidates=entries.length?entries:[{src:srcOf(product.img||product.catalogueImg),alt:'Front view'},{src:srcOf(product.catalogueImg||product.img),alt:'Alternate view'}];
 const seen=new Set();return candidates.filter(i=>i.src&&!seen.has(i.src)&&seen.add(i.src));
}
export function patchInitialLookMedia($,product){
 const images=lookGallery(product);const first=images[0];
 const gallery=$('#ld-gallery');gallery.empty();
 if(first)gallery.append($('<figure class="ld-media-tile">').append($('<img>').attr({src:first.src,alt:product.title||first.alt,fetchpriority:'high'}).attr('style','display:block;width:100%;height:auto')));
 for(const id of ['#detail-image','#detail-crop','#detail-thumb-full','#detail-thumb-crop','#ld-zoom-image']){
 const el=$(id);el.removeAttr('srcset').removeAttr('sizes').removeAttr('data-sh-original-src');if(first)el.attr('src',first.src).attr('alt',product.title||first.alt);else el.removeAttr('src');}
}
