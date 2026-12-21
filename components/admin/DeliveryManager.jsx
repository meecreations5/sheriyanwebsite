'use client';
import {useEffect,useState} from 'react';
import {notifyDeliveryPublished} from '@/lib/delivery-live.mjs';
import {DELIVERY_PROFILES,deliveryDefaults,parseDeliveryDays,deliveryEstimate} from '@/lib/delivery-estimates.mjs';

// Reuse the Content Control revision API: one authoritative settings record,
// optimistic concurrency, historical revisions, and existing admin permissions.
async function call(body){
 const response=await fetch('/api/admin/content-control',{cache:'no-store',credentials:'same-origin',...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
 const data=await response.json();
 if(!response.ok)throw Error(data.error||'Unable to manage delivery timelines.');
 return data;
}

export default function DeliveryManager({onlyBespoke=false}){
 const [published,setPublished]=useState(null),[draft,setDraft]=useState({}),[status,setStatus]=useState(''),[busy,setBusy]=useState(false);
 const keys=onlyBespoke?['bespoke','bridal']:Object.keys(DELIVERY_PROFILES);
 function accept(data){setPublished(data);setDraft(deliveryDefaults(data.values));}
 async function reload(){setBusy(true);setStatus('');try{accept(await call());}catch(e){setStatus(e.message);}finally{setBusy(false);}}
 useEffect(()=>{let alive=true;call().then(data=>{if(alive)accept(data);}).catch(e=>{if(alive)setStatus(e.message);});return()=>{alive=false}},[]);
 const baseline=deliveryDefaults(published?.values);
 const dirty=keys.some(k=>draft[DELIVERY_PROFILES[k].key]!==baseline[DELIVERY_PROFILES[k].key]);
 const invalid=keys.some(k=>!parseDeliveryDays(draft[DELIVERY_PROFILES[k].key]));
 const change=(key,value)=>setDraft(old=>({...old,[key]:value}));
 async function publish(){
  if(!published||invalid||!dirty)return;
  setBusy(true);setStatus('');
  try{
   // Merge just the timeline fields into the complete versioned content registry.
   // Other CMS fields and other delivery categories are not replaced by defaults.
   const values={...published.values};
   for(const k of keys){const p=DELIVERY_PROFILES[k];if(draft[p.key]===baseline[p.key])continue;const parsed=parseDeliveryDays(draft[p.key]);if(!parsed)throw Error('Invalid delivery range.');values[p.key]=parsed.text;}
   const updated=await call({action:'publish',version:published.version,values});
   accept(updated);notifyDeliveryPublished();setStatus('Delivery timelines published. The website uses the latest values.');
  }catch(e){setStatus(e.message);}finally{setBusy(false);}
 }
 const title=onlyBespoke?'Bespoke & Bridal delivery timelines':'Delivery & Shipping';
 return <>{!onlyBespoke&&<div className="admin-header"><div><p className="admin-tagline">DELIVERY SETTINGS</p><h1>{title}</h1><p className="admin-subtitle">Manage suggested delivery estimates across the website. Individual looks can override these estimates in Products & Looks.</p></div></div>}
 <section className="admin-card" style={{marginBottom:18}}>
  {onlyBespoke&&<h2>{title}</h2>}
  <p className="admin-note">Days from order confirmation. These values appear on Delivery & Shipping and on applicable looks{onlyBespoke?' and the Bespoke page':'. Bespoke and Bridal are also displayed on the Bespoke page'}.</p>
  {status&&<p className="admin-status" role="status">{status}</p>}
  {published?<><div className="admin-grid-2">{keys.map(k=>{const p=DELIVERY_PROFILES[k],parsed=parseDeliveryDays(draft[p.key]);return <div className="admin-editor-field" key={k}>
   <label className="admin-field"><span>{p.label} (days)</span><input className="admin-input" value={draft[p.key]??''} onChange={e=>change(p.key,e.target.value)} maxLength={11} placeholder={p.days} aria-invalid={!parsed} disabled={busy}/></label>
   <p className="admin-note">Suggested: {p.days} days</p>
   {parsed?<p className="admin-note">Website preview: {deliveryEstimate(k,draft)}</p>:<p className="admin-status error" role="alert">Enter 1–365 days, e.g. {p.days}.</p>}
   <button className="admin-btn secondary sm" type="button" disabled={busy||draft[p.key]===p.days} onClick={()=>change(p.key,p.days)}>Use suggested timeline</button>
  </div>})}</div>
  <div className="admin-flex" style={{marginTop:14}}><button type="button" className="admin-btn" disabled={busy||!dirty||invalid} onClick={publish}>{busy?'Publishing…':'Publish delivery timelines'}</button><button type="button" className="admin-btn secondary" disabled={busy||!dirty} onClick={()=>setDraft(baseline)}>Discard changes</button><button type="button" className="admin-btn neutral" disabled={busy} onClick={()=>{if(!dirty||confirm('Discard unsaved delivery changes?'))reload()}}>Reload</button></div>
  {onlyBespoke&&<p className="admin-note">Publish delivery timelines separately from other Bespoke page edits.</p>}
  </>:<p className="admin-note">{status?'Delivery settings unavailable.':'Loading delivery timelines…'} {status&&<button className="admin-btn secondary sm" type="button" disabled={busy} onClick={reload}>Retry</button>}</p>}
 </section></>;
}
