import { BookingModelCreateParams } from "@/components/models/BookingModel"
import { ProductCategoryModel } from "@/components/models/ProductCategoryModel"
import { ConfigURLModel, EmailSubscriptionModel } from "@/components/models/FooterModel"
import { ORGANIZATION_CODE } from "@/config/env"
import axios from "axios"

export const GetProductCategories = (eventCode: string) => {
  return axios.get<ProductCategoryModel[]>(`/product/grouped/${eventCode}`, {
    headers: {
      'x-organization': ORGANIZATION_CODE,
    },
  })
}

//TODO update the api
export const CreateBooking = (data?: BookingModelCreateParams) => axios.post(`/booking`, data)

export const getSocialMediaLinks = async () => {
  return axios.get<ConfigURLModel[]>("/config-group/app", {
    headers: {
      "x-organization": ORGANIZATION_CODE,
    },
  });
};

export const postSubcriptionEmail = async (body : EmailSubscriptionModel) => {
  return axios.post<ConfigURLModel[]>("/event-newsletter", body, {
    headers: {
      "x-organization": ORGANIZATION_CODE,
    },
  });
};
