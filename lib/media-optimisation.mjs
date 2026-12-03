// Allow only SHANERYN public media objects; never proxy customer reference images.
export function optimisableStorageUrl(value){
 try{const u=new URL(value);return u.protocol==='https:'&&u.hostname==='firebasestorage.googleapis.com'&&!u.port&&/^\/v0\/b\/shanerynwesbite\.firebasestorage\.app\/o\/media%2F[^/]+\.(?:jpe?g|png|webp|avif)$/i.test(u.pathname)&&u.searchParams.get('alt')==='media';}catch{return false;}
}
export function responsiveSources(source,manifest={},remote=false){
 const path=String(source||'').replace(/^assets\//,'/assets/');
 if(Object.hasOwn(manifest,path))return manifest[path].variants.map(v=>`${v.src} ${v.width}w`).join(', ');
 if(remote&&optimisableStorageUrl(path))return [640,960,1440].map(w=>`/_next/image?url=${encodeURIComponent(path)}&w=${w}&q=85 ${w}w`).join(', ');
 return '';
}
export function mediaPreview(source,previews={},remote=false){const path=String(source||'').replace(/^assets\//,'/assets/');if(Object.hasOwn(previews,path))return previews[path];return remote&&optimisableStorageUrl(path)?`/_next/image?url=${encodeURIComponent(path)}&w=32&q=75`:'';}
export function mediaThumbnail(source,remote=false){return remote&&optimisableStorageUrl(source)?`/_next/image?url=${encodeURIComponent(source)}&w=256&q=75`:source;}
