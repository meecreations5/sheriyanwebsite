'use client';
import {firebaseApp} from '@/lib/firebase-client';
import {eventPayload,safePageLocation} from './analytics-events.mjs';
import {readConsent} from '@/lib/consent-preferences';
let instancePromise = null;
let analyticsSDKPromise = null;
function permitted() {
  if (typeof window === 'undefined') return false;
  if(/^\/admin(?:\/|$)/.test(location.pathname)||new URLSearchParams(location.search).has('cmsPreview'))return false;
  try{return readConsent(window.localStorage)?.analytics === true;}catch{return false;}
}
function sdk() { return analyticsSDKPromise ||= import('firebase/analytics'); }
export async function analytics() {
  // Absolutely no Firebase Analytics initialization until explicit opt-in.
  if (!permitted()) return null;
  if (!instancePromise) instancePromise = sdk().then(async module => {
    if (!(await module.isSupported()) || !permitted()) return null;
    const instance = module.initializeAnalytics(firebaseApp,{config:{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:safePageLocation(location.href),page_referrer:safePageLocation(document.referrer)}});
    module.setAnalyticsCollectionEnabled(instance, permitted());
    return instance;
  }).catch(() => null);
  const instance = await instancePromise;
  if(!instance)instancePromise=null;
  return permitted() ? instance : null;
}
export async function recordEvent(name, params={}) {
  const clean=eventPayload(name,params);
  if(typeof window==='undefined')return;
  const pageLocation=safePageLocation(location.href),pageReferrer=safePageLocation(document.referrer);
  const referrer=pageReferrer&&new URL(pageReferrer).origin!==location.origin?new URL(pageReferrer).origin:pageReferrer;
  if (!clean||!permitted()) return;
  const instance = await analytics();
  if (!instance || !permitted()) return;
  const module = await sdk();
  if (permitted()) module.logEvent(instance,name,{...clean,page_location:pageLocation,page_referrer:referrer});
}
export async function applyAnalyticsConsent(approved) {
  if (typeof window === 'undefined') return;
  // If Firebase Analytics was already initialized, immediately stop collection.
  if (instancePromise) {
    const instance = await instancePromise;
    if (instance) (await sdk()).setAnalyticsCollectionEnabled(instance, Boolean(approved) && permitted());
  } else if (approved && permitted()) await analytics();
  if (!approved) {
    // Remove accessible first-party Analytics cookies, not the admin session.
    try {
      for (const piece of document.cookie.split(';')) {
        const name = piece.trim().split('=')[0];
        if (!/^_ga(?:_|$)/.test(name) && name !== '_gid' && name !== '_gat') continue;
        document.cookie = name + '=; Max-Age=0; Path=/; SameSite=Lax';
      }
    } catch {}
  }
}

export async function syncAnalyticsRoute(){if(!instancePromise)return;const instance=await instancePromise;if(instance)(await sdk()).setAnalyticsCollectionEnabled(instance,permitted());}
