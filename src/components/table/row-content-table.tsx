import { FlexRender, type Row, type RowData, type TableFeatures } from '@tanstack/react-table'

import { TableCell, TableRow } from '../ui/table'

function RowContentTable<TFeatures extends TableFeatures, TData extends RowData>({
  row,
  colSpan,
}: {
  row?: Row<TFeatures, TData>
  colSpan?: number
}) {
  if (!row) {
    return (
      <TableRow>
        <TableCell colSpan={colSpan ?? 0} className='h-24 text-center'>
          No results.
        </TableCell>
      </TableRow>
    )
  }

  return (
    <TableRow className='group/row hover:bg-black/30 transition-colors duration-200'>
      {row.getAllCells().map((cell) => (
        <TableCell key={cell.id} className='py-3'>
          <FlexRender cell={cell} />
        </TableCell>
      ))}
    </TableRow>
  )
}

export default RowContentTable
