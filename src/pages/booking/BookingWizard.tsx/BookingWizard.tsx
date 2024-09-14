import { useAlerts } from "@/components/alerts/useAlerts";
import { EVENT_CODE } from "@/config/env";
import { useDebounce } from "@/hooks/useDebounce";
import { useOnChange } from "@/hooks/useOnChange";
import clsx from "clsx";
import { useFormik } from "formik";
import { useCallback, useEffect, useMemo, useState } from "react";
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
  const [registerPrevious, setRegisterPrevious] = useState(false);
  const [token, setToken] = useState("");
  const [authToken, setAuthToken] = useState<string | undefined>();
  console.log("authToken", authToken);
  // const [resetPrevious, setResetPrevious] = useState(false)

  // const customerCode = useMemo(() => {
  //   return auth?.getUser().code
  // }, [auth])
  const formik = useFormik({
    initialValues: INITIAL_VALUES,
    onSubmit: async (values) => {
      if (eventCode) {
        try {
          const payload = getPayload(values, eventCode);
          await CreateBooking(payload); //TODO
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
        if (response.data?.sessionUrl) {
          window.location.href = response.data.sessionUrl;
        } else {
          console.error("Session URL is not available");
        }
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

  // const handleFormKeyPress = useCallback((e: React.KeyboardEvent<HTMLButtonElement> ) => {
  //   if (e.key === 'Enter') {
  //     e.preventDefault();
  //     handleNextClick();
  //   }
  // }, [handleNextClick])

  const handlePreviousClick = useCallback(() => {
    console.log("currentStep", currentStep);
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

  // const stepHasErrors = useCallback(
  //   (step: FormStep): boolean => {
  //     let errors = formik.errors
  //     switch (step) {
  //       case FormStep.PRODUCT: {
  //         errors = pick(formik.errors, STEP_PRODUCT_KEYS)
  //         break
  //       }
  //       case FormStep.LOGIN: {
  //         errors = pick(formik.errors)
  //         break
  //       }
  //       case FormStep.SIGNUP: {
  //         errors = pick(formik.errors)
  //         break
  //       }
  //       // case FormStep.PAYMENT: {
  //       //   errors = pick(formik.errors, STEP_PAYMENT_KEYS)
  //       //   break
  //       // }
  //     }
  //     return Object.values(errors).some((value) => Boolean(value))
  //   },
  //   [formik.errors]
  // )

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
            // setIsSubmit={setIsSubmit}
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
            handleNextClick={handleNextClick}
            currentStep={currentStep}
            setAuthToken={setAuthToken}
          />
        );
      }
      // case FormStep.PAYMENT: {
      //   return <BookingWizardPaymentInformation formik={formik} onSubmit={formik.handleSubmit} />
      // }
    }
  }, [
    currentStep,
    formik,
    handleNextClick,
    handlePreviousClick,
    loginPrevious,
    registerPrevious,
  ]);

  // const paymentHasValues = useMemo(() => {
  //   const values = pick(formik.values, STEP_PAYMENT_KEYS)
  //   return Object.values(values).some((value) => Boolean(value))
  // }, [formik.values])

  //  const actions = useMemo(() => {
  //     const currentStepIndex = StepOrder.indexOf(currentStep)
  //     // const hasPrevious = currentStepIndex > 0
  //     const hasNext = (currentStepIndex < StepOrder.length - 1)

  //     return (
  //       <>
  //         <div className='row mt-5 mb-3'>
  //           <div className='col col-xs-12 col-md'>
  //             {/* {hasPrevious && ( */}
  //             <Button className='w-100' variant='info' type='button' onClick={handlePreviousClick}>
  //               Previous
  //             </Button>
  //             {/* )} */}
  //           </div>
  //           {hasNext && (
  //             <div className='col col-xs-12'>
  //               <Button
  //                 className='w-100'
  //                 variant='primary'
  //                 type='button'
  //                 disabled={stepHasErrors(currentStep)}
  //                 onKeyPress={handleFormKeyPress}
  //                 onClick={handleNextClick}
  //               >
  //                 Next
  //               </Button>
  //             </div>
  //           )}
  //           {!hasNext && (
  //             <div className='col-xs-12 col-md-6'>
  //               <Button
  //                 className='w-100'
  //                 variant='primary'
  //                 type='submit'
  //                 disabled={!formik.isValid || formik.isSubmitting}
  //               >
  //                 BOOK
  //               </Button>
  //             </div>
  //           )}
  //         </div>
  //         <div className='row g-3'></div>
  //       </>
  //     )
  //   }, [currentStep, handlePreviousClick, stepHasErrors, handleFormKeyPress, handleNextClick, formik.isValid, formik.isSubmitting])

  const debouncedValidate = useDebounce(500);

  useOnChange(formik.values, () => {
    debouncedValidate(() => {
      formik.validateForm();
    });
  });

  return (
    <form onSubmit={formik.handleSubmit}>
      {/* <div className='text-center mb-5'>{formTitle}</div> */}
      {!hasSubmitted && (
        <>
          {/* <div className='d-flex justify-content-center mb-5'>
            <ButtonCrumbs crumbs={crumbs} />
          </div> */}
          <div
            className={clsx(
              "d-flex flex-column align-items-center"
              // "booking-container"
            )}
          >
            <div className="w-100">{stepForm}</div>
            {/* <div className='w-100 mt-3 px-5'>{actions}</div> */}
          </div>
        </>
      )}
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
