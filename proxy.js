import {NextResponse} from 'next/server';
import {publicBodyPage} from './lib/page-presentation.mjs';
export function proxy(request){
 const headers=new Headers(request.headers);
 headers.delete('x-shaneryn-body-page');
 const page=publicBodyPage(request.nextUrl.pathname);
 if(page)headers.set('x-shaneryn-body-page',page);
 return NextResponse.next({request:{headers}});
}
export const config={matcher:['/((?!api/|_next/|.*\\.[^/]+$).*)']};
