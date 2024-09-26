import { Button, Col, Container, Row } from "react-bootstrap";
import { TextInput } from "../textInput/TextInput";
import { robotoCondensed, robotoCondensedBold } from "@/utils/Fonts";
import { useFormik } from "formik";
import * as yup from "yup";
import { SetStateAction, useCallback, useState } from "react";
import { useFormikTextInputHelpers } from "@/hooks/useFormikTextInputHelpers";
import { LoadingSpinner } from "../LoadingSpinner";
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
        console.log("status", status);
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

  const handleClickRegister = useCallback(() => {
    regformik.handleSubmit();
  }, [regformik]);

  return isRegistration ? (
    <FormRegister
      countries={countries}
      setCurrentStep={setCurrentStep}
      productItems={productItems}
      setAuthToken={setAuthToken}
    />
  ) : (
    <Container fluid className="px-0">
      <Row className="gy-3">
        <Col>
          <Container fluid className="registration-form pb-3 px-0">
            <Row>
              <Col xs={12} sm={8} className="offset-xs-4 offset-md-2">
                <TextInput
                  isRequired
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
        <Col xs={12} className="text-right">
          <Button
            size="lg"
            className="btn-action px-5"
            disabled={
              !regformik.isValid || regformik.isSubmitting || productItems === 0
            }
            onClick={handleClickRegister}
          >
            <LoadingSpinner loading={isLoading} spinnerOnly />
            LOGIN
          </Button>
        </Col>
      </Row>
      <Row className="gy-3 py-3">
        <Col>
          <Container fluid>
            <Row>
              <Col>
                <Row className="align-items-baseline">
                  <hr className="col-5 text-left border-3 border-dark "></hr>
                  <Col className="col-2 text-center">
                    <span>OR</span>
                  </Col>
                  <hr className="col-5 text-right border-3 border-dark"></hr>
                </Row>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
      <Row className="gy-3 py-3">
        <Col>
          <Container fluid>
            <Row>
              <Col className=" text-center">
                <Button
                  size="lg"
                  className="btn-action px-5 w-50"
                  disabled={productItems === 0}
                  onClick={() => setRegistration(true)}
                >
                  <LoadingSpinner loading={isLoading} spinnerOnly />
                  REGISTER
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
