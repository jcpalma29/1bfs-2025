import { useAlerts } from "@/components/alerts/useAlerts"
import { TicketListModel } from "@/components/models/TicketModel"
import { useLoadingState } from "@/hooks/useLoadingState"
import { RecallTicket } from "@/redux/axiosCrud"
import { SwalUtils } from "@/utils/SwalUtil"
import { useCallback, useMemo } from "react"

export const useShareTicketTableActions = (onRefresh?: () => void) => {
    const {pushError, push} = useAlerts()
    const {isLoading, isKeyLoading, setIsLoading} = useLoadingState()
    // const dispatch = useDispatch()

    const cancel = useCallback(
      async (code: string) => {
        await SwalUtils.asyncSpecifyReason(
          async (reason) => {
            const doneLoading = setIsLoading(code)
            try {
              await RecallTicket(code, reason)
              push({
                message: `Successfully cancelled.`,
                timeout: 5000,
                variant: 'success',
              })
              onRefresh && onRefresh()
            } catch (e: any) {
              pushError(e)
            } finally {
              doneLoading()
            }
          },
          {
            titleText: 'Cancel Ticket',
            text: 'Please specify a reason.',
            confirmButtonText: 'Cancel!',
            icon: 'question',
            cancelButtonText: "Don't Cancel!",
          }
        )
      },
      [onRefresh, push, pushError, setIsLoading]
    )
  

  
    const handleCancelSingle = useCallback(
      (data: TicketListModel) => {
        cancel(data.code)
      },
      [cancel]
    )
  
    return useMemo(
      () => ({
        isLoading,
        isKeyLoading,
        cancelSingle: handleCancelSingle,
      }),
      [isLoading, isKeyLoading, handleCancelSingle, ]
    )
  }
  
  export const isTicketCancel = (ticket: TicketListModel) => {
    return ticket.status === 'active' || ticket.status === 'sent'
  }