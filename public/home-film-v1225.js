(()=>{
 const root=document.querySelector('#film[data-sh-home-film]');if(!root||root.dataset.filmBound)return;root.dataset.filmBound='1';
 const video=root.querySelector('.sh-home-film-video'),button=root.querySelector('.sh-home-film-play'),picture=root.querySelector('.sh-home-film-poster');if(!video||!button||!picture)return;
 const background=root.querySelector('.film-v58-still');
 const mobile=matchMedia('(max-width:720px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const valid=(value,film=false)=>{try{const v=String(value||'');if(!v||/[\s<>"'\\]/.test(v)||v.startsWith('//'))return '';const u=new URL(v,location.origin);if(u.protocol!=='https:'&&u.origin!==location.origin||u.username||u.password||(!v.startsWith('https://')&&!/^\/?assets\//.test(v)&&!v.startsWith('/optimized/')))return '';const p=decodeURIComponent(u.pathname);if(/(?:^|\/)(?:private|requests|reference-images|enquiries)(?:\/|$)/i.test(p)||film&&!/\.(mp4|webm)$/i.test(p))return '';return u.href;}catch{return ''}};
 const image=picture.querySelector('img');
 const imageReady=()=>{root.classList.toggle('sh-film-image-ready',!picture.hidden&&image.complete&&image.naturalWidth>0&&!!image.getAttribute('src'));};
 image.addEventListener('load',imageReady);image.addEventListener('error',()=>{root.classList.remove('sh-film-image-ready');});
 let config={};try{config=JSON.parse(root.dataset.shHomeFilm)}catch{}
 let near=false,visible=false,manual=false,userPaused=false,failed=false,current='',disposed=false,playPending=false,attempt=0;
 // Set both reflected properties and attributes before assigning any source (iOS inline playback).
 video.playsInline=true;video.setAttribute('playsinline','');video.setAttribute('webkit-playsinline','');
 const setAutoplay=on=>{video.autoplay=on;if(on)video.setAttribute('autoplay','');else video.removeAttribute('autoplay');};
 const stopPlayback=()=>{attempt++;playPending=false;video.pause();};
 const requestPlay=()=>{if(playPending||!video.paused)return;const token=++attempt;playPending=true;try{Promise.resolve(video.play()).catch(()=>{}).finally(()=>{if(token===attempt){playPending=false;updateButton();}});}catch{playPending=false;updateButton();}};
 const pick=(key)=>valid(config[(mobile.matches?'mobile':'desktop')+key],key==='Video')||valid(config[(mobile.matches?'desktop':'mobile')+key],key==='Video');
 const updateButton=()=>{button.hidden=config.mode!=='video'||!pick('Video')||failed;button.textContent=video.paused?'Play film':'Pause film';};
 const clear=()=>{attempt++;playPending=false;setAutoplay(false);video.pause();video.removeAttribute('src');video.load();video.classList.remove('is-playing');root.classList.remove('sh-film-video-ready');current='';};
 const sync=()=>{if(disposed)return;const src=config.mode==='video'&&root.getAttribute('aria-hidden')!=='true'&&getComputedStyle(root).display!=='none'?pick('Video'):'';const fallback=config.mode!=='video'?valid(background?.dataset.shLegacyFilmImage):'';const desktop=valid(config.desktopPoster)||valid(config.mobilePoster)||fallback;const mobilePoster=valid(config.mobilePoster)||desktop;const img=picture.querySelector('img'),source=picture.querySelector('source');const same=(value,url)=>valid(value)===url;const change=(node,attr,url)=>{if(!node)return;if(url){if(!same(node.getAttribute(attr),url)){root.classList.remove('sh-film-image-ready');node.setAttribute(attr,url);}}else if(node.hasAttribute(attr))node.removeAttribute(attr);};if(desktop){change(source,'srcset',mobilePoster);change(img,'src',desktop);picture.hidden=false;}else{picture.hidden=true;change(source,'srcset','');change(img,'src','');}imageReady();
 if(src!==current&&current){clear();failed=false;manual=false;userPaused=false;}
 video.hidden=!src||failed;video.loop=config.loop!==false;video.controls=config.controls===true;if(video.controls)video.removeAttribute('aria-hidden');else video.setAttribute('aria-hidden','true');video.classList.toggle('has-controls',video.controls);const muted=config.muted!==false||(mobile.matches&&config.autoplay!==false&&!manual);video.defaultMuted=muted;video.muted=muted;if(muted)video.setAttribute('muted','');else video.removeAttribute('muted');
 if(!src||failed){setAutoplay(false);if(current)clear();updateButton();return;}
 const eligible=visible&&!document.hidden&&!userPaused&&(manual||(config.autoplay!==false&&video.muted&&!reduced.matches));
 setAutoplay(eligible&&!manual);
 if((manual||visible||(near&&!navigator.connection?.saveData))&&!current&&(!reduced.matches||manual)){current=src;video.preload=eligible?'auto':'metadata';video.src=src;}
 if(!eligible){stopPlayback();}else if(current){video.preload='auto';requestPlay();}
 updateButton();};
 button.addEventListener('click',()=>{if(!video.paused){manual=false;userPaused=true;setAutoplay(false);stopPlayback();updateButton();return;}manual=true;userPaused=false;near=true;visible=true;sync();});
 // A decoded first frame may be shown even if native autoplay is awaiting permission.
 video.addEventListener('loadeddata',()=>{if(current&&!failed){root.classList.add('sh-film-video-ready');sync();}});
 video.addEventListener('canplay',sync);
 video.addEventListener('playing',()=>{video.classList.add('is-playing');root.classList.add('sh-film-video-ready');updateButton()});video.addEventListener('pause',updateButton);video.addEventListener('ended',()=>{manual=false;updateButton()});video.addEventListener('error',()=>{if(!current)return;failed=true;video.hidden=true;video.classList.remove('is-playing');root.classList.remove('sh-film-video-ready');updateButton()});
 const preload=new IntersectionObserver(entries=>{near=entries[0].isIntersecting;sync()},{rootMargin:'250px 0px'});const playback=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting&&entries[0].intersectionRatio>0;sync()},{threshold:[0,.01,.1,.25]});preload.observe(root);playback.observe(root);
 const onChange=()=>{manual=false;failed=false;sync()};mobile.addEventListener('change',onChange);reduced.addEventListener('change',onChange);document.addEventListener('visibilitychange',sync);window.addEventListener('pageshow',sync);
 const preview=e=>{const next=e.detail||{};if(JSON.stringify(next)===JSON.stringify(config)){sync();return;}config=next;manual=false;userPaused=false;failed=false;sync()};document.addEventListener('shaneryn:home-film-preview',preview);
 const observer=new MutationObserver(()=>{if(root.isConnected)return;disposed=true;preload.disconnect();playback.disconnect();observer.disconnect();mobile.removeEventListener('change',onChange);reduced.removeEventListener('change',onChange);document.removeEventListener('visibilitychange',sync);window.removeEventListener('pageshow',sync);document.removeEventListener('shaneryn:home-film-preview',preview);clear()});observer.observe(document.body,{childList:true,subtree:true});sync();
})();
