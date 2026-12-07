import { NextRequest, NextResponse } from 'next/server';

const isDev = process.env.NODE_ENV === 'development';
const protectedPrefixes = ['/profile', '/dashboard'];

function buildCsp(nonce: string) {
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    'img-src \'self\' data: blob: https://interconblobstorage.blob.core.windows.net',
    "font-src 'self' data:",
    `connect-src 'self'${isDev ? ' ws:' : ''}`,
    'frame-ancestors https://sanea.dev',
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join('; ');
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only checks that a session cookie exists; the API validates it on every request.
  const needsSession = protectedPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (needsSession && !request.cookies.has('access_token')) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  const nonce = btoa(crypto.randomUUID());
  const csp = buildCsp(nonce);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-nonce', nonce);
  requestHeaders.set('Content-Security-Policy', csp);

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set('Content-Security-Policy', csp);

  return response;
}

export const config = {
  matcher: ['/((?!api|uploads|_next/static|_next/image|assets|favicon.ico).*)'],
};
