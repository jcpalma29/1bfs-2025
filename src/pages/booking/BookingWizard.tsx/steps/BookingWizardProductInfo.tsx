import {FormikContextType} from 'formik'
import React, { SetStateAction } from 'react'
import BookingPage from '../../BookingPage'
import { FormStep } from '../BookingWizard'
// import { ProductModel } from '@/components/models/ProductModel'

export interface BookingWizardProductInfoValues {
  products: any
}

export interface BookingWizardProductInfoProps<T
  extends BookingWizardProductInfoValues > {
  formik: FormikContextType<T>
  setCurrentStep: (value: SetStateAction<FormStep>) => void;
  setIsSubmit: (data: boolean) => void}

export const BookingWizardProductInfo = <T extends BookingWizardProductInfoValues>({
  formik,
  setCurrentStep,
  setIsSubmit,
}: BookingWizardProductInfoProps<T>) => {



  // const handleProductCategorySelected = (data: any) => {
  //   formik.setFieldValue('products', data)
  //   onPCSelected()
  // }
  return (
    <>
    <BookingPage setCurrentStep={setCurrentStep} setIsSubmit={setIsSubmit} formik={formik}/>
    </>
  )
}

export const STEP_PRODUCT_KEYS: Array<keyof BookingWizardProductInfoValues> = [
  'products'
]
