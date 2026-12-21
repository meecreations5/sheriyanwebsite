'use client';
import {useEffect} from 'react';
import {onDeliveryRecheck} from '@/lib/delivery-live.mjs';

// Initial HTML is rendered by the server. Recheck ONLY the delivery fragment
// on actual publish/focus/back-navigation events; never reload the page,
// interrupt forms, restart videos or reset scroll position.
export default function DeliveryLive({scope,lookId=''}){
 useEffect(()=>{
  const selectors={shipping:'#delivery-estimates',bespoke:'.sh-bespoke-delivery-note',look:'.sh-delivery-note:not(.sh-bespoke-delivery-note)'};
  const selector=selectors[scope];
  if(!selector)return;
  const query=new URLSearchParams({scope,...(lookId?{id:lookId}:{})});
  return onDeliveryRecheck(async signal=>{
   const current=document.querySelector('.shaneryn-public-site '+selector);
   if(!current)return;
   const response=await fetch('/api/public/delivery?'+query,{cache:'no-store',credentials:'same-origin',signal});
   if(!response.ok||signal.aborted)return;
   const {html}=await response.json();
   if(signal.aborted||typeof html!=='string')return;
   // This fragment is exclusively built by the server's escaped delivery helpers.
   const template=document.createElement('template');template.innerHTML=html;
   const replacement=template.content.firstElementChild;
   const active=document.querySelector('.shaneryn-public-site '+selector);
   if(replacement?.matches(selector)&&active&&active.outerHTML!==replacement.outerHTML)active.replaceWith(replacement);
  });
 },[scope,lookId]);
 return null;
}
