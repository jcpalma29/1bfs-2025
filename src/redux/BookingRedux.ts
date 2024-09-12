import { BookingModel, BookingModelCreateParams, BookingResponseModel } from "@/components/models/BookingModel"
import { ProductCategoryModel } from "@/components/models/ProductCategoryModel"
import { persistReducer } from "redux-persist"
import storage from 'redux-persist/lib/storage'
import {put, takeLatest} from 'redux-saga/effects'
import { CreateBooking, GetProductCategories } from "./axiosCrud"
import { EVENT_CODE } from "@/config/env"


interface Action {
    type: string
  }


export interface ActionWithPayload<T> extends Action {
    payload?: T
  }
  
  export const actionTypes = {
    CREATE_BOOKING: '[1BILLION SUMMIT] BOOKING',
    CREATE_BOOKING_SUCCESS: '[1BILLION SUMMIT] BOOKING SUCCESS',
    CREATE_BOOKING_FAILED: '[1BILLION SUMMIT] BOOKING FAILED',
    GET_PRODUCT_CATEGORIES: '[1BILLION SUMMIT] PRODUCT CATEGORIES',
    GET_PRODUCT_CATEGORIES_SUCCESS: '[1BILLION SUMMIT] PRODUCT CATEGORIES SUCCESS',
    GET_PRODUCT_CATEGORIES_FAILED: '[1BILLION SUMMIT] PRODUCT CATEGORIES FAILED',
    CLEAR_PRODUCT_CATEGORIES: '[1BILLION SUMMIT] CLEAR PRODUCT CATEGORIES'
  }
  
  export interface IAuthState {
    booking?: BookingModel
    productCategories?: ProductCategoryModel[]
    error?: string
    values?: BookingModelCreateParams
  }
  
  const initialAuthState: IAuthState = {
    booking: undefined,
    productCategories: undefined,
    values: undefined,
    error: undefined,
  }
  
  export const reducer = persistReducer(
    {storage, key: '1bs', whitelist: ['booking, productCategories']},
    (state: IAuthState = initialAuthState, action: ActionWithPayload<IAuthState>) => {
      switch (action.type) {
        case actionTypes.CREATE_BOOKING_SUCCESS: {
          const booking = action.payload?.booking
          return {...state, booking}
        }

        case actionTypes.CREATE_BOOKING_FAILED: {
          const error = action.payload?.error
          return {error}
        }
  
        case actionTypes.GET_PRODUCT_CATEGORIES_SUCCESS: {
            const productCategories = action.payload?.productCategories
            return {...state, productCategories}
        }
        case actionTypes.GET_PRODUCT_CATEGORIES_FAILED: {
            return { ...state, error: "Failed to load product categories" };
        }
        
        case actionTypes.CLEAR_PRODUCT_CATEGORIES: {
            return {...state, productCategories: undefined}
        }
        default:
          return state
      }
    }
  )
  
  export const actions = {
    booking: (values: BookingModelCreateParams) => ({
      type: actionTypes.CREATE_BOOKING,
      payload: {values},
    }),
    bookingSuccess: (booking: BookingResponseModel) => ({
      type: actionTypes.CREATE_BOOKING_SUCCESS,
      payload: {booking},
    }),
    bookingFailed: (e: string) => ({type: actionTypes.CREATE_BOOKING_FAILED, payload: {error: e}}),
  
    getProductCategories: () => ({type: actionTypes.GET_PRODUCT_CATEGORIES}),
    getProductCategoriesSuccess: (data: ProductCategoryModel[]) => ({
      type: actionTypes.GET_PRODUCT_CATEGORIES_SUCCESS,
      payload: {productCategories: data},
    }),
    getProductCategoriesFailed: () => ({type: actionTypes.GET_PRODUCT_CATEGORIES_FAILED}),

  }
  
  export function* saga() {
    yield takeLatest(actionTypes.CREATE_BOOKING, function* refresh({payload}: ActionWithPayload<IAuthState>) {
      try {
        const {data}: {data: BookingResponseModel} = yield CreateBooking(payload?.values) 
        yield put(actions.bookingSuccess(data))
      } catch (err: any) {
        yield put(actions.bookingFailed(err.response.data.error))
      }
    })

    yield takeLatest(
        actionTypes.GET_PRODUCT_CATEGORIES,
        function* refresh() {
          try {
           const event = EVENT_CODE
            const {data} = yield GetProductCategories(event)
            yield put(actions.getProductCategoriesSuccess(data))
          } catch (e) {
            yield put(actions.getProductCategoriesFailed())
          }
        }
      )
  
  
  }
  