import 'server-only'
import { headers } from 'next/headers'

import { auth } from './auth'

export async function checkAuth() {
  // Bypass the cookie cache so revoked sessions and deactivated accounts take effect immediately
  const session = await auth.api.getSession({
    query: { disableCookieCache: true },
    headers: await headers(),
  })

  // A deactivated account is treated as logged out
  if (!session?.user.isActive) return null

  return session
}
