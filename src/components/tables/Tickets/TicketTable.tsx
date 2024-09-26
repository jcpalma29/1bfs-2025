import { useCallback, useMemo, useState } from "react";
import { TableRowId } from "../TableRow";
import { FilterTable } from "../FilterTable";
import { idExtractor } from "@/utils/idExtractor";
import { TicketListModel } from "@/components/models/TicketModel";
import { FilterModel } from "@/components/models/FilterModel";
import { GlobalSearchModel } from "@/components/models/GlobalSearchModel";
import { useLoadingState } from "@/hooks/useLoadingState";
import { TicketTableRowActions } from "./TicketTableRowActions";
import { TableColumnOptions } from "../TableColumn";
import { ColumnStyle } from "../constants/ColumnStyle";
import { TicketShareModal } from "@/components/modals/TicketShareModal";
import { useAlerts } from "@/components/alerts/useAlerts";
import { useModalState } from "@/components/modals/useModalState";
import { ShareTicket } from "@/redux/axiosCrud";

export interface TicketTableProps {
  onFilter: (filter: FilterModel) => void;
  data?: GlobalSearchModel<TicketListModel>;
  onRefresh?: () => void;
}

export const TicketTable = ({
  onFilter,
  data,
  onRefresh,
}: TicketTableProps) => {
  const [selected, setSelected] = useState<TableRowId[]>([]);
  const { isKeyLoading } = useLoadingState();
  const { pushError, push } = useAlerts();
  const [ticketCode, setTicketCode] = useState("");

  const {
    isOpen: isModalOpen,
    open: openModal,
    hide: hideModal,
  } = useModalState();

  const isTicketLoading = useCallback(
    (ticket: TicketListModel) => {
      return isKeyLoading(ticket.code);
    },
    [isKeyLoading]
  );

  const handleShareTicket = useCallback(
    (ticket: TicketListModel) => {
      setTicketCode(ticket.code);
      openModal();
    },
    [openModal]
  );

  const onShareTicket = useCallback(
    async (firstName: string, lastName: string, email: string) => {
      if (ticketCode) {
        try {
          const payload = {
            firstName,
            lastName,
            email,
            ticketCode,
          };
          await ShareTicket(payload);
          hideModal();
          push({
            message: `Successfully shared the ticket`,
            variant: "success",
            timeout: 3000,
          });
          onRefresh?.();
        } catch (e: any) {
          pushError(e);
        }
      }
    },
    [hideModal, onRefresh, push, pushError, ticketCode]
  );

  const rowActions = useCallback(
    (data: TicketListModel) => (
      <TicketTableRowActions
        loading={isTicketLoading(data)}
        data={data}
        onShare={handleShareTicket}
      />
    ),
    [handleShareTicket, isTicketLoading]
  );

  const tableItems = useMemo(() => {
    return data?.data || [];
  }, [data?.data]);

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
      <TicketShareModal
        isOpen={isModalOpen}
        onClose={hideModal}
        onSubmit={onShareTicket}
      />
    </>
  );
};

export const columns: TableColumnOptions<TicketListModel>[] = [
  {
    field: "code",
    label: "Code",
    // sortable: true,
    cellStyle: ColumnStyle.CODE,
  },
  {
    field: "batchId",
    label: "Ticket ID",
    sortable: true,
    hideable: true,
    cellStyle: ColumnStyle.NAME,
  },

  {
    field: "bookingCode",
    label: "Booking",
    hideable: true,
    sortable: true,
    cellStyle: ColumnStyle.NAME,
  },
  {
    field: "customerName",
    label: "Customer",
    hideable: true,
    // sortable: true,
    cellStyle: ColumnStyle.NAME,
  },
  // {
  //   field: "customerEmail",
  //   label: "Customer Email",
  //   hideable: true,
  //   // sortable: true,
  //   cellStyle: ColumnStyle.NAME,
  //   render: ({data}) => <div>{data.customerEmail.toLocaleLowerCase()} </div>,
  // },
  {
    field: "productCategoryName",
    label: "Product Category",
    hideable: true,
    // sortable: true,
    cellStyle: ColumnStyle.NAME,
  },
  {
    field: "productName",
    label: "Product",
    hideable: true,
    // sortable: true,
    cellStyle: ColumnStyle.NAME,
  },
  // {
  //   field: "status",
  //   label: "Status",
  //   hideable: true,
  //   // sortable: true,
  //   render: ({data}) => <TicketStatusColumn data={{status: data.status}} uppercase />,
  // },
  // {
  //   field: "statusPortal",
  //   label: "Portal Status",
  //   hideable: true,
  //   // sortable: true,
  //   render: ({data}) => (
  //     <TicketDisplayStatusColumn data={{displayStatus: data.displayStatus}} uppercase />
  //   ),
  // },
  // {
  //   field: "startAt",
  //   label: "Start Date",
  //   sortable: true,
  //   hideable: true,
  //   type: 'date',
  //   render: ({data}) => (
  //     <DateFormatter
  //       className='text-uppercase text-nowrap'
  //     >
  //       {data.startedAt}
  //     </DateFormatter>
  //   ),
  //   cellStyle: ColumnStyle.DATE,
  // },
  // {
  //   field: "endedAt",
  //   label: "End Date",
  //   hideable: true,
  //   sortable: true,
  //   type: 'date',
  //   render: ({data}) => (
  //     <DateFormatter
  //       className='text-uppercase text-nowrap'
  //     >
  //       {data.endedAt}
  //     </DateFormatter>
  //   ),
  //   cellStyle: ColumnStyle.DATE,
  // },
  // {
  //   label: 'Type',
  //   field: 'type',
  //   hideable: true,
  //   // sortable: true,
  //   render: ({data}) => <ProductTicketTypeColumn data={{type: data.type}} />,
  // },
  // {
  //   field: "qty",
  //   label: "QTY",
  //   hideable: true,
  //   // sortable: true,
  //   cellStyle: ColumnStyle.NAME,
  // },
];
