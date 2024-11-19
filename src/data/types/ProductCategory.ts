import {FileModel} from '@/components/models/FileModel'
import {ProductModel} from './Product'

export interface ProductCategory {
  code: string
  name: string
  slug?: string
  description?: string
  startedAt: string
  endedAt: string
  instructions?: string
  updatedAt: string
  products: ProductModel[]
  order: number
  refCodes?: string
  photo?: FileModel
}
