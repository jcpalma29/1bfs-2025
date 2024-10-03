/* eslint-disable react-hooks/exhaustive-deps */
import {TicketListModel} from '@/components/models/TicketModel'
import {useMemo} from 'react'
import {KTSVG} from '@/components/icon/KSTVG'
import {Button} from 'react-bootstrap'
import {RootState} from '@/setup/redux/RootReducer'
import {User} from '@/data/types/User'
import { useAppSelector } from '@/setup/redux/Store'

export interface TicketTableActionsProps {
  onShare?: (data: TicketListModel) => void
  data: TicketListModel
  loading?: boolean
}

export const TicketTableRowActions = ({data, onShare, loading}: TicketTableActionsProps) => {
  const user: User = useAppSelector((state: RootState) => state.auth?.auth?.user)

  const canBeShared = (data: TicketListModel) => {
    if (user && user.code) {
      return data.mainCustomerCode === user.code
    }
    return false
  }
  const shareButton = useMemo(() => {
    if (canBeShared(data)) {
      return (
        <Button
          variant='gray'
          className='border-0'
          onClick={() => onShare?.(data)}
          disabled={loading}
        >
          <KTSVG path='/static/images/icons/share.svg' />
        </Button>
      )
    }
    return <></>
  }, [canBeShared, data, loading, onShare])

  return <>{shareButton}</>
}
