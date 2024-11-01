export interface ProductModel {
  code: string
  name: string
  price?: number | null
  qty?: number
  slug?: string
  description?: string
  startedAt: string
  endedAt: string
  isSeated: boolean
  isConsumable: boolean
  isConvertable: boolean
  isTimeslot: boolean
  emsFile?: File
  isAddon: boolean
  type: ProductTicketType
  isPod: boolean
  isPodc: boolean
  updatedAt: string
  order: number
  customFieldValues: CustomFieldCreateValue[]
  productCategory: productCategory
  refCodes: string
  capacity?: number | null
  usedCapacity?: number | null
}
export type ProductTicketType = 'card' | 'e-ticket' | 'sticker' | 'bundle'

export interface CustomFieldCreateValue {
  customFieldCode: string
  value: string
}

export interface productCategory {
  code: string
  name: string
  refCodes: string
}
