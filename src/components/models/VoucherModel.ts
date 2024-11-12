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
  template?: templateModel
  consumed: number
  maximumAllowedUsage: number
}

export interface templateModel {
  name: string
  code: string
  refCodes: string
  tpye: string
  consumed: number
  amount: number
}
