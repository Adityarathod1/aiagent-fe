import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Check if trying to access admin panel
  if (request.nextUrl.pathname.startsWith('/admin')) {
    const authCookie = request.cookies.get('auth_token');
    
    // If no auth cookie is present, redirect to login page
    if (!authCookie || authCookie.value !== 'authenticated') {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }
  }

  // Redirect root to dashboard or login
  if (request.nextUrl.pathname === '/') {
    const authCookie = request.cookies.get('auth_token');
    if (authCookie && authCookie.value === 'authenticated') {
      const url = request.nextUrl.clone();
      url.pathname = '/admin/dashboard';
      return NextResponse.redirect(url);
    } else {
      const url = request.nextUrl.clone();
      url.pathname = '/login';
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

// Apply middleware only to relevant paths
export const config = {
  matcher: ['/', '/admin/:path*'],
};
