import { Layout } from "@/components/Layout";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import { Button, Col, Container, Row } from "react-bootstrap";
import { DefaulLayoutData, DefaulLayoutDataProps } from "@/data";
import { FaqModel } from "@/data/types/Faq";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import FloatingButton from "@/components/FloatingButton/FloatingButton";
import { FormikContextType, useFormik } from "formik";
import { useFormikLogin } from "@/hooks/useFormikLogin";
import { LoginHeader } from "@/components/forms/LoginHeader";
import { monumentExtendedRegular } from "@/utils/Fonts";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import * as Yup from "yup";
import clsx from "clsx";
import { DigitInput } from "@/components/inputs/DigitInput";
import { AxiosError } from "axios";
import { AuthLogin } from "@/redux/axiosCrud";
import { useDispatch } from "react-redux";
import { actions } from "@/redux/AuthRedux";
import { useRouter } from "next/router";
import { LoginFields } from "@/components/forms/LoginFields";

export interface FormikProps {
  username: string;
  otpValue: string;
}

export const loginInitialValues: FormikProps = {
  username: "",
  otpValue: "",
};

interface PageProps {
  appData?: DefaulLayoutDataProps;
  faq?: FaqModel[];
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData();
    return { props: { appData } };
  } catch (er) {
    return {};
  }
};

export const loginSchema = Yup.object().shape({
  username: Yup.string()
    .max(50, "Maximum 50 characters")
    .email("Email must be valid")
    .required("Email is required"),
});

const LoginPage = ({ appData }: PageProps) => {
  const [authToken, setAuthToken] = useState<string>();
  const otpInputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const formikSubmit = useFormikLogin({
    setAuthToken,
  });

  const formik: FormikContextType<FormikProps> = useFormik({
    initialValues: loginInitialValues,
    validationSchema: loginSchema,
    onSubmit: async (values, { setStatus }) => {
      setStatus("");
      setLoading(true);
      try {
        if (values.otpValue && authToken) {
          const isOtpValid = await formikSubmit.sendRequestByOTP(
            values.otpValue,
            formik,
            authToken
          );
          if (isOtpValid) {
            router.push("/portal/tickets");
          } else if (!isOtpValid) {
            formik.setFieldValue("otpValue", "");
            formik.setStatus("Invalid OTP!");
          }
        } else {
          try {
            const { data, status } = await AuthLogin(values.username);
            if (status === 202) {
              setAuthToken(data.token);
              otpInputRef.current?.focus();
            } else {
              dispatch(actions.login(data.token));
            }
          } catch (e: any) {
            const responseError: AxiosError<unknown> = e;
            if (responseError.response?.status) {
              setStatus("Invalid Email.");
            } else {
              setStatus("Something went wrong. Please try again later.");
            }
          }
        }
      } catch (e) {
        setStatus("Something went wrong. Please try again later.");
        return false;
      } finally {
        setLoading(false);
      }
    },
  });

  const handleOtpChange = useCallback(
    (value: string) => {
      formik.setFieldValue("otpValue", value);
    },
    [formik]
  );

  const handlePreviousClick = useCallback(() => {
    setAuthToken("");
    formik.resetForm();
  }, [formik]);

  const loginFields = useMemo(() => {
    if (!authToken) {
      return <LoginFields formik={formik} />;
    }
  }, [formik, authToken]);

  const otpFields = useMemo(() => {
    const isShown = Boolean(authToken);
    return (
      <div className={clsx({ "d-none": !isShown })}>
        <DigitInput
          ref={otpInputRef}
          className="mt-5"
          value={formik.values.otpValue}
          onChange={handleOtpChange}
          length={OTP_LENGTH}
        />
      </div>
    );
  }, [authToken, formik.values.otpValue, handleOtpChange]);

  useEffect(() => {
    if (authToken) {
      otpInputRef.current?.focus();
    }
  }, [authToken]);
  return (
    <div className="booking-background-wrapper">
      <Layout appData={appData}>
        <Container fluid="xl">
          <Row>
            <Col>
              <NavHeader />
            </Col>
          </Row>
          <Row>
            <Col md={8} className="mx-auto my-5">
              <Container className="faq-page-white p-2 mb-5">
                <form
                  className="form w-100"
                  onSubmit={formik.handleSubmit}
                  noValidate
                  id="kt_login_signin_form"
                >
                  <Row className="d-flex faq-col">
                    <div className="pt-3">
                      <LoginHeader authToken={authToken} />
                    </div>
                    {formik.status && (
                      <div className="my-3 text-danger">
                        <div className="alert-text font-weight-bold">
                          {formik.status}
                        </div>
                      </div>
                    )}
                    {loginFields}
                    {otpFields}

                    <Row className="py-4">
                      <Col md={6}>
                        {authToken && (
                          <Button
                            className="w-100"
                            variant="info"
                            type="button"
                            onClick={handlePreviousClick}
                            disabled={formikSubmit.isLoading || loading}
                          >
                            <span
                              className={`ps-2  ${monumentExtendedRegular.className}`}
                            >
                              Previous
                            </span>
                          </Button>
                        )}
                      </Col>
                      <Col md={6}>
                        <Button
                          className={`w-100  ${monumentExtendedRegular.className}`}
                          variant="white"
                          style={{
                            border: "none",
                          }}
                          type="submit"
                          disabled={
                            formikSubmit.isLoading || !formik.isValid || loading
                          }
                        >
                          <LoadingSpinner
                            loading={formikSubmit.isLoading}
                            spinnerOnly
                          />
                          <span
                            className={`ps-2 ${monumentExtendedRegular.className}`}
                          >
                            {!authToken ? "Next" : "Submit"}
                          </span>
                        </Button>
                      </Col>
                    </Row>
                  </Row>
                </form>
              </Container>
            </Col>
          </Row>
        </Container>
        <FloatingButton />
      </Layout>
    </div>
  );
};

export default LoginPage;

const OTP_LENGTH = 6;
