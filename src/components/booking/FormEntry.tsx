import { Button, Col, Container, Row, Spinner } from "react-bootstrap";
import { TextInput } from "../textInput/TextInput";
import { robotoCondensed, robotoCondensedBold } from "@/utils/Fonts";
import { useFormik } from "formik";
import * as yup from "yup";
import { SetStateAction, useCallback, useState } from "react";
import { useFormikTextInputHelpers } from "@/hooks/useFormikTextInputHelpers";
import { useAlerts } from "../alerts/useAlerts";
import { AuthLogin } from "@/redux/axiosCrud";
import { actions } from "@/redux/AuthRedux";
import { FormStep } from "@/data/types/Booking";
import { useDispatch } from "react-redux";
import { AxiosError } from "axios";
import { Country } from "@/data/types/Country";
import FormRegister from "./FormRegister";

interface ComponentProps {
  countries: Country[];
  setCurrentStep: (value: SetStateAction<FormStep>) => void;
  productItems: number;
  setAuthToken: (token: string) => void;
}

const FormEntry = ({
  countries,
  setCurrentStep,
  productItems,
  setAuthToken,
}: ComponentProps) => {
  const { pushError } = useAlerts();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistration, setRegistration] = useState(false);

  const regformik = useFormik({
    initialValues: INITIAL_VALUES,
    validationSchema,
    onSubmit: async (values, { setStatus }) => {
      setStatus("");
      setIsLoading(true);
      try {
        const { data, status } = await AuthLogin(values.email);
        if (status === 202) {
          setCurrentStep(FormStep.CONFIRM);
          setAuthToken(data.token);
        } else {
          dispatch(actions.login(data.token));
        }
      } catch (e: any) {
        const responseError: AxiosError<unknown> = e;
        if (responseError.response?.status) {
          pushError(e);
          setStatus("Invalid Email.");
        } else {
          setStatus("Something went wrong. Please try again later.");
        }
      } finally {
        setIsLoading(false);
      }
    },
    validateOnMount: true,
  });

  const textInputHelpers = useFormikTextInputHelpers(regformik);

  const handleClickLogin = useCallback(() => {
    regformik.handleSubmit();
  }, [regformik]);

  return isRegistration ? (
    <FormRegister
      countries={countries}
      setCurrentStep={setCurrentStep}
      productItems={productItems}
      setAuthToken={setAuthToken}
      backToLogin={setRegistration}
    />
  ) : (
    <Container fluid className="px-0 mt-3">
      <Row className="gy-3">
        <Col xs={12}>
          <Container fluid className="pb-3 px-0">
            <Row>
              <Col xs={12} sm={8} className="mx-auto">
                <h1 className={`mb-4 ${robotoCondensedBold.className}`}>
                  LOGIN
                </h1>
              </Col>
              <Col xs={12} sm={8} className="mx-auto">
                <TextInput
                  placeholder="Enter a valid Email"
                  label="Email"
                  noMargin
                  labelClassName={`${robotoCondensedBold.className}`}
                  inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                  errorClassName={`${robotoCondensed.className}`}
                  {...textInputHelpers.getProps("email")}
                />
              </Col>
            </Row>
          </Container>
        </Col>
        <Col xs={12} className="text-center">
          <Button
            size="lg"
            className="nav-booking px-5 mw-220px"
            disabled={
              !regformik.isValid || regformik.isSubmitting || productItems === 0
            }
            onClick={handleClickLogin}
          >
            {isLoading && (
              <Spinner
                className="me-2"
                animation="grow"
                size="sm"
                variant="primary"
              />
            )}
            <span className={`${robotoCondensedBold.className} fs-5`}>
              LOGIN
            </span>
          </Button>
        </Col>
        <Col xs={12}>
          <Container fluid className="my-3">
            <Row>
              <Col>
                <Row className="align-items-center justify-content-center">
                  <hr className="col-2 text-left border-1 border-dark m-0"></hr>
                  <Col className="col-1 text-center px-0">
                    <span className={`fs-6 ${robotoCondensed.className}`}>
                      OR
                    </span>
                  </Col>
                  <hr className="col-2 text-right border-1 border-dark m-0"></hr>
                </Row>
              </Col>
            </Row>
          </Container>
        </Col>
        <Col xs={12}>
          <Container fluid>
            <Row>
              <Col className=" text-center">
                <Button
                  size="lg"
                  className={`nav-booking mb-5 px-5 mw-220px`}
                  disabled={productItems === 0 || isLoading}
                  onClick={() => setRegistration(true)}
                >
                  <span className={`${robotoCondensedBold.className} fs-5`}>
                    REGISTER
                  </span>
                </Button>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export const getPayload = (customer: CustomerInformation) => {
  const formData = new FormData();
  formData.append("email", customer.email);
  return formData;
};

interface CustomerInformation {
  email: string;
}

const INITIAL_VALUES: CustomerInformation = {
  email: "",
};

const validationSchema = yup.object().shape({
  email: yup
    .string()
    .required("Please enter an email")
    .email("Please enter a valid email"),
});

export default FormEntry;
