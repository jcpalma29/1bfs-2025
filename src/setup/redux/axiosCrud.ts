import { ProductCategoryModel } from "@/components/models/ProductCategoryModel"
import { ORGANIZATION_CODE } from "@/config/env"
import axios from "axios"

export const GetProductCategories = (eventCode: string) => {
  return axios.get<ProductCategoryModel[]>(`/product/grouped/${eventCode}`, {
    headers: {
      'x-organization': ORGANIZATION_CODE,
    },
  })
}

