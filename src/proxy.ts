import { getSessionCookie } from 'better-auth/cookies'
import { NextRequest, NextResponse } from 'next/server'

// Optimistic redirect only: this checks that a session cookie exists, without validating it,
// so it costs no database query. The real check (valid, non-revoked session of an active
// account) is checkAuth() in the admin layout and in every server action.
export function proxy(request: NextRequest) {
  if (!getSessionCookie(request)) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
