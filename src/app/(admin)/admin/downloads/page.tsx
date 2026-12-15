import { Suspense } from 'react'

import AdminPageTitle from '@/components/admin/admin-page-title'
import AdminSection from '@/components/admin/admin-section'
import MainHeader from '@/components/admin/main-header'
import { getDownloadsContent } from '@/lib/server-utils-admin'

import { AddFileButton } from './components/add-file-button'
import { AdminDownloadsInitializer } from './components/admin-downloads-initializer'
import DownloadsTable from './components/downloads-table'
import Loading from './loading'

export const dynamic = 'force-dynamic'

async function Downloads() {
  const breadcrumbLinks = [
    {
      name: 'Downloads',
    },
  ]

  // Every download, published or not: the root layout only provides published ones.
  const downloads = await getDownloadsContent()

  return (
    <>
      <MainHeader breadcrumbLinks={breadcrumbLinks} />
      <Suspense fallback={<Loading />}>
        <AdminSection>
          <div className='w-full flex items-start justify-between'>
            <AdminPageTitle title='Downloads' />
            <AddFileButton />
          </div>
          <AdminDownloadsInitializer downloads={downloads}>
            <DownloadsTable />
          </AdminDownloadsInitializer>
        </AdminSection>
      </Suspense>
    </>
  )
}

export default Downloads
