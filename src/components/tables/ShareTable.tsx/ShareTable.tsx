import {FilterModel} from '@/components/models/FilterModel'
import {GlobalSearchModel} from '@/components/models/GlobalSearchModel'
import {TicketListModel} from '@/components/models/TicketModel'
import {useCallback, useMemo, useState} from 'react'
import {TableColumnOptions} from '../TableColumn'
import {ColumnStyle} from '../constants/ColumnStyle'
import {TicketCancelModal} from '@/components/modals/CancelTicketModal'
import {GetTicketByDetail} from '@/redux/axiosCrud'
import {TicketStatusColumn} from '../Tickets/TicketStatusColumn'
import TicketCardList from '@/components/cards/TicketCardList'

export interface ShareTicketTableProps {
  onFilter: (filter: FilterModel) => void
  data?: GlobalSearchModel<TicketListModel>
  onRefresh: () => void
}

export const ShareTicketTable = ({onFilter, data, onRefresh}: ShareTicketTableProps) => {
  const [ticket, setSelectedTicket] = useState<TicketListModel | null>()
  const [isCancelOpen, setIsCancelOpen] = useState<boolean>(false)

  const cancelSingle = useCallback(async (_ticket: TicketListModel) => {
    try {
      const {data} = await GetTicketByDetail(_ticket.code)
      if (data) {
        setSelectedTicket(data)
        setIsCancelOpen(true)
      }
    } catch (err) {}
  }, [])

  const onCloseModal = useCallback(() => {
    setIsCancelOpen(false)
    setSelectedTicket(null)
  }, [])

  const tableItems = useMemo(() => {
    return data?.data || []
  }, [data?.data])

  return (
    <>
      <TicketCardList
        tickets={tableItems}
        isSharedTab={true}
        handleShareTicket={cancelSingle}
        onFilter={onFilter}
        totalItems={data?.total}
        currentPageNumber={data?.page}
      />

      {ticket && (
        <TicketCancelModal
          ticket={ticket}
          isOpen={isCancelOpen}
          onRefresh={onRefresh}
          onClose={onCloseModal}
        />
      )}
    </>
  )
}

export const columns: TableColumnOptions<TicketListModel>[] = [
  {
    field: 'batchId',
    label: 'ID',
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
    field: 'childCustomerName',
    label: 'Recipient Name',
    hideable: true,
    cellStyle: ColumnStyle.NAME,
  },
  {
    field: 'childCustomerEmail',
    label: 'Recipient Email',
    hideable: true,
    cellStyle: ColumnStyle.NAME,
  },
  {
    field: 'status',
    label: 'Status',
    hideable: true,
    // sortable: true,
    render: ({data}) => <TicketStatusColumn data={{status: data.status}} uppercase />,
  },
]
