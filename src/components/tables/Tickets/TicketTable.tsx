import {useCallback, useMemo, useState} from 'react'
import {TableRowId} from '../TableRow'
import {FilterTable} from '../FilterTable'
import {idExtractor} from '@/utils/idExtractor'
import {TicketListModel} from '@/components/models/TicketModel'
import {FilterModel} from '@/components/models/FilterModel'
import {GlobalSearchModel} from '@/components/models/GlobalSearchModel'
import {useLoadingState} from '@/hooks/useLoadingState'
import {TicketTableRowActions} from './TicketTableRowActions'
import {TableColumnOptions} from '../TableColumn'
import {ColumnStyle} from '../constants/ColumnStyle'
import {useModalState} from '@/components/modals/useModalState'

export interface TicketTableProps {
  onFilter: (filter: FilterModel) => void
  data?: GlobalSearchModel<TicketListModel>
  onRefresh?: () => void
}

export const TicketTable = ({onFilter, data}: TicketTableProps) => {
  const [selected, setSelected] = useState<TableRowId[]>([])
  const {isKeyLoading} = useLoadingState()
  const [, setTicketCode] = useState('')

  const {open: openModal} = useModalState()

  const isTicketLoading = useCallback(
    (ticket: TicketListModel) => {
      return isKeyLoading(ticket.code)
    },
    [isKeyLoading]
  )

  const handleShareTicket = useCallback(
    (ticket: TicketListModel) => {
      setTicketCode(ticket.code)
      openModal()
    },
    [openModal]
  )

  const rowActions = useCallback(
    (data: TicketListModel) => (
      <TicketTableRowActions
        loading={isTicketLoading(data)}
        data={data}
        onShare={handleShareTicket}
      />
    ),
    [handleShareTicket, isTicketLoading]
  )

  const tableItems = useMemo(() => {
    return data?.data || []
  }, [data?.data])

  return (
    <>
      <FilterTable
        onFilter={onFilter}
        idExtractor={idExtractor}
        data={tableItems}
        currentPageNumber={data?.page}
        columns={columns}
        totalItems={data?.total || 0}
        actions={rowActions}
        selection={selected}
        onSelectionChange={setSelected}
      />
    </>
  )
}

export const columns: TableColumnOptions<TicketListModel>[] = [
  {
    field: 'batchId',
    label: 'ID',
    sortable: false,
    hideable: true,
    cellStyle: ColumnStyle.NAME,
  },
  {
    field: 'productName',
    label: 'Ticket',
    hideable: true,
    cellStyle: ColumnStyle.NAME,
  },
  {
    field: 'bookingCode',
    label: 'Booking',
    hideable: true,
    sortable: false,
    cellStyle: ColumnStyle.NAME,
  },
]
