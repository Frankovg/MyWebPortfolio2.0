import 'server-only'
import { headers } from 'next/headers'

import { auth } from './auth'

export async function checkAuth() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  // A deactivated account is treated as logged out
  if (!session?.user.isActive) return null

  return session
}
