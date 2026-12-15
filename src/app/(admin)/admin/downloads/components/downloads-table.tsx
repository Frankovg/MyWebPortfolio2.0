'use client'

import { useTable } from '@tanstack/react-table'
import dynamic from 'next/dynamic'
import { useState } from 'react'

import BodyTable from '@/components/table/body-table'
import HeaderTable from '@/components/table/header-table'
import { basicTableFeatures } from '@/components/table/table-features'
import WrapperTable from '@/components/table/wrapper-table'
import { Table } from '@/components/ui/table'
import { useAdminDownloadsStore } from '@/stores/use-admin-downloads-store'

import { downloadColumns } from './download-columns'

const DeleteModal = dynamic(() => import('../../../../../components/admin/delete-modal'), {
  ssr: false,
})

const initialModalState = {
  isOpen: false,
  downloadId: '',
}

function DownloadsTable() {
  const [deleteModal, setDeleteModal] = useState(initialModalState)

  const { downloads, handleDeleteFile } = useAdminDownloadsStore()

  const handleCloseDeleteModal = () => {
    setDeleteModal(initialModalState)
  }

  const handleOpenDeleteModal = (downloadId: string) => {
    setDeleteModal({
      isOpen: true,
      downloadId,
    })
  }

  const handleDeleteDownload = async () => {
    await handleDeleteFile(deleteModal.downloadId)
  }

  const columns = downloadColumns(handleOpenDeleteModal)

  const table = useTable({
    features: basicTableFeatures,
    data: downloads,
    columns,
  })

  return (
    <>
      <WrapperTable>
        <Table>
          <HeaderTable table={table} />
          <BodyTable table={table} />
        </Table>
      </WrapperTable>
      <DeleteModal
        close={handleCloseDeleteModal}
        isOpen={deleteModal.isOpen}
        title='Are you sure you want to delete this file?'
        subtitle='This action cannot be undone.'
        deleteFile={handleDeleteDownload}
      />
    </>
  )
}

export default DownloadsTable
