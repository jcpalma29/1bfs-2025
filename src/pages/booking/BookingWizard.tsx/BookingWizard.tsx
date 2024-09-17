import { useAlerts } from "@/components/alerts/useAlerts";
import { EVENT_CODE } from "@/config/env";
import { useDebounce } from "@/hooks/useDebounce";
import { useOnChange } from "@/hooks/useOnChange";
import { useFormik } from "formik";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as yup from "yup";
import BookingWizardProductInfo, {
  BookingWizardProductInfoValues,
} from "./steps/BookingWizardProductInfo";

import { useAuthStepperState } from "../../../hooks/useAuthStepperState";
import { CreateBooking } from "@/redux/axiosCrud";
import { useRouter } from "next/router";
import BookingWizardCustomerInfo from "./steps/BookingWizardCustomerInfo";
import BookingWizardRegisterInfo from "./steps/BookingWizardRegisterInfo";

export enum FormStep {
  PRODUCT = "PRODUCT",
  LOGIN = "LOGIN",
  SIGNUP = "SIGNUP",
  PAYMENT = "PAYMENT",
}

export const StepOrder = [
  FormStep.PRODUCT,
  FormStep.LOGIN,
  FormStep.SIGNUP,
  FormStep.PAYMENT,
];

export interface BookingWizardFormValues
  extends BookingWizardProductInfoValues {}

const BookingWizard = () => {
  const {
    setRegisterSubmit,
    clickedRegister,
    setClickedRegister,
    setLoginSubmit,
    // setResetSubmit,
  } = useAuthStepperState();
  const [currentStep, setCurrentStep] = useState(FormStep.PRODUCT);
  const router = useRouter();
  const { pushError } = useAlerts();
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const eventCode = EVENT_CODE;
  const [loginPrevious, setLoginPrevious] = useState(false);
  const [isSubmit, setIsSubmit] = useState(false);
  const [isBookingSubmitted, setIsBookingSubmitted] = useState(false);
  const [registerPrevious, setRegisterPrevious] = useState(false);
  const [token, setToken] = useState("");
  const [authToken, setAuthToken] = useState<string | undefined>();
  const otpInputRef = useRef<HTMLInputElement | null>(null);

  const formik = useFormik({
    initialValues: INITIAL_VALUES,
    onSubmit: async (values) => {
      if (eventCode) {
        try {
          const payload = getPayload(values, eventCode);
          await CreateBooking(payload); 
          setHasSubmitted(true);
        } catch (e: any) {
          pushError(e);
        }
      }
    },
    validationSchema,
    validateOnMount: true,
  });

  useOnChange(clickedRegister, () => {
    if (clickedRegister) {
      setCurrentStep(FormStep.SIGNUP);
    }
  });

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    if (query.get("success")) {
      router.push("/success");
      console.log("Order placed! You will receive an email confirmation.");
    }

    if (query.get("canceled")) {
      router.push("/cancelled");
      console.log(
        "Order canceled -- continue to shop around and checkout when you’re ready."
      );
    }
  }, [router]);

  const handleBookTicket = useCallback(() => {
    const bookTicket = async () => {
      try {
        const eventCode = EVENT_CODE;

        const payload: BookingModelCreateParams = {
          products: formik.values.products,
          eventCode,
        };
        const response = await CreateBooking(payload, token);

        if (response.data.sessionUrl) {
          window.location.href = response.data.sessionUrl;

        } else {
          console.error("Session URL is not available");
        }
        setIsBookingSubmitted(true)
      } catch (error) {
        console.error("Error creating booking:", error);
      }
    };

    bookTicket();
  }, [formik.values.products, token]);
  

  const handleNextClick = useCallback(() => {
    if (currentStep === FormStep.LOGIN && !clickedRegister) {
      setLoginSubmit(true);
    } else if (currentStep === FormStep.LOGIN && clickedRegister) {
      setClickedRegister(false);
      setCurrentStep(FormStep.SIGNUP);
    } else if (currentStep === FormStep.LOGIN) {
      setClickedRegister(false);
    } else if (currentStep === FormStep.SIGNUP) {
      setRegisterSubmit(true);
    } else {
      setCurrentStep((currentStep) => {
        return StepOrder[StepOrder.indexOf(currentStep) + 1];
      });
    }
  }, [
    clickedRegister,
    currentStep,
    setClickedRegister,
    setLoginSubmit,
    setRegisterSubmit,
  ]);

  useEffect(() => {
    if (currentStep === FormStep.LOGIN) {
      setTimeout(() => {
        otpInputRef.current?.focus();
      }, 100);
    }
  }, [currentStep]);


  const handlePreviousClick = useCallback(() => {
    if (currentStep === FormStep.LOGIN) {
      setLoginPrevious(true);
      setCurrentStep(FormStep.SIGNUP);
      setAuthToken("");
    } else if (currentStep === FormStep.PRODUCT) {
      router.push("/booking");
    } else if (currentStep === FormStep.SIGNUP) {
      // router.push("/booking");
      setCurrentStep(FormStep.PRODUCT);
    } else {
      setCurrentStep((currentStep) => {
        return StepOrder[StepOrder.indexOf(currentStep) - 1];
      });
    }
  }, [currentStep, router]);


  useOnChange(isSubmit, () => {
    if (isSubmit) handleBookTicket();
  });

  const stepForm = useMemo(() => {
    switch (currentStep) {
      case FormStep.PRODUCT: {
        return (
          <BookingWizardProductInfo
            formik={formik}
            setCurrentStep={setCurrentStep}
          />
        );
      }
      case FormStep.LOGIN: {
        return (
          <BookingWizardCustomerInfo
            clickedPrevious={loginPrevious}
            setLoginPrevious={setLoginPrevious}
            setCurrentStep={setCurrentStep}
            handlePreviousClick={handlePreviousClick}
            handleNextClick={handleNextClick}
            currentStep={currentStep}
            setIsSubmit={setIsSubmit}
            setToken={setToken}
            authToken={authToken}
            setAuthToken={setAuthToken}
            otpRef={otpInputRef}
          />
        );
      }
      case FormStep.SIGNUP: {
        return (
          <BookingWizardRegisterInfo
            clickedPrevious={registerPrevious}
            setRegisterPrevious={setRegisterPrevious}
            setCurrentStep={setCurrentStep}
            handlePreviousClick={handlePreviousClick}
            // handleNextClick={handleNextClick}
            currentStep={currentStep}
            setAuthToken={setAuthToken}
          />
        );
      }
    }
  }, [
    authToken,
    currentStep,
    formik,
    handleNextClick,
    handlePreviousClick,
    loginPrevious,
    registerPrevious,
  ]);
  const debouncedValidate = useDebounce(500);

  useOnChange(formik.values, () => {
    debouncedValidate(() => {
      formik.validateForm();
    });
  });

  useOnChange(isBookingSubmitted, () => {
    if(isBookingSubmitted){
      formik.resetForm()
    }
  })

  return (
    <form onSubmit={formik.handleSubmit}>
      {!hasSubmitted && <>{stepForm}</>}
    </form>
  );
};

export const getPayload = (
  data: BookingWizardFormValues,
  eventCode: string
): BookingModelCreateParams => {
  const payload: BookingModelCreateParams = {
    eventCode: eventCode,
    products: data.products.map((item: any) => ({
      code: item.code,
      qty: 1,
    })),
  };

  return payload;
};
export const INITIAL_VALUES: BookingWizardFormValues = {
  products: [],
};
export const validationSchema = yup.object().shape({
  //   email: yup.string().required('Please enter an email').email('Please enter a valid email'),
  //   firstName: yup.string().required('Please enter first name'),
  //   lastName: yup.string().required('Please enter last name'),
  //   bookingDate: yup.date().required('Please select time and date.'),
});

export interface BookingModelCreateParams {
  eventCode: string;
  products: ProductModel[];
}

interface ProductModel {
  code: string;
  qty: number;
}

export default BookingWizard;
