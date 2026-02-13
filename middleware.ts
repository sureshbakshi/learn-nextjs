import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Example 1: Simple authentication check
  if (pathname.startsWith('/protected')) {
    const token = request.cookies.get('auth-token')?.value;
    
    if (!token) {
      // Redirect to login if no token
      const loginUrl = new URL('/auth/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }
  }
  
  // Example 2: A/B Testing
  if (pathname === '/') {
    const variant = request.cookies.get('ab-test-variant')?.value;
    
    if (!variant) {
      // Randomly assign A/B test variant
      const newVariant = Math.random() > 0.5 ? 'A' : 'B';
      const response = NextResponse.next();
      response.cookies.set('ab-test-variant', newVariant, {
        maxAge: 60 * 60 * 24 * 30, // 30 days
      });
      
      // Add custom header for analytics
      response.headers.set('X-AB-Test-Variant', newVariant);
      return response;
    }
  }
  
  // Example 3: Geolocation-based routing (Vercel-specific)
  if (pathname.startsWith('/api/geo')) {

    // Note: request.geo is only available on Vercel Edge Runtime
    // For demonstration purposes, we'll use a fallback
    const country = (request as any).geo?.country || 'US';
    const response = NextResponse.next();
    response.headers.set('X-User-Country', country);
    return response;
  }
  
  // Example 4: Rate limiting simulation
  if (pathname.startsWith('/api/')) {
    // Note: request.ip is only available on Vercel Edge Runtime
    // For demonstration purposes, we'll use headers or fallback
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown';
    const response = NextResponse.next();
    response.headers.set('X-Rate-Limit-IP', ip);
    response.headers.set('X-Rate-Limit-Remaining', '100');
    return response;
  }
  
  // Example 5: Security headers
  const response = NextResponse.next();
  
  // Add security headers
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin');
  
  return response;
}

// Configure which paths the middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};

// Alternative more specific matcher:
// export const config = {
//   matcher: [
//     '/protected/:path*',
//     '/api/:path*',
//     '/',
//   ],
// };