import { type RowData, type Table, type TableFeatures } from '@tanstack/react-table'

import { TableBody } from '../ui/table'

import RowContentTable from './row-content-table'

function BodyTable<TFeatures extends TableFeatures, TData extends RowData>({
  table,
}: {
  table: Table<TFeatures, TData>
}) {
  const rows = table.getRowModel().rows

  if (!rows.length) {
    return (
      <TableBody>
        <RowContentTable colSpan={table.getAllColumns().length} />
      </TableBody>
    )
  }

  return (
    <TableBody>
      {rows.map((row) => (
        <RowContentTable key={row.id} row={row} />
      ))}
    </TableBody>
  )
}

export default BodyTable
