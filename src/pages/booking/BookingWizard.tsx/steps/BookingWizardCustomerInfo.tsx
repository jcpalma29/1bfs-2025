/* eslint-disable react-hooks/exhaustive-deps */
import { SetStateAction, useCallback, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import clsx from "clsx";
// import { AxiosError } from "axios";
import { FormikContextType, useFormik } from "formik";
import * as Yup from "yup";
import { FormStep, StepOrder } from "../BookingWizard";
import { useAuthStepperState } from "../../../../hooks/useAuthStepperState";
import { useOnChange } from "@/hooks/useOnChange";
// import { LoginFields } from "@/components/forms/LoginFields";
import { DigitInput } from "@/components/inputs/DigitInput";
import { LoginHeader } from "@/components/forms/LoginHeader";
import {
  // AuthLogin,
  validateMfa,
  VerifyCustomerBookingAuthToken,
} from "@/redux/axiosCrud";
import { actions } from "@/redux/AuthRedux";
import { Button } from "@/components/button/Button";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { monumentExtendedRegular } from "@/utils/Fonts";
import { Col, Container, Row } from "react-bootstrap";

export interface FormikProps {
  username: string;
  otpValue: string;
}

export const loginSchema = Yup.object().shape({
  username: Yup.string()
    .min(10, "Minimum 10 characters")
    .max(50, "Maximum 50 characters")
    .email()
    .required("Username is required"),
});

export const loginInitialValues: FormikProps = {
  username: "",
  otpValue: "",
};

export interface BookingWizardCustomerInfoProps {
  clickedPrevious: boolean;
  setLoginPrevious: (value: boolean) => void;
  setCurrentStep: (value: SetStateAction<FormStep>) => void;
  handlePreviousClick: () => void;
  handleNextClick: () => void;
  currentStep: FormStep;
  setIsSubmit: (data: boolean) => void;
  setToken: (token: string) => void;
  authToken?: string;
  setAuthToken?: (token: string | undefined) => void;
  otpRef: React.MutableRefObject<HTMLInputElement | null>
}

const BookingWizardCustomerInfo = ({
  clickedPrevious,
  setCurrentStep,
  setLoginPrevious,
  handlePreviousClick,
  handleNextClick,
  currentStep,
  setIsSubmit,
  setToken,
  authToken,
  otpRef,
}: // setAuthToken,
// stepHasErrors,
BookingWizardCustomerInfoProps) => {
  const { loginSubmit, setLoginSubmit, clickedRegister, setClickedRegister } =
    useAuthStepperState();
  // const [authToken, setAuthToken] = useState<string>();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);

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
          setToken(verifiedUser.token);
          if (verifiedUser) {
            dispatch(actions.fulfillUser(verifiedUser.user, verifiedUser.token));
          }
          return data;
        } catch (e) {
          formik.setFieldValue("otpValue", "");
          formik.setStatus("Invalid OTP");
          return false;
        } finally {
          setIsLoading(false);
        }
      }
      return false;
    },
    [dispatch]
  );
  const formik: FormikContextType<FormikProps> = useFormik({
    initialValues: loginInitialValues,
    // validationSchema: loginSchema,
    onSubmit: async (values, { setStatus }) => {
      setStatus("");
      if (values.otpValue && authToken) {
        const isOtpValid = await sendRequestByOTP(
          values.otpValue,
          formik,
          authToken
        );

        if (isOtpValid) {
          // setCurrentStep(FormStep.PRODUCT);
          setIsSubmit(true);
        } else if (!isOtpValid) {
          formik.setFieldValue("otpValue", "");
          formik.setStatus("Invalid OTP");
        }
      } else {
        // try {
        //   const { data, status } = await AuthLogin(values.username);
        //   if (status === 202) {
        //     // setAuthToken(data.token);
        //     otpInputRef.current?.focus();
        //   } else {
        //     dispatch(actions.login(data.token));
        //   }
        // } catch (e: any) {
        //   const responseError: AxiosError<unknown> = e;
        //   if (responseError.response?.status) {
        //     setStatus("Invalid username .");
        //   } else {
        //     setStatus("Something went wrong. Please try again later.");
        //   }
        // }
      }
      setLoginSubmit(false);
    },
  });

  const handleFormKeyPress = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Enter" && authToken) {
      e.preventDefault();
      formik.handleSubmit();
      setLoginSubmit(false);
    }
  };

  const handleOtpChange = useCallback(
    (value: string) => {
      formik.setFieldValue("otpValue", value);
    },
    [formik]
  );

  const button_actions = useMemo(() => {
    const currentStepIndex = StepOrder.indexOf(currentStep);
    // const hasPrevious = currentStepIndex > 0
    const hasNext = currentStepIndex < StepOrder.length - 1;

    return (
      <>
        <div className="row mt-5 mb-3 ">
          <div className="col col-xs-12 col-md">
            {/* {hasPrevious && ( */}
            <Button
              className="w-100"
              variant="info"
              type="button"
              onClick={handlePreviousClick}
              disabled={isLoading}
            >
              <span className={`ps-2  ${monumentExtendedRegular.className}`}>
                Previous
              </span>
            </Button>
            {/* )} */}
          </div>
          {hasNext && (
            <div className="col col-xs-12">
              <Button
                className={`w-100 ${monumentExtendedRegular.className}`}
                variant="primary"
                type="button"
                disabled={isLoading}
                // onKeyPress={handleFormKeyPress}
                onClick={handleNextClick}
              >
                <LoadingSpinner loading={isLoading} spinnerOnly />
                <span className={`ps-2  ${monumentExtendedRegular.className}`}>
                  Next
                </span>
              </Button>
            </div>
          )}
          {!hasNext && (
            <div className="col-xs-12 col-md-6">
              <Button
                className="w-100"
                variant="primary"
                type="submit"
                disabled={!formik.isValid || formik.isSubmitting}
              >
                BOOK
              </Button>
            </div>
          )}
        </div>
        <div className="row g-3"></div>
      </>
    );
  }, [
    currentStep,
    handlePreviousClick,
    handleFormKeyPress,
    handleNextClick,
    formik.isValid,
    formik.isSubmitting,
  ]);

  useOnChange(loginSubmit, () => {
    if (loginSubmit) {
      formik.handleSubmit();
      setLoginSubmit(false);
    }
  });

  useOnChange(clickedRegister, () => {
    if (clickedRegister) {
      setClickedRegister(false);
    }
  });

  useOnChange(clickedPrevious, () => {
    if (clickedPrevious && !authToken) {
      setLoginPrevious(false);
      setCurrentStep(FormStep.PRODUCT);
      handleBack();
    } else if (clickedPrevious) {
      setCurrentStep(FormStep.LOGIN);
      setLoginPrevious(false);
      handleBack();
    }
  });

  // const loginFields = useMemo(() => {
  //   if (!authToken) {
  //     return <LoginFields formik={formik} />;
  //   }
  // }, [authToken, formik]);

  const otpFields = useMemo(() => {
    const isShown = Boolean(authToken);
    return (
      <div className={clsx({ "d-none": !isShown })}>
        <DigitInput
          ref={otpRef}
          className="mt-5"
          value={formik.values.otpValue}
          onChange={handleOtpChange}
          length={OTP_LENGTH}
        />
      </div>
    );
  }, [authToken, formik.values.otpValue, handleOtpChange]);

  const handleBack = useCallback(() => {
    formik.resetForm();
  }, [formik]);
  return (
    <Container>
      <Row className="justify-content-center align-items-center">
        <Col xs={12} sm={11} md={10} lg={8}>
          <div
            className="bg-body rounded shadow-sm p-10 p-lg-15 signin-frm"
            style={{ margin: "auto" }}
          >
            <form
              className={clsx("form w-100", "login-form")}
              onSubmit={formik.handleSubmit}
              onKeyPress={handleFormKeyPress}
              noValidate
              id="kt_login_signin_form"
            >
              <LoginHeader authToken={authToken} />

              {formik.status && (
                <div className="mb-lg-15 alert alert-danger text-danger">
                  <div className="alert-text font-weight-bold">
                    {formik.status}
                  </div>
                </div>
              )}
              {/* {loginFields} */}
              {otpFields}
            </form>
            <div className="action-form">{button_actions}</div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

const OTP_LENGTH = 6;

export default BookingWizardCustomerInfo;
