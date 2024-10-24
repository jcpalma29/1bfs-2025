import {ProductModel} from './ProductModel'

export interface ProductCategoryModel {
  code: string
  name: string
  slug?: string
  description?: string
  startedAt: string
  endedAt: string
  instructions?: string
  updatedAt: string
  refCodes?: string
  products: ProductModel[]
  order: number
}
