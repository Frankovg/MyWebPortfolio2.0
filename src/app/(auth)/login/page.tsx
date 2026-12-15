import { redirect } from 'next/navigation'

import { checkAuth } from '@/lib/check-auth'

import AuthForm from './components/auth-form'
import { GoHome } from './components/go-home'

const Login = async () => {
  // Validated here instead of in the proxy: a cookie-only check there would bounce a revoked
  // session between /login and /admin
  const session = await checkAuth()
  if (session) {
    redirect('/admin')
  }

  return (
    <>
      <AuthForm />
      <GoHome />
    </>
  )
}

export default Login
