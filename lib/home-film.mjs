// Shared server/admin validation. Only public HTTPS or local media assets.
function mediaUrl(raw,video=false){
 const v=String(raw||'').trim();if(!v||v.length>1800||/[\s<>"'\\]/.test(v))return '';
 let path;try{const u=new URL(v.startsWith('assets/')?'/'+v:v,'https://shaneryn.invalid');if(u.protocol!=='https:'||u.username||u.password||v.startsWith('//')||(!v.startsWith('https://')&&!/^\/?assets\//.test(v)&&!v.startsWith('/optimized/')))return '';path=decodeURIComponent(u.pathname);if(/(?:^|\/)(?:private|requests|reference-images|enquiries)(?:\/|$)/i.test(path))return '';}catch{return ''}
 if(video&&!/\.(mp4|webm)$/i.test(path))return '';
 return v.startsWith('assets/')?'/'+v:v;
}
export function normalizeHomeFilm(value={}){
 const v=value&&typeof value==='object'?value:{};
 return {mode:v.mode==='video'?'video':'image',desktopVideo:mediaUrl(v.desktopVideo,true),mobileVideo:mediaUrl(v.mobileVideo,true),desktopPoster:mediaUrl(v.desktopPoster),mobilePoster:mediaUrl(v.mobilePoster),autoplay:v.autoplay!==false,loop:v.loop!==false,muted:v.muted!==false,controls:v.controls===true};
}
export function homeFilmForViewport(value,mobile=false){const v=normalizeHomeFilm(value);return {video:mobile?v.mobileVideo||v.desktopVideo:v.desktopVideo||v.mobileVideo,poster:mobile?v.mobilePoster||v.desktopPoster:v.desktopPoster||v.mobilePoster};}
export function homeFilmImage(value,legacy,mobile=false){const media=normalizeHomeFilm(value);return homeFilmForViewport(media,mobile).poster||(media.mode==='image'?mediaUrl(legacy):'');}
export function patchHomeFilm($,page){
 if(page.slug!=='index')return;
 const section=$('main #film.film-v58-static').first();if(!section.length)return;
 const media=normalizeHomeFilm(page.homeFilmMedia);section.attr('data-sh-home-film',JSON.stringify(media));
 // Preserve the legacy image as an image-mode fallback only; never paint it behind selected media.
 const background=section.find('.film-v58-still').first();
 const legacy=mediaUrl((background.attr('style')||'').match(/background-image\s*:\s*url\(\s*['"]?([^'";)]+)['"]?\s*\)/i)?.[1]);
 background.attr('data-sh-legacy-film-image',legacy).css('background-image','none');
 const desktop=homeFilmImage(media,legacy,false),mobile=homeFilmImage(media,legacy,true);
 const picture=$('<picture class="sh-home-film-poster" aria-hidden="true">');
 const source=$('<source media="(max-width:720px)">'),img=$('<img alt="" loading="lazy" decoding="async">');
 if(mobile)source.attr('srcset',mobile);if(desktop)img.attr('src',desktop);picture.append(source,img);
 if(!desktop)picture.attr('hidden','hidden');
 background.append(picture);
 section.append('<video class="sh-home-film-video" playsinline webkit-playsinline muted preload="none" aria-hidden="true" hidden></video><button type="button" class="sh-home-film-play" hidden>Play film</button>');
}
