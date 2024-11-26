import { CustomFieldCreateValue } from "./Product"
import { ProductCategory } from "./ProductCategory"
import { Topic } from "./Topic"

export interface AgendaModel {
    code: string
    name: string
    startedAt: string
    endedAt: string
    description?: string
    location?: Location
    event?: Event
    topics?: Topic[]
    productCategories: ProductCategory[]
    isFeatured: boolean
    customFieldValues?: CustomFieldCreateValue[]
    url: string
    slug: string
  }
