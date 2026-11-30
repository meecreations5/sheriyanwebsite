// Stable field IDs were used in the original V1.19.4 cards. Do not overwrite
// the existing CMS patches or allow a reset of the page seed to drop them.
export const stylingServices=Object.freeze([
 ['color-analysis','Color Analysis','Shaneryn6838.webp'],
 ['personal-styling','Personal Styling','Shaneryn6594.webp'],
 ['occasion-styling','Occasion Styling','Shaneryn6713.webp'],
]);
const safeImage=value=>{const s=String(value??'').trim();return /^(https:\/\/[^/]|\/(?!\/)|assets\/)/i.test(s)&&!/[<>\r\n]/.test(s)?s:''};
export function stylingServiceMedia(patches,slug,name,asset){
 const prefix='f1194-styling-'+slug;
 const patch=patches||{};
 const visibility=patch[prefix+'-visible'];
 const image=patch[prefix+'-image']||patch[prefix+'-photo'];
 const alt=patch[prefix+'-alt'];
 const fallback='/assets/brand/'+asset;
 return {prefix,visible:visibility?.visible!==false&&visibility?.value!==false,
  photoVisible:image?.visible!==false,
  source:safeImage(image?.value)||fallback,fallback,
  alt:alt?.visible===false?'':String(alt?.value??name)};
}
