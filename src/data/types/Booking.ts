export interface CartItem {
  code: string
  name: string
  description?: string
  qty: number
  price: number | null | undefined
  capacity: number | null | undefined
  usedCapacity: number | null | undefined
  isMax?: boolean
  isFree?: boolean
}

export enum FormStep {
  REGISTER = 'REGISTER',
  CONFIRM = 'CONFIRM',
  PAYMENT = 'PAYMENT',
}

export const StepOrder = [FormStep.REGISTER, FormStep.CONFIRM, FormStep.PAYMENT]
