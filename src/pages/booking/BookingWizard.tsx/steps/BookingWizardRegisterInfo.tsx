import { SetStateAction, useCallback, useMemo, useState } from "react";
import { useFormik } from "formik";
import { FormStep, StepOrder } from "../BookingWizard";

import * as yup from "yup";
import { useAuthStepperState } from "../../../../hooks/useAuthStepperState";
import { useAlerts } from "@/components/alerts/useAlerts";
import { EVENT_CODE } from "@/config/env";
import { SignUpCustomer } from "@/redux/axiosCrud";
import { useOnChange } from "@/hooks/useOnChange";
import { useFormikTextInputHelpers } from "@/hooks/useFormikTextInputHelpers";
import { TextInput } from "@/components/textInput/TextInput";
import clsx from "clsx";
import { LoginHeader } from "@/components/forms/LoginHeader";
import { Button } from "@/components/button/Button";
import { monumentExtendedRegular, robotoCondensed } from "@/utils/Fonts";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Container, Row, Col } from "react-bootstrap";
import Link from "next/link";

export interface RegistrationCustomerInformationValues {
  firstName: string;
  lastName: string;
  email: string;
}

export interface BookingWizardRegisterInfoProps {
  clickedPrevious: boolean;
  setRegisterPrevious: (value: boolean) => void;
  setCurrentStep: (value: SetStateAction<FormStep>) => void;
  handlePreviousClick: () => void;
  handleNextClick: () => void;
  currentStep: FormStep;
  setAuthToken: (token: string) => void;
}

const BookingWizardRegisterInfo = ({
  clickedPrevious,
  setCurrentStep,
  setRegisterPrevious,
  handlePreviousClick,
  handleNextClick,
  currentStep,
  setAuthToken,
}: BookingWizardRegisterInfoProps) => {
  const { registerSubmit, setClickedRegister, setRegisterSubmit } =
    useAuthStepperState();
  const { pushError } = useAlerts();
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isLoad, setIsLoad] = useState(false);
  const event = EVENT_CODE;

  const regformik = useFormik({
    initialValues: INITIAL_VALUES,
    validationSchema,
    onSubmit: async (values) => {
      if (event) {
        setIsLoad(true);
        try {
          const payload = getPayload(values);
          const { data } = await SignUpCustomer(payload);
          setAuthToken(data.token);
          setHasSubmitted(true);
          setCurrentStep(FormStep.LOGIN);
        } catch (e: any) {
          pushError(e);
        } finally {
          setIsLoad(false);
        }

        setClickedRegister(false);
        setRegisterSubmit(false);
      }
    },
    validateOnMount: true,
  });
  const textInputHelpers = useFormikTextInputHelpers(regformik);

  useOnChange(registerSubmit, () => {
    if (registerSubmit) {
      regformik.handleSubmit();
      setClickedRegister(false);
      setRegisterSubmit(false);
    }
  });
  useOnChange(clickedPrevious, () => {
    if (clickedPrevious && !hasSubmitted) {
      setRegisterPrevious(false);
      setCurrentStep(FormStep.PRODUCT);
      setClickedRegister(false);
      handleBack();
    } else if (clickedPrevious) {
      setCurrentStep(FormStep.LOGIN);
      setClickedRegister(false);
      setRegisterPrevious(false);
      handleBack();
    }
  });

  const handleBack = useCallback(() => {
    regformik.resetForm();
    setAuthToken("");
  }, [regformik, setAuthToken]);

  const button_actions = useMemo(() => {
    const currentStepIndex = StepOrder.indexOf(currentStep);
    // const hasPrevious = currentStepIndex > 0
    const hasNext = currentStepIndex < StepOrder.length - 1;

    // const handleFormKeyPress = (e: React.KeyboardEvent<HTMLFormElement>) => {
    //   if (e.key === "Enter" ) {
    //     e.preventDefault();
    //     regformik.handleSubmit();
    //   }
    // };

    return (
      <>
        <div className="row mt-5 mb-3 ">
          <div className="col col-xs-12 col-md">
            {/* {hasPrevious && ( */}
            <Link href={""}>
              <Button
                className="w-100"
                variant="info"
                type="button"
                onClick={handlePreviousClick}
              >
                <span className={`ps-2  ${monumentExtendedRegular.className}`}>
                  Back
                </span>
              </Button>
            </Link>
            {/* )} */}
          </div>
          {hasNext && (
            <div className="col col-xs-12">
              <Button
                className={`w-100`}
                variant="primary"
                type="button"
                disabled={isLoad}
                // onKeyPress={handleFormKeyPress}
                onClick={handleNextClick}
              >
                <LoadingSpinner loading={isLoad} spinnerOnly />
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
                disabled={!regformik.isValid || regformik.isSubmitting}
              >
                BOOK
              </Button>
            </div>
          )}
        </div>
        <div className="row g-3"></div>
      </>
    );
  }, [currentStep, handlePreviousClick, handleNextClick, regformik, isLoad]);

  return (
    <Container>
      <Row className="justify-content-center align-items-center">
        <Col xs={12} sm={10} md={8} lg={6}>
          <div
            className="bg-body rounded shadow-sm p-10 p-lg-15 signup-frm"
            style={{ margin: "auto" }}
          >
            <div className="bg-body rounded">
              <form
                className={clsx("form w-100", "p-4")}
                onSubmit={regformik.handleSubmit}
                noValidate
                id="kt_login_signin_form"
              >
                <LoginHeader authToken="" isSignup />
                <div className="row">
                  <div className="col-12">
                    <TextInput
                      placeholder="Enter First Name"
                      label="First Name"
                      labelClassName={`${monumentExtendedRegular.className}`}
                      inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                      errorClassName={`${robotoCondensed.className}`}
                      {...textInputHelpers.getProps("firstName")}
                    />
                  </div>
                  <div className="col-12">
                    <TextInput
                      placeholder="Enter Last Name"
                      label="Last Name"
                      labelClassName={`${monumentExtendedRegular.className}`}
                      inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                      errorClassName={`${robotoCondensed.className}`}
                      {...textInputHelpers.getProps("lastName")}
                    />
                  </div>
                  <div className="col-12">
                    <TextInput
                      placeholder="Enter a valid Email"
                      label="Email"
                      labelClassName={`${monumentExtendedRegular.className}`}
                      inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                      errorClassName={`${robotoCondensed.className}`}
                      {...textInputHelpers.getProps("email")}
                    />
                  </div>
                </div>
              </form>
              <div className="action-form">{button_actions}</div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export const getPayload = (customer: RegistrationCustomerInformationValues) => {
  const payload: CreateCustomerParams = {
    firstName: customer.firstName,
    lastName: customer.lastName,
    email: customer.email,
  };

  return payload;
};

export const INITIAL_VALUES: RegistrationCustomerInformationValues = {
  firstName: "",
  lastName: "",
  email: "",
};

export const validationSchema = yup.object().shape({
  email: yup
    .string()
    .required("Please enter an email")
    .email("Please enter a valid email"),
  firstName: yup.string().required("Please enter first name"),
  lastName: yup.string().required("Please enter last name"),
});

export interface CreateCustomerParams {
  firstName: string;
  lastName: string;
  email: string;
}

export default BookingWizardRegisterInfo;
