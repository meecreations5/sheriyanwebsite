// Event-driven freshness. No interval, navigation or router refresh.
// A successful publish wakes other same-origin tabs/preview frames.
export const DELIVERY_PUBLISHED_KEY='shaneryn:delivery-published-v1';
let sequence=0;
export function notifyDeliveryPublished(target=typeof window!=='undefined'?window:null){
 try{target?.localStorage.setItem(DELIVERY_PUBLISHED_KEY,Date.now()+':'+(++sequence)+':'+Math.random());}catch{/* private browsing can disable storage */}
}
// Coalesce focus, visibility and publish bursts into one read. If an update
// arrives during a request, read once more after it finishes, not in a loop.
export function onDeliveryRecheck(refresh,{target=window,doc=document,delay=120}={}){
 let timer=null,busy=false,queued=false,stopped=false,controller=null;
 const schedule=()=>{
  if(stopped)return;
  if(busy){queued=true;return;}
  if(timer!==null)return;
  timer=target.setTimeout(async()=>{
   timer=null;if(stopped)return;busy=true;controller=new AbortController();
   try{await refresh(controller.signal);}catch{/* next actual event may retry */}
   finally{controller=null;busy=false;if(queued&&!stopped){queued=false;schedule();}}
  },delay);
 };
 const onStorage=e=>{if(e.key===DELIVERY_PUBLISHED_KEY&&e.newValue!==null)schedule();};
 const onFocus=()=>{if(doc.visibilityState!=='hidden')schedule();};
 const onPageShow=e=>{if(e.persisted)schedule();};
 target.addEventListener('storage',onStorage);
 target.addEventListener('focus',onFocus);
 target.addEventListener('pageshow',onPageShow);
 doc.addEventListener('visibilitychange',onFocus);
 return ()=>{
  stopped=true;queued=false;
  if(timer!==null)target.clearTimeout(timer);
  controller?.abort();
  target.removeEventListener('storage',onStorage);
  target.removeEventListener('focus',onFocus);
  target.removeEventListener('pageshow',onPageShow);
  doc.removeEventListener('visibilitychange',onFocus);
 };
}
