import { BookingModelCreateParams } from "@/components/models/BookingModel";
import { ProductCategoryModel } from "@/components/models/ProductCategoryModel";
import {
  ConfigURLModel,
  EmailSubscriptionModel,
} from "@/components/models/FooterModel";
import { ORGANIZATION_CODE } from "@/config/env";
import axios from "axios";
import { AuthModel } from "@/components/models/AuthModel";
import { ISOCountryModel } from "@/components/models/ISOCountryModel";

const AUTH_BASE_PATH = "/auth";

//AUTH

export const SignUpCustomer = (data: FormData) =>
  axios.post<AuthModel>(`${AUTH_BASE_PATH}/sign-up-profile`, data, {
    headers: {
      "x-organization": ORGANIZATION_CODE,
      'Content-Type': 'multipart/form-data',
    },
  });

export const AuthLogin = (username: string) =>
  axios.post<AuthModel>(
    `${AUTH_BASE_PATH}/login`,
    { username },
    {
      headers: {
        "x-organization": ORGANIZATION_CODE,
      },
    }
  );

export const validateMfa = (mfa: string, authToken: string) =>
  axios.post(
    `${AUTH_BASE_PATH}/validate-mfa`,
    { mfa },
    {
      headers: {
        Authorization: `Bearer ${authToken}`,
        "x-organization": ORGANIZATION_CODE,
      },
    }
  );

export const VerifyCustomerBookingAuthToken = async (authToken: string) => {
  try {
    const response = await axios.get<AuthModel>(
      `${AUTH_BASE_PATH}/verify-token`,
      {
        headers: {
          Authorization: `Bearer ${authToken}`,
          "x-organization": ORGANIZATION_CODE,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error verifying token:", error);
    throw error;
  }
};
//BOOKING
export const GetProductCategories = (eventCode: string) => {
  return axios.get<ProductCategoryModel[]>(`/product/grouped/${eventCode}`, {
    headers: {
      "x-organization": ORGANIZATION_CODE,
    },
  });
};
export const CreateBooking = (data?: BookingModelCreateParams, authToken?: string) =>
  axios.post(`/booking`, data, {
    headers: {
      Authorization: `Bearer ${authToken}`,
      "x-organization": ORGANIZATION_CODE,
    },
  });


//REGISTRATION
export const GetCountries = () => {
  return axios.get<ISOCountryModel[]>(`${AUTH_BASE_PATH}/country`, {
    headers: {
      "x-organization": ORGANIZATION_CODE,
    },
  });
};

export const getSocialMediaLinks = async () => {
  return axios.get<ConfigURLModel[]>("/config-group/app", {
    headers: {
      "x-organization": ORGANIZATION_CODE,
    },
  });
};

export const postSubcriptionEmail = async (body: EmailSubscriptionModel) => {
  return axios.post<ConfigURLModel[]>("/event-newsletter", body, {
    headers: {
      "x-organization": ORGANIZATION_CODE,
    },
  });
};
