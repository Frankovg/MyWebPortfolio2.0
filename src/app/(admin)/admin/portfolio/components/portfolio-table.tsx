'use client'

import { type Table as TTable } from '@tanstack/react-table'

import BodyTable from '@/components/table/body-table'
import HeaderTable from '@/components/table/header-table'
import WrapperTable from '@/components/table/wrapper-table'
import { Table } from '@/components/ui/table'

import type { PortfolioTableFeatures } from './portfolio-table-features'
import type { Project } from '@/generated/prisma/client'

function PortfolioTable({ table }: { table: TTable<PortfolioTableFeatures, Project> }) {
  return (
    <WrapperTable>
      <Table>
        <HeaderTable table={table} />
        <BodyTable table={table} />
      </Table>
    </WrapperTable>
  )
}

export default PortfolioTable
