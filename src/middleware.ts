import { NextRequest, NextResponse } from 'next/server';

// Only checks that a session cookie exists; the API validates it on every request.
export function middleware(request: NextRequest) {
  if (!request.cookies.has('access_token')) {
    const loginUrl = new URL('/auth/login', request.url);

    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/profile/:path*', '/settings/:path*', '/dashboard/:path*'],
};
