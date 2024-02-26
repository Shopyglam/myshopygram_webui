import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  return NextResponse.redirect(new URL('/', request.url))
}
 
// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/myaccount/aboutus:path*', '/myaccount/contactus:path*'],
}


//     Ref. - Bellow link
// https://nextjs.org/docs/app/building-your-application/routing/middleware