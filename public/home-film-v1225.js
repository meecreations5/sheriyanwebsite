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
 let near=false,visible=false,manual=false,userPaused=false,failed=false,current='',disposed=false;
 const pick=(key)=>valid(config[(mobile.matches?'mobile':'desktop')+key],key==='Video')||valid(config[(mobile.matches?'desktop':'mobile')+key],key==='Video');
 const updateButton=()=>{button.hidden=config.mode!=='video'||!pick('Video')||failed;button.textContent=video.paused?'Play film':'Pause film';};
 const clear=()=>{video.pause();video.removeAttribute('src');video.load();video.classList.remove('is-playing');root.classList.remove('sh-film-video-ready');current='';};
 const sync=()=>{if(disposed)return;const src=config.mode==='video'&&root.getAttribute('aria-hidden')!=='true'&&getComputedStyle(root).display!=='none'?pick('Video'):'';const fallback=config.mode!=='video'?valid(background?.dataset.shLegacyFilmImage):'';const desktop=valid(config.desktopPoster)||valid(config.mobilePoster)||fallback;const mobilePoster=valid(config.mobilePoster)||desktop;const img=picture.querySelector('img'),source=picture.querySelector('source');const same=(value,url)=>valid(value)===url;const change=(node,attr,url)=>{if(!node)return;if(url){if(!same(node.getAttribute(attr),url)){root.classList.remove('sh-film-image-ready');node.setAttribute(attr,url);}}else if(node.hasAttribute(attr))node.removeAttribute(attr);};if(desktop){change(source,'srcset',mobilePoster);change(img,'src',desktop);picture.hidden=false;}else{picture.hidden=true;change(source,'srcset','');change(img,'src','');}imageReady();
 if(src!==current&&current){clear();failed=false;manual=false;userPaused=false;}
 video.hidden=!src||failed;video.loop=config.loop!==false;video.controls=config.controls===true;if(video.controls)video.removeAttribute('aria-hidden');else video.setAttribute('aria-hidden','true');video.classList.toggle('has-controls',video.controls);video.muted=config.muted!==false;video.defaultMuted=video.muted;
 if(!src||failed){if(current)clear();updateButton();return;}
 if((manual||visible||(near&&!navigator.connection?.saveData))&&!current&&(!reduced.matches||manual)){current=src;video.src=src;video.preload='metadata';}
 if(!visible||document.hidden||(!manual&&(reduced.matches||config.autoplay===false||!video.muted))){video.pause();}else if(current&&!userPaused&&(manual||(config.autoplay!==false&&video.muted&&!reduced.matches))){video.play().catch(()=>{updateButton()});}
 updateButton();};
 button.addEventListener('click',()=>{if(!video.paused){manual=false;userPaused=true;video.pause();updateButton();return;}manual=true;userPaused=false;near=true;visible=true;sync();});
 video.addEventListener('playing',()=>{video.classList.add('is-playing');root.classList.add('sh-film-video-ready');updateButton()});video.addEventListener('pause',updateButton);video.addEventListener('ended',()=>{manual=false;updateButton()});video.addEventListener('error',()=>{if(!current)return;failed=true;video.hidden=true;video.classList.remove('is-playing');root.classList.remove('sh-film-video-ready');updateButton()});
 const preload=new IntersectionObserver(entries=>{near=entries[0].isIntersecting;sync()},{rootMargin:'250px 0px'});const playback=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting&&entries[0].intersectionRatio>=.25;sync()},{threshold:[0,.25]});preload.observe(root);playback.observe(root);
 const onChange=()=>{manual=false;failed=false;sync()};mobile.addEventListener('change',onChange);reduced.addEventListener('change',onChange);document.addEventListener('visibilitychange',sync);
 const preview=e=>{const next=e.detail||{};if(JSON.stringify(next)===JSON.stringify(config)){sync();return;}config=next;manual=false;userPaused=false;failed=false;sync()};document.addEventListener('shaneryn:home-film-preview',preview);
 const observer=new MutationObserver(()=>{if(root.isConnected)return;disposed=true;preload.disconnect();playback.disconnect();observer.disconnect();mobile.removeEventListener('change',onChange);reduced.removeEventListener('change',onChange);document.removeEventListener('visibilitychange',sync);document.removeEventListener('shaneryn:home-film-preview',preview);clear()});observer.observe(document.body,{childList:true,subtree:true});sync();
})();
