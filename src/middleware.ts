import { createClient } from '@supabase/supabase-js';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  // Get auth token from cookies
  const authCookieName = `sb-${new URL(supabaseUrl).hostname.split('.')[0]}-auth-token`;
  const authCookie = request.cookies.get(authCookieName);

  // Also check for the access token cookie pattern used by @supabase/ssr
  const allCookies = request.cookies.getAll();
  const hasAuthCookies = allCookies.some(
    (cookie) =>
      cookie.name.includes('auth-token') ||
      cookie.name.includes('sb-') && cookie.name.includes('auth')
  );

  if (!authCookie && !hasAuthCookies) {
    // No auth found — check via supabase client with the access token
    // Try to get session from the base64 auth token cookie
    const base64Cookies = allCookies.filter((c) => c.name.startsWith('sb-'));

    if (base64Cookies.length === 0) {
      // No supabase cookies at all, redirect to login
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Try to validate the session server-side
  try {
    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: {
        headers: {
          cookie: request.headers.get('cookie') || '',
        },
      },
    });

    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      const loginUrl = new URL('/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  } catch {
    // If validation fails, allow through (client-side will handle)
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
