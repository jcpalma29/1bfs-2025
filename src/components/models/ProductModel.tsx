import {Location} from '@/data/types/Location'
import {FileModel} from './FileModel'
import {ProductCategoryModel} from './ProductCategoryModel'
import {CustomFieldModel} from './CustomFieldModel'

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
  capacity?: number
  customFieldValues: CustomFieldModel[]
  isConsumable: boolean
  refCodes?: string
  locations?: Location[]
  isConvertable: boolean
  isTimeslot: boolean
  isAddon: boolean
  emsFile: FileModel
  type: ProductTicketType
  isPod: boolean
  isPodc: boolean
  productCategory?: ProductCategoryModel
  updatedAt: string
  order: number
  usedCapacity?: number
}
export type ProductTicketType = 'card' | 'e-ticket' | 'sticker' | 'bundle'
