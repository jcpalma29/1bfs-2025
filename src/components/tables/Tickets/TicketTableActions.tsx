import { useCallback } from "react"
import { TableRowId } from "../TableRow"
import { TableSelectionAction } from "../TableSelectionAction"
import { TicketListModel } from "@/components/models/TicketModel"

export interface TicketTableActionsProps {
    selected: TableRowId[]
    tickets: TicketListModel[]
    onShare?: (data: TicketListModel[]) => void
    loading?: boolean
  }
  
  export const TicketTableActions = ({
    tickets,
    selected,
    loading,
    onShare,
  }: TicketTableActionsProps) => {
    const idExtractor = useCallback((item: TicketListModel) => item.code, [])
  
    return (
      <>
        <TableSelectionAction
          disabled={loading}
          variant='primary'
          onClick={onShare}
          idExtractor={idExtractor}
          items={tickets}
          selected={selected}
        >
          Share
        </TableSelectionAction>
      </>
    )
  }