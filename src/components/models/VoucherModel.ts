export interface VoucherModel {
  remainingAmount: number
  displayStatus: string
  code: string
  name: string
  description: string
  slug: string
  startedAt: string
  endedAt: string
  type: string
  amount: number
  consume: number
  qty: number
  isTemplate: boolean
  status: string
  statusPortal: string
}
