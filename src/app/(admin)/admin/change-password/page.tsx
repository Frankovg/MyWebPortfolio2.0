import { Suspense } from 'react'

import AdminPageTitle from '@/components/admin/admin-page-title'
import AdminSection from '@/components/admin/admin-section'
import { ChangePasswordForm } from '@/components/admin/change-password-form'
import MainHeader from '@/components/admin/main-header'

import Loading from './loading'

export const dynamic = 'force-dynamic'

function ChangePassword() {
  const breadcrumbLinks = [
    {
      name: 'Change password',
    },
  ]

  return (
    <>
      <MainHeader breadcrumbLinks={breadcrumbLinks} />
      <Suspense fallback={<Loading />}>
        <AdminSection>
          <AdminPageTitle title='Change password' />
          <ChangePasswordForm />
        </AdminSection>
      </Suspense>
    </>
  )
}

export default ChangePassword
