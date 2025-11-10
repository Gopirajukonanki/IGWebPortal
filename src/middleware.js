import { NextResponse } from 'next/server';
import { URL_REDIRECTS, isValidRoute, VALID_ROUTES } from './app/utils/urlValidation';

export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Force HTTPS redirect in production
  // if (process.env.NODE_ENV === 'production' && request.headers.get('x-forwarded-proto') !== 'https') {
  //   return NextResponse.redirect(`https://${request.headers.get('host')}${request.nextUrl.pathname}${request.nextUrl.search}`, 301);
  // }
  
  // Redirect any URL that contains uppercase letters to canonical lowercase for the FIRST segment only
  // Always preserve casing for the rest of the path (slugs/IDs like PRO000031)
  if (/[A-Z]/.test(pathname)) {
    const parts = pathname.split('/'); // ['', 'Segment', 'Rest', ...]
    if (parts.length > 1) {
      const firstLower = (parts[1] || '').toLowerCase();
      const rebuilt = '/' + firstLower + (parts.length > 2 ? '/' + parts.slice(2).join('/') : '');
      if (rebuilt !== pathname) {
        const url = new URL(request.url);
        url.pathname = rebuilt;
        return NextResponse.redirect(url, 301);
      }
    }
  }

  // Handle common URL variations and redirects
  const redirectMap = {
    ...URL_REDIRECTS,
    // Additional redirects (removed duplicates that are handled by next.config.js)
    '/privacypolicy': '/privacy-policy',
    '/PrivacyPolicy': '/privacy-policy',
    '/trademarkpolicy': '/TrademarkPolicy',
    '/trademark-policy': '/TrademarkPolicy',
    '/terms-condition': '/Terms-condition',
    '/terms-and-conditions': '/Terms-condition',
    '/terms': '/Terms-condition',
    '/privacy': '/privacy-policy',
  };

  // Check for exact matches (case insensitive)
  const lowerPathname = pathname.toLowerCase();
  if (redirectMap[lowerPathname]) {
    return NextResponse.redirect(new URL(redirectMap[lowerPathname], request.url), 301);
  }

  // Rewrite lowercase canonical paths to actual case-sensitive routes so they resolve
  // Build a map of lowercase -> actual route
  const lowerToActual = (() => {
    const map = new Map();
    Object.keys(VALID_ROUTES).forEach((route) => {
      map.set(route.toLowerCase(), route);
    });
    return map;
  })();

  // Exact route rewrite
  const actualRoute = lowerToActual.get(lowerPathname);
  if (actualRoute && actualRoute !== pathname) {
    return NextResponse.rewrite(new URL(actualRoute + request.nextUrl.search, request.url));
  }

  // Prefix-based dynamic route rewrite (e.g., /blogs/slug -> /Blogs/slug)
  const dynamicPrefixes = ['/Gallery', '/Blogs', '/Dashboard', '/ISRProjects', '/CSRProjects', '/PlantTree', '/Join-walk-for-water', '/take-the-challenge'];
  for (const prefix of dynamicPrefixes) {
    const lowerPrefix = prefix.toLowerCase();
    if (lowerPathname.startsWith(lowerPrefix + '/')) {
      const rest = pathname.slice(lowerPrefix.length); // keep original casing in rest
      const target = prefix + rest;
      if (target !== pathname) {
        return NextResponse.rewrite(new URL(target + request.nextUrl.search, request.url));
      }
    }
  }

  // Handle dynamic routes with validation
  if (pathname.startsWith('/Gallery/')) {
    // Collapse any Gallery subpath to the main Gallery route
    const slug = pathname.split('/')[2];
    if (!slug || slug.length < 1) {
      return NextResponse.redirect(new URL('/Gallery', request.url));
    }
  }

  if (pathname.startsWith('/Blogs/')) {
    const slug = pathname.split('/')[2];
    if (!slug || slug.length < 1) {
      return NextResponse.redirect(new URL('/Blogs', request.url));
    }
  }

  // Handle dashboard routes - ensure user is authenticated
  if (pathname.startsWith('/Dashboard') && pathname !== '/Dashboard') {
    // This will be handled by the dashboard layout component
    // but we can add additional validation here if needed
  }

  // Log invalid routes for monitoring (in production, you might want to send this to analytics)
  if (!isValidRoute(pathname) && !pathname.startsWith('/api/') && !pathname.startsWith('/_next/')) {
    console.warn(`Invalid route accessed: ${pathname}`);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!api|_next/static|_next/image|favicon.ico|images|css|js).*)',
  ],
};
