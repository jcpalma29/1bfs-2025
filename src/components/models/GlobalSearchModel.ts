import { FilterModel } from "./FilterModel"

export interface GlobalSearchModel<T> {
    extras?: FilterModel
    total: number
    limit: number
    page?: number
    data: T[]
  }