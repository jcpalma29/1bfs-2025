import {EVENT_CODE} from '@/config/env'
import fetchPlus from '../middleware/FetchPlus'
import {ProductCategory} from '../types/ProductCategory'
import {ProductModel} from '../types/Product'
import {FilterModel} from '@/components/models/FilterModel'

const GetProductsGroupByCategory = async ({filters}: FilterModel): Promise<ProductCategory[]> => {
  try {
    const productCategories = await fetchPlus(`/product/product-category/${EVENT_CODE}`, {
      method: 'POST',
      body: JSON.stringify({
        filters,
      }),
    })

    const data: ProductCategory[] = await productCategories.json()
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
