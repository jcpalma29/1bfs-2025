import { Button, Col, Container, Row, Stack } from "react-bootstrap";
import { DefaulLayoutData, DefaulLayoutDataProps } from "@/data";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FormikContextType, useFormik } from "formik";
import { useFormikLogin } from "@/hooks/useFormikLogin";
import { LoginHeader } from "@/components/forms/LoginHeader";
import { monumentExtendedRegular, robotoCondensed } from "@/utils/Fonts";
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
import Link from "next/link";
import { KTSVG } from "@/components/icon/KSTVG";

export interface FormikProps {
  username: string;
  otpValue: string;
}

interface PageProps {
  appData?: DefaulLayoutDataProps;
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

  const loginInitialValues: FormikProps = {
    username: "",
    otpValue: "",
  };

  const validate = (values: FormikProps) => {
    const errors: Partial<FormikProps> = {};

    if (!values.username) {
      errors.username = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.username)
    ) {
      errors.username = "Email must be valid";
    }

    if (authToken && !values.otpValue) {
      errors.otpValue = "OTP is required";
    }

    return errors;
  };

  const formik: FormikContextType<FormikProps> = useFormik({
    initialValues: loginInitialValues,
    validationSchema: loginSchema,
    validate,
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
          className="mx-auto mw-500px"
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
    <div className="booking-background-wrapper d-flex align-items-center justify-content-center vh-100">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} className="mb-5 pt-3">
            <Link href="/" className="d-block text-center">
              <KTSVG path="/static/icons/logo.svg" svgClassName="h-50 w-50" />
            </Link>
          </Col>
        </Row>
        <Row className="justify-content-center">
          <Col md={8} sm={10} xs={12}>
            <Container className="faq-page-white p-4">
              <form
                className="form w-100"
                onSubmit={(e) => {
                  e.preventDefault();
                  formik.handleSubmit(e);
                }}
                noValidate
                id="kt_login_signin_form"
              >
                <Row className="d-flex flex-column align-items-center justify-content-center">
                  <LoginHeader authToken={authToken} />

                  {formik.status && (
                    <div
                      className={`my-3 text-danger ${robotoCondensed.className}`}
                    >
                      <div className="alert-text font-weight-bold">
                        {formik.status}
                      </div>
                    </div>
                  )}

                  <Col>{loginFields}</Col>

                  <Col xs={12} sm={8} md={6} className="text-center">
                  <Container>
                    {otpFields}
                    </Container>
                  </Col>

                  <Row className="py-3">
                    <Col xs={12} className="text-center">
                      <Button
                        className="nav-booking"
                        size="lg"
                        variant="white"
                        style={{ border: "none" }}
                        type="submit"
                        disabled={
                          formikSubmit.isLoading ||
                          !formik.isValid ||
                          loading ||
                          (Boolean(authToken) &&
                            !Boolean(formik.values.otpValue)) ||
                          !Boolean(formik.values.username)
                        }
                      >
                        <LoadingSpinner
                          loading={formikSubmit.isLoading}
                          spinnerOnly
                        />
                        <span className={`${robotoCondensed.className}`}>
                          {!authToken ? "CONTINUE" : "VALIDATE"}
                        </span>
                      </Button>
                    </Col>
                  </Row>
                </Row>
              </form>
            </Container>
          </Col>
        </Row>
        <Row className="justify-content-center mt-5">
          <Col className="text-center">
            <h5
              className={`text-white fs-18px ${monumentExtendedRegular.className}`}
            >
              CONTACT & FOLLOW
            </h5>
            <div className="mb-3">
              <Link
                href="mailto:Hello@1billionsummit.com"
                className={`text-white text-decoration-none ${robotoCondensed.className}`}
              >
                Hello@1billionsummit.com
              </Link>
            </div>
            <Stack
              direction="horizontal"
              gap={{ xs: 3, sm: 1, md: 3 }}
              className="justify-content-center mb-2"
            >
              {appData?.config?.FACEBOOK_LINK && (
                <Link
                  href={appData?.config.FACEBOOK_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/fb.svg" />
                </Link>
              )}

              {appData?.config?.INSTAGRAM_LINK && (
                <Link
                  href={appData?.config.INSTAGRAM_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/instagram.svg" />
                </Link>
              )}

              {appData?.config?.TWITTER_LINK && (
                <Link
                  href={appData?.config.TWITTER_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/twitter.svg" />
                </Link>
              )}

              {appData?.config?.TIKTOK_LINK && (
                <Link
                  href={appData?.config.TIKTOK_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/tiktok.svg" />
                </Link>
              )}

              {appData?.config?.LINKEDIN_LINK && (
                <Link
                  href={appData?.config.LINKEDIN_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/linkedIn.svg" />
                </Link>
              )}

              {appData?.config?.YOUTUBE_LINK && (
                <Link
                  href={appData?.config.YOUTUBE_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/youtube.svg" />
                </Link>
              )}
            </Stack>
            <Link
              href="https://solaax.com"
              target="_blank"
              className="d-block text-center"
            >
              <KTSVG
                path="/static/icons/solaax.svg"
                svgClassName="w-100px mx-auto"
              />
            </Link>
            <Link
              href="/"
              className="d-block text-center pt-3"
              style={{
                textDecoration: "none",
              }}
            >
              <KTSVG
                path="/static/images/icons/back.svg"
                svgClassName="svg-middle"
              />
              <span className={`ps-2 ${monumentExtendedRegular.className}`}>
                RETURN TO SITE
              </span>
            </Link>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default LoginPage;

const OTP_LENGTH = 6;
