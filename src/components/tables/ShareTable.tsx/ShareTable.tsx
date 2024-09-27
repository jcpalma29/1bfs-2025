import { FilterModel } from "@/components/models/FilterModel";
import { GlobalSearchModel } from "@/components/models/GlobalSearchModel";
import { TicketListModel } from "@/components/models/TicketModel";
import { useCallback, useMemo, useState } from "react";
import { TableRowId } from "../TableRow";
import { useLoadingState } from "@/hooks/useLoadingState";
import { FilterTable } from "../FilterTable";
import { idExtractor } from "@/utils/idExtractor";
import { TableColumnOptions } from "../TableColumn";
import { ColumnStyle } from "../constants/ColumnStyle";
import { ShareTicketTableRowActions } from "./ShareTicketTableRowActions";
import { useShareTicketTableActions } from "./useShareTicketTableActions";
import { TicketStatusColumn } from "../Tickets/TicketStatusColumn";

export interface ShareTicketTableProps {
  onFilter: (filter: FilterModel) => void;
  data?: GlobalSearchModel<TicketListModel>;
  onRefresh: () => void;
}

export const ShareTicketTable = ({
  onFilter,
  data,
  onRefresh,
}: ShareTicketTableProps) => {
  const [selected, setSelected] = useState<TableRowId[]>([]);
  const { isKeyLoading } = useLoadingState();

  const isTicketLoading = useCallback(
    (ticket: TicketListModel) => {
      return isKeyLoading(ticket.code);
    },
    [isKeyLoading]
  );

  const { cancelSingle } = useShareTicketTableActions(onRefresh);

  const rowActions = useCallback(
    (data: TicketListModel) => (
      <ShareTicketTableRowActions
        loading={isTicketLoading(data)}
        data={data}
        onShare={cancelSingle}
      />
    ),
    [cancelSingle, isTicketLoading]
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
    </>
  );
};

export const columns: TableColumnOptions<TicketListModel>[] = [
  {
    field: "batchId",
    label: "ID",
    hideable: true,
    cellStyle: ColumnStyle.NAME,
  },
  {
    field: "productName",
    label: "Ticket",
    hideable: true,
    cellStyle: ColumnStyle.NAME,
  },
  {
    field: "childCustomerName",
    label: "Recipient Name",
    hideable: true,
    cellStyle: ColumnStyle.NAME,
  },
  {
    field: "childCustomerEmail",
    label: "Recipient Email",
    hideable: true,
    cellStyle: ColumnStyle.NAME,
  },
  {
    field: "status",
    label: "Status",
    hideable: true,
    // sortable: true,
    render: ({data}) => <TicketStatusColumn data={{status: data.status}} uppercase />,
  },
];
