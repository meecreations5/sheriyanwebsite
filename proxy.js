import {NextResponse} from 'next/server';
import {publicBodyPage} from './lib/page-presentation.mjs';
export function proxy(request){
 const headers=new Headers(request.headers);
 headers.delete('x-shaneryn-body-page');
 headers.set('x-shaneryn-path',request.nextUrl.pathname);
 const page=publicBodyPage(request.nextUrl.pathname);
 if(page)headers.set('x-shaneryn-body-page',page);
 const response=NextResponse.next({request:{headers}});
 if(request.nextUrl.searchParams.has('cmsPreview')||process.env.SHANERYN_NOINDEX==='1')response.headers.set('X-Robots-Tag','noindex, nofollow');
 return response;
}
export const config={matcher:['/((?!api/|_next/|.*\\.[^/]+$).*)']};
