import { Badge } from "@/components/badge/Badge"
import { ColorVariant } from "@/components/button/Button"
import { TicketModelStatus } from "@/components/models/TicketModel"


export interface TicketStatusColumnProps {
  uppercase?: boolean
  data: {status: TicketModelStatus}
}

export const TicketStatusColumn = ({data, uppercase}: TicketStatusColumnProps) => {
  return (
    <Badge variant={getBadgeVariant(data.status)} uppercase={uppercase}>
      {data.status === 'shared' ? 'logged-in' : data.status}
    </Badge>
  )
}

const getBadgeVariant = (status: TicketModelStatus): ColorVariant => {
  switch (status) {
    case 'confirmed':
      return 'success'
    case 'cancelled':
      return 'danger'
    case 'active':
      return 'primary'
    case 'sent':
      return 'secondary'
    case 'printed':
      return 'info'
    case 'shared':
      return 'warning'
    case 'converted':
      return 'info'
    case 'closed':
    default:
      return 'gray'
  }
}
