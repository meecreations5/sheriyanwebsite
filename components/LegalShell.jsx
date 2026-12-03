import {feedbackContactLinks} from '@/lib/client-feedback-v1224.mjs';
import Link from 'next/link';
export default function LegalShell({eyebrow,title,children,content={},settings={}}){
 const copy=(k,d)=>typeof content[k]==='string'?content[k]:d;
 return <div className="sh-legal-page"><link rel="stylesheet" href="/shaneryn-typography-v1205.css?v=1207"/><header className="sh-legal-header"><Link href="/" aria-label="SHANERYN homepage"><img src="/assets/brand/shaneryn-wordmark-light.png" alt="SHANERYN" width="155" height="42"/></Link><nav aria-label="Site navigation"><Link href="/collections">{copy("legalCollections","Collections")}</Link><Link href="/contact">{copy("legalContact","Contact")}</Link></nav></header>
 <main className="sh-legal-main"><p className="sh-legal-eyebrow">{eyebrow}</p><h1>{title}</h1>{children}</main>
 <footer className="sh-legal-bottom"><Link href="/privacy">{copy("footerPrivacy","Privacy")}</Link><Link href="/cookies">{copy("footerCookies","Cookies")}</Link><Link href="/terms">{copy("footerTerms","Terms")}</Link><button type="button" data-sh-cookie-preferences>{copy("footerPreferences","Cookie preferences")}</button>{feedbackContactLinks(settings).map(item=><a key={item.key} href={item.href}>{item.label}</a>)}</footer></div>
}
