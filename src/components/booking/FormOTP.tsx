import { Button, Col } from "react-bootstrap";
import { useCallback, useRef, useState } from "react";
import { DigitInput } from "../inputs/DigitInput";
import { FormikContextType, useFormik } from "formik";
import { robotoCondensed, robotoCondensedBold } from "@/utils/Fonts";
import { LoadingSpinner } from "../LoadingSpinner";
import * as yup from "yup";
import { useAlerts } from "../alerts/useAlerts";
import {
  CreateBooking,
  validateMfa,
  VerifyCustomerBookingAuthToken,
} from "@/redux/axiosCrud";
import { useDispatch } from "react-redux";
import { actions } from "@/redux/AuthRedux";
import { EVENT_CODE } from "@/config/env";
import { CartItem } from "@/data/types/Booking";

interface SectionProps {
  authToken?: string;
  cartItem: CartItem[];
}

const FormOTP = ({ authToken, cartItem }: SectionProps) => {
  const { pushError } = useAlerts();
  const dispatch = useDispatch();
  const otpInputRef = useRef<HTMLInputElement | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: otpInitialValues,
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true);
      try {
        if (values.otpValue && authToken) {
          const { data, verifiedUser } = await sendRequestByOTP(
            values.otpValue,
            formik,
            authToken
          );

          if (data && verifiedUser) {
            handleBookTicket(verifiedUser.token);
          } else if (!data) {
            formik.setFieldValue("otpValue", "");
            formik.setStatus("Invalid OTP");
            setIsLoading(false);
          }
        }
      } catch (e: any) {
        pushError(e);
        setIsLoading(false);
      }
    },
    validateOnMount: true,
  });

  const handleBookTicket = useCallback(
    (verifiedUserToken: string) => {
      const bookTicket = async () => {
        try {
          const eventCode = EVENT_CODE;
          const payload: BookingModelCreateParams = {
            eventCode: eventCode,
            products: cartItem.map((item: CartItem) => ({
              code: item.code,
              qty: item.qty,
            })),
          };

          const response = await CreateBooking(payload, verifiedUserToken);
          if (response.data.sessionUrl) {
            setIsLoading(false);
            window.location.href = response.data.sessionUrl;
          } else {
            console.error("Session URL is not available");
            setIsLoading(false);
          }
          formik.resetForm();
        } catch (error) {
          setIsLoading(false);
        }
      };

      bookTicket();
    },
    [cartItem, formik]
  );

  const sendRequestByOTP = useCallback(
    async (
      otp: string,
      formik: FormikContextType<FormikProps>,
      authToken: string
    ) => {
      if (otp && authToken) {
        setIsLoading(true);
        try {
          const { data } = await validateMfa(otp, authToken);
          dispatch(actions.login(data.token));
          const verifiedUser = await VerifyCustomerBookingAuthToken(data.token);
          if (verifiedUser) {
            dispatch(actions.fulfillUser(verifiedUser.user, verifiedUser.token));
          }
          return { data, verifiedUser };
        } catch (e) {
          formik.setFieldValue("otpValue", "");
          formik.setStatus("Invalid OTP");
          return { data: undefined };
          setIsLoading(false);
        }
      }
      return { data: undefined };
    },
    [dispatch]
  );

  const handleOtpChange = useCallback(
    (value: string) => {
      formik.setFieldValue("otpValue", value);
    },
    [formik]
  );

  const handleClickVerify = useCallback(() => {
    formik.handleSubmit();
  }, [formik]);

  return (
    <div className="text-center">
      <div className="text-center mt-5 mb-4">
        <h1 className={`text-dark mb-3 ${robotoCondensedBold.className}`}>
          ENTER ONE-TIME PASSCODE
        </h1>
        <div className={`text-gray-400 fs-3 ${robotoCondensed.className}`}>
          Check your email for the OTP
        </div>
      </div>
      <DigitInput
        ref={otpInputRef}
        className="mb-5 mx-auto mw-500px"
        value={formik.values.otpValue}
        onChange={handleOtpChange}
        length={6}
        shouldAutoFocus
      />
      <Col xs={12} className="text-center pt-4">
        <Button
          size="lg"
          className="btn-action px-5"
          disabled={
            !formik.isValid ||
            formik.isSubmitting ||
            formik.values.otpValue.length < 6 ||
            isLoading
          }
          onClick={handleClickVerify}
        >
          <LoadingSpinner loading={isLoading} spinnerOnly />
          VERIFY
        </Button>
      </Col>
    </div>
  );
};

const validationSchema = yup.object().shape({
  otpValue: yup.string().required("Please enter OTP"),
});

export interface FormikProps {
  otpValue: string;
}
export const otpInitialValues: FormikProps = {
  otpValue: "",
};

export interface BookingModelCreateParams {
  eventCode: string;
  products: ProductModel[];
}

interface ProductModel {
  code: string;
  qty: number;
}

export default FormOTP;
