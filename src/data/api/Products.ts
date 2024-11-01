import {EVENT_CODE} from '@/config/env'
import fetchPlus from '../middleware/FetchPlus'
import {ProductModel} from '../types/Product'
import {FilterModel} from '@/components/models/FilterModel'
import {ProductCategoryModel} from '@/components/models/ProductCategoryModel'

const GetProductsGroupByCategory = async ({
  filters,
}: FilterModel): Promise<ProductCategoryModel[]> => {
  try {
    const productCategories = await fetchPlus(`/product/product-category/${EVENT_CODE}`, {
      method: 'POST',
      body: JSON.stringify({
        filters,
      }),
    })

    const data: ProductCategoryModel[] = await productCategories.json()
    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject([])
  }
}

const GetProductsByCodes = async (codes: string[]): Promise<ProductModel[]> => {
  try {
    const res = await fetchPlus(`/product/details`, {
      method: 'POST',
      body: JSON.stringify({codes}),
    })
    const data: ProductModel[] = await res.json()
    return Promise.resolve(data)
  } catch (error) {
    return Promise.reject([])
  }
}

export {GetProductsGroupByCategory, GetProductsByCodes}
