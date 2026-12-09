import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const js=fs.readFileSync('public/home-film-v1225.js','utf8');
function element(){const attrs=new Map(),events=new Map(),classes=new Set();return {attrs,events,hidden:false,classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),toggle:(k,b)=>b?classes.add(k):classes.delete(k),contains:k=>classes.has(k)},setAttribute:(k,v)=>attrs.set(k,v),getAttribute:k=>attrs.get(k)||null,hasAttribute:k=>attrs.has(k),removeAttribute:k=>attrs.delete(k),addEventListener:(k,f)=>events.set(k,f),emit:k=>events.get(k)?.()};}
function run(config,{mobile=true,reduced=false}={}){
 const video=Object.assign(element(),{paused:true,playCalls:0,play(){this.playCalls++;this.paused=false;this.emit('playing');return Promise.resolve()},pause(){this.paused=true;this.emit('pause')},load(){}});
 const button=element(),image=element(),source=element(),picture=element();picture.querySelector=k=>k==='img'?image:source;const root=Object.assign(element(),{dataset:{shHomeFilm:JSON.stringify(config)},isConnected:true,querySelector:k=>({'.sh-home-film-video':video,'.sh-home-film-play':button,'.sh-home-film-poster':picture,'.film-v58-still':{dataset:{}}}[k])});const observers=[];
 const doc={querySelector:()=>root,hidden:false,body:{},addEventListener(){},removeEventListener(){}};
 vm.runInNewContext(js,{URL,location:{origin:'https://test.invalid'},document:doc,window:{addEventListener(){},removeEventListener(){}},matchMedia:q=>({matches:q.includes('720')?mobile:reduced,addEventListener(){},removeEventListener(){}}),navigator:{connection:{}},getComputedStyle:()=>({display:'flex'}),IntersectionObserver:class{constructor(cb){observers.push(cb)}observe(){}disconnect(){}},MutationObserver:class{observe(){}disconnect(){}}});
 const visible=b=>observers[1]([{isIntersecting:b,intersectionRatio:b?.1:0}]);return {video,button,visible,root};
}
const cfg={mode:'video',desktopVideo:'/assets/film/a.mp4',autoplay:true,muted:false};
const m=run(cfg);assert.equal(m.video.src,undefined);m.visible(true);assert.equal(m.video.autoplay,true);assert.equal(m.video.muted,true);assert.equal(m.video.playsInline,true);assert.equal(m.video.src,'https://test.invalid/assets/film/a.mp4');assert.equal(m.video.playCalls,1);await Promise.resolve();await Promise.resolve();await Promise.resolve();m.button.emit('click');assert.equal(m.video.paused,true);assert.equal(m.video.autoplay,false);m.visible(false);m.visible(true);assert.equal(m.video.paused,true);m.button.emit('click');assert.equal(m.video.paused,false);m.visible(false);assert.equal(m.video.paused,true);assert.equal(m.video.autoplay,false);
for(const [c,options] of [[cfg,{mobile:false}],[cfg,{reduced:true}],[{...cfg,autoplay:false},{}],[{mode:'image'},{}]]){const v=run(c,options);v.visible(true);assert.equal(v.video.playCalls,0);assert.equal(v.video.autoplay,false);}
console.log('PASS V1.23.8.3 mocked playback: mobile mute/inline/autoplay, manual pause/resume, offscreen pause, desktop sound policy, reduced motion, CMS autoplay opt-out and image mode');
