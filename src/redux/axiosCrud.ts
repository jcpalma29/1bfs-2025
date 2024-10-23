import {BookingModelCreateParams} from '@/components/models/BookingModel'
import {ProductCategoryModel} from '@/components/models/ProductCategoryModel'
import {ConfigURLModel, EmailSubscriptionModel} from '@/components/models/FooterModel'
import {API_URL, EVENT_CODE, ORGANIZATION_CODE} from '@/config/env'
import axios from 'axios'
import {AuthModel} from '@/components/models/AuthModel'
import {ISOCountryModel} from '@/components/models/ISOCountryModel'
import {GlobalSearchModel} from '@/components/models/GlobalSearchModel'
import {TicketListModel, TicketShareModel} from '@/components/models/TicketModel'
import {FilterModel} from '@/components/models/FilterModel'
import {VoucherModel} from '@/components/models/VoucherModel'

const AUTH_BASE_PATH = '/auth'
const TICKET_PATH = '/ticket'

const apiBaseUrl = API_URL

//AUTH

export const SignUpCustomer = (data: FormData) =>
  axios.post<AuthModel>(`${AUTH_BASE_PATH}/sign-up-profile`, data, {
    headers: {
      'x-organization': ORGANIZATION_CODE,
      'Content-Type': 'multipart/form-data',
    },
  })

export const AuthLogin = (username: string) =>
  axios.post<AuthModel>(
    `${apiBaseUrl}/${AUTH_BASE_PATH}/login`,
    {username},
    {
      headers: {
        'x-organization': ORGANIZATION_CODE,
      },
    }
  )

export const validateMfa = (mfa: string, authToken: string) =>
  axios.post(
    `${apiBaseUrl}/${AUTH_BASE_PATH}/validate-mfa`,
    {mfa},
    {
      headers: {
        Authorization: `Bearer ${authToken}`,
        'x-organization': ORGANIZATION_CODE,
      },
    }
  )

export const VerifyCustomerBookingAuthToken = async (authToken: string) => {
  try {
    const response = await axios.get<AuthModel>(`${apiBaseUrl}/${AUTH_BASE_PATH}/verify-token`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        'x-organization': ORGANIZATION_CODE,
      },
    })

    return response.data
  } catch (error) {
    console.error('Error verifying token:', error)
    throw error
  }
}
//BOOKING
export const GetProductCategories = (eventCode: string) => {
  return axios.get<ProductCategoryModel[]>(`/product/grouped/${eventCode}`, {
    headers: {
      'x-organization': ORGANIZATION_CODE,
    },
  })
}
export const CreateBooking = (data?: BookingModelCreateParams, authToken?: string) =>
  axios.post(`/booking`, data, {
    headers: {
      Authorization: `Bearer ${authToken}`,
      'x-organization': ORGANIZATION_CODE,
    },
  })

//REGISTRATION
export const GetCountries = () => {
  return axios.get<ISOCountryModel[]>(`${AUTH_BASE_PATH}/country`, {
    headers: {
      'x-organization': ORGANIZATION_CODE,
    },
  })
}

export const getSocialMediaLinks = async () => {
  return axios.get<ConfigURLModel[]>('/config-group/app', {
    headers: {
      'x-organization': ORGANIZATION_CODE,
    },
  })
}

export const postSubcriptionEmail = async (body: EmailSubscriptionModel) => {
  return axios.post<ConfigURLModel[]>('/event-newsletter', body, {
    headers: {
      'x-organization': ORGANIZATION_CODE,
    },
  })
}

//TICKETS
export const GetTicketList = (filters?: FilterModel) => {
  return axios.post<GlobalSearchModel<TicketListModel>>(`${TICKET_PATH}/list`, filters, {
    headers: {
      'x-organization': ORGANIZATION_CODE,
    },
  })
}
export const ShareTicket = (payload: TicketShareModel) => {
  return axios.post<TicketShareModel>(`${TICKET_PATH}/delegate`, payload, {
    headers: {
      'x-organization': ORGANIZATION_CODE,
    },
  })
}
export const RecallTicket = (ticketCode: string, reason?: string) => {
  return axios.post<TicketShareModel>(
    `${TICKET_PATH}/delegate/cancel`,
    {ticketCode, reason},
    {
      headers: {
        'x-organization': ORGANIZATION_CODE,
      },
    }
  )
}

export const GetTicketByDetail = (code: string) => {
  return axios.get<TicketListModel>(`${TICKET_PATH}/${code}`, {
    headers: {
      'x-organization': ORGANIZATION_CODE,
    },
  })
}

export const GetVoucherDetails = (code: string) => {
  return axios.get<VoucherModel>(`voucher/${code}`, {
    headers: {
      'x-organization': ORGANIZATION_CODE,
      'x-event': EVENT_CODE,
    },
  })
}
