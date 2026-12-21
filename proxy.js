import {NextResponse} from 'next/server';
import {publicBodyPage} from './lib/page-presentation.mjs';
export function proxy(request){
 const headers=new Headers(request.headers);
 headers.delete('x-shaneryn-body-page');
 headers.set('x-shaneryn-path',request.nextUrl.pathname);
 const page=publicBodyPage(request.nextUrl.pathname);
 if(page)headers.set('x-shaneryn-body-page',page);
 const response=NextResponse.next({request:{headers}});
 // Dynamic delivery pages must never be served from a browser or CDN cache.
 if(/^\/(?:delivery-shipping|bespoke|look(?:\/[^/]+)?)(?:\/)?$/.test(request.nextUrl.pathname)){
  response.headers.set('Cache-Control','private, no-store, max-age=0, must-revalidate');
  response.headers.set('CDN-Cache-Control','no-store');
  response.headers.set('Vercel-CDN-Cache-Control','no-store');
 }
 if(request.nextUrl.searchParams.has('cmsPreview')||process.env.SHANERYN_NOINDEX==='1')response.headers.set('X-Robots-Tag','noindex, nofollow');
 return response;
}
export const config={matcher:['/((?!api/|_next/|.*\\.[^/]+$).*)']};
