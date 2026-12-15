import { NextRequest, NextResponse } from 'next/server'

import { auth } from '@/lib/auth'

export async function proxy(request: NextRequest) {
  // Bypass the cookie cache so this agrees with checkAuth(); otherwise a revoked session
  // would bounce between /admin and /login until the cache expires
  const session = await auth.api.getSession({
    query: { disableCookieCache: true },
    headers: request.headers,
  })

  // A deactivated account is treated as logged out
  const isLoggedIn = !!session?.user && session.user.isActive
  const isTryingToAccessAdmin = request.nextUrl.pathname.startsWith('/admin')
  const isTryingToAccessLogin = request.nextUrl.pathname.startsWith('/login')

  if (!isLoggedIn && isTryingToAccessAdmin) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (isLoggedIn && isTryingToAccessLogin) {
    return NextResponse.redirect(new URL('/admin', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*', '/login'],
}
