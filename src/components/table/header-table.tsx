import { FlexRender, type RowData, type Table, type TableFeatures } from '@tanstack/react-table'

import { TableHead, TableHeader, TableRow } from '../ui/table'

function HeaderTable<TFeatures extends TableFeatures, TData extends RowData>({
  table,
}: {
  table: Table<TFeatures, TData>
}) {
  return (
    <TableHeader>
      {table.getHeaderGroups().map((headerGroup) => (
        <TableRow key={headerGroup.id}>
          {headerGroup.headers.map((header) => {
            return (
              <TableHead key={header.id} className='font-bold h-fit py-2'>
                {header.isPlaceholder ? null : <FlexRender header={header} />}
              </TableHead>
            )
          })}
        </TableRow>
      ))}
    </TableHeader>
  )
}

export default HeaderTable
