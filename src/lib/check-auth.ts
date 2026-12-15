import 'server-only'
import { headers } from 'next/headers'
import { cache } from 'react'

import { auth } from './auth'

// Wrapped in React cache() so the layout, header and page share one database lookup per request
export const checkAuth = cache(async () => {
  // Bypass the cookie cache so revoked sessions and deactivated accounts take effect immediately
  const session = await auth.api.getSession({
    query: { disableCookieCache: true },
    headers: await headers(),
  })

  // A deactivated account is treated as logged out
  if (!session?.user.isActive) return null

  return session
})
