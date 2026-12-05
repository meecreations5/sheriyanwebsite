import {typographyTokens} from '@/lib/footer-typography-v1228.mjs';
import {loadSettings} from '@/lib/cms-data';
import {headers} from 'next/headers';
import {Cormorant_Garamond, Lato} from 'next/font/google';
import Script from 'next/script';
import CookieConsent from '@/components/CookieConsent';
import PWAClient from '@/components/PWAClient';
import {publicSiteOrigin} from '@/lib/seo-utils';
const headingFont = Cormorant_Garamond({subsets:['latin'],weight:['400','500'],style:['normal','italic'],display:'swap',variable:'--sh-heading-font'});
const bodyFont = Lato({subsets:['latin'],weight:['300','400','700'],style:['normal'],display:'swap',variable:'--sh-body-font'});
const origin = publicSiteOrigin();
export const metadata = {
  ...(origin ? {metadataBase: new URL(origin)} : {}),
  title: {default:'SHANERYN',template:'%s | SHANERYN'},
  description: 'SHANERYN luxury fashion, collections and bespoke couture.',
  icons: {icon:'/favicon-64.png',apple:'/favicon.png'},
  ...(process.env.GOOGLE_SITE_VERIFICATION?{verification:{google:process.env.GOOGLE_SITE_VERIFICATION}}:{}),
  applicationName:'SHANERYN',
  appleWebApp:{capable:true,title:'SHANERYN',statusBarStyle:'black-translucent'},
};
export const viewport={width:'device-width',initialScale:1,viewportFit:'cover',themeColor:'#19141d'};
export default async function RootLayout({children}) {
  const requestHeaders=await headers();
  const bodyPage=requestHeaders.get('x-shaneryn-body-page')||undefined;
  const content=requestHeaders.get('x-shaneryn-path')?.startsWith('/admin')?{}:await loadSettings().then(s=>s.contentControl?.values||{}).catch(()=>({}));
  return <html lang="en" data-color-mode="inverse" className={`${headingFont.variable} ${bodyFont.variable}`}><head><base href="/"/><link rel="stylesheet" href="/shaneryn-pwa-privacy-v1198.css?v=1228"/></head><body style={typographyTokens(content)} className="theme-white" data-page={bodyPage} suppressHydrationWarning>{children}<CookieConsent content={content}/><PWAClient/><Script src="/footer-v1228.js" strategy="afterInteractive"/><Script src="/cms-menu-controller.js" strategy="beforeInteractive" /></body></html>;
}
