import {
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useFormik } from "formik";
import { FormStep, StepOrder } from "../BookingWizard";
import * as yup from "yup";
import { useAuthStepperState } from "../../../../hooks/useAuthStepperState";
import { useAlerts } from "@/components/alerts/useAlerts";
import { EVENT_CODE } from "@/config/env";
import { GetCountries, SignUpCustomer } from "@/redux/axiosCrud";
import { useOnChange } from "@/hooks/useOnChange";
import { useFormikTextInputHelpers } from "@/hooks/useFormikTextInputHelpers";
import { TextInput } from "@/components/textInput/TextInput";
import clsx from "clsx";
import { LoginHeader } from "@/components/forms/LoginHeader";
import { Button } from "@/components/button/Button";
import { monumentExtendedRegular, robotoCondensed } from "@/utils/Fonts";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Container, Row, Col, Stack } from "react-bootstrap";
import { MobileNumberInput } from "@/components/inputs/MobileNumberInput";
import { useFormikStringInputHelpers } from "@/hooks/useFormikStringInputHelpers";
import { MobileNumberParser } from "@/utils/MobileNumberParser";
import { AvatarImageInput } from "@/components/inputs/AvatarImageInput";
import { ImageInputValue } from "@/components/inputs/FileInput/ImageInputValue";
import { SelectInput, SelectInputItem } from "@/components/inputs/SelectInput";
import { ISOCountryModel } from "@/components/models/ISOCountryModel";
import { FileInputValueCollection } from "@/components/inputs/FileInput/FileInputValueCollection";
import { ApiFormData } from "@/utils/ApiFormData";

export interface RegistrationCustomerInformationValues {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  avatar: ImageInputValue | null;
  nationality: string;
  residence: string;
}

export interface BookingWizardRegisterInfoProps {
  clickedPrevious: boolean;
  setRegisterPrevious: (value: boolean) => void;
  setCurrentStep: (value: SetStateAction<FormStep>) => void;
  handlePreviousClick: () => void;
  // handleNextClick: () => void;
  currentStep: FormStep;
  setAuthToken: (token: string) => void;
}

const BookingWizardRegisterInfo = ({
  clickedPrevious,
  setCurrentStep,
  setRegisterPrevious,
  handlePreviousClick,
  // handleNextClick,
  currentStep,
  setAuthToken,
}: BookingWizardRegisterInfoProps) => {
  const { registerSubmit, setClickedRegister, setRegisterSubmit } =
    useAuthStepperState();
  const { pushError } = useAlerts();
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [countries, setCountries] = useState<ISOCountryModel[]>();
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
  const stringInputHelpers = useFormikStringInputHelpers(regformik);

  const getCountries = useCallback(async () => {
    const { data } = await GetCountries();
    setCountries(data);
  }, []);

  useEffect(() => {
    if (!countries) getCountries();
  }, [countries, getCountries]);

  const countryList = useMemo(() => {
    if (countries) {
      return countries.map<SelectInputItem>((country) => ({
        label: country.name,
        value: country.code,
      }));
    } else {
      return [
        {
          label: "",
          value: "",
        },
      ];
    }
  }, [countries]);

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

  const handleAvatarChange = useCallback(
    (value: ImageInputValue | null) => {
      regformik.setFieldValue("avatar", value);
    },
    [regformik]
  );

  const handleNextClick = useCallback(() => {
    regformik.handleSubmit();
    setRegisterSubmit(true)
  }, [regformik, setRegisterSubmit]);

  const button_actions = useMemo(() => {
    const currentStepIndex = StepOrder.indexOf(currentStep);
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
            >
              <span className={`ps-2  ${monumentExtendedRegular.className}`}>
                Back
              </span>
            </Button>
            {/* )} */}
          </div>
          {hasNext && (
            <div className="col col-xs-12">
              <Button
                className={`w-100`}
                variant="primary"
                type="button" 
                disabled={!regformik.isValid || regformik.isSubmitting}
                onClick={handleNextClick} 
              >
                <LoadingSpinner loading={isLoad} spinnerOnly />
                <span className={`ps-2  ${monumentExtendedRegular.className}`}>
                  Next
                </span>
              </Button>
            </div>
          )}
  
        </div>
        <div className="row g-3"></div>
      </>
    );
  }, [currentStep, handlePreviousClick, regformik.isValid, regformik.isSubmitting, handleNextClick, isLoad]);

  return (
    <Container>
      <Row className="justify-content-center align-items-center">
        <Col xs={12} sm={10} md={8} lg={6}>
          <div
            className="bg-body rounded shadow-sm p-10 p-lg-15 signup-frm"
            style={{ margin: "auto" }}
          >
            <div className="bg-body rounded form w-100 pt-2 px-4">
              {/* <form
                className={clsx("form w-100", "p-4")}
                onSubmit={regformik.handleSubmit}
                noValidate
                id="kt_login_signin_form"
              > */}
                <LoginHeader authToken="" isSignup />
                <Stack gap={3}>
                  <TextInput
                    noMargin
                    placeholder="Enter First Name"
                    label="First Name"
                    labelClassName={`${monumentExtendedRegular.className}`}
                    inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                    errorClassName={`${robotoCondensed.className}`}
                    {...textInputHelpers.getProps("firstName")}
                  />
                  <TextInput
                    placeholder="Enter Last Name"
                    label="Last Name"
                    noMargin
                    labelClassName={`${monumentExtendedRegular.className}`}
                    inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                    errorClassName={`${robotoCondensed.className}`}
                    {...textInputHelpers.getProps("lastName")}
                  />
                  <TextInput
                    placeholder="Enter a valid Email"
                    label="Email"
                    noMargin
                    labelClassName={`${monumentExtendedRegular.className}`}
                    inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                    errorClassName={`${robotoCondensed.className}`}
                    {...textInputHelpers.getProps("email")}
                  />
                  <MobileNumberInput
                    noMargin
                    inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                    helperClassName={`${robotoCondensed.className}`}
                    placeholder="Enter a valid Mobile Number"
                    labelClassName={`${monumentExtendedRegular.className}`}
                    label="Mobile"
                    helperMessage="Ex: +971551234567"
                    {...stringInputHelpers.getProps("mobile")}
                    className={`${monumentExtendedRegular.className}`}
                  />
                  <SelectInput
                    noMargin
                    placeholder="Select Nationality"
                    inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                    label="Nationality"
                    labelClassName={`${monumentExtendedRegular.className}`}
                    items={countryList}
                    {...regformik.getFieldProps("nationality")}
                  />
                  <SelectInput
                    noMargin
                    placeholder="Select Residence"
                    inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                    label="Residence"
                    labelClassName={`${monumentExtendedRegular.className}`}
                    items={countryList}
                    {...regformik.getFieldProps("residence")}
                  />

                  <AvatarImageInput
                    label="Profile Photo"
                    labelClassName={`${monumentExtendedRegular.className}`}
                    className={clsx(
                      "border border-primary rounded mb-7",
                      `${robotoCondensed.className}`
                    )}
                    value={regformik.values.avatar}
                    onChange={handleAvatarChange}
                  />
                </Stack>
              {/* </form> */}
              <div className="action-form">{button_actions}</div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export const getPayload = (customer: RegistrationCustomerInformationValues) => {
  const formData = new FormData();
  const photo = customer.avatar?.toApiValue();

  formData.append("firstName", customer.firstName);
  formData.append("lastName", customer.lastName);
  formData.append("email", customer.email);
  formData.append("mobile", customer.mobile);
  formData.append("nationality", customer.nationality);
  formData.append("residence", customer.residence);

  photo && formData.append("photo", photo, "photo.png");

  // const photo = new FileInputValueCollection<ImageInputValue>()
  // if (customer.avatar) {
  //   photo.add(customer.avatar)
  // }

  // const payload: CreateCustomerParams = {
  //   firstName: customer.firstName,
  //   lastName: customer.lastName,
  //   email: customer.email,
  //   mobile: customer.mobile,
  //   nationality: customer.nationality || null,
  //   residence: customer.residence || null,
  // };

  // return new ApiFormData<CustomerModelCreateFormDataParams>({
  //   photo: photo,
  //   data: JSON.stringify(payload),
  // })
  return formData;
};

export const INITIAL_VALUES: RegistrationCustomerInformationValues = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  avatar: null,
  residence: "",
  nationality: "",
};

export const validationSchema = yup.object().shape({
  email: yup
    .string()
    .required("Please enter an email")
    .email("Please enter a valid email"),
  firstName: yup.string().required("Please enter first name"),
  lastName: yup.string().required("Please enter last name"),
  mobile: yup
    .string()
    .test("is-mobile-number", "Please enter a valid mobile number", (value) => {
      if (value) {
        const mobileNumber = new MobileNumberParser(value);
        return mobileNumber.isValidMobileNumber();
      }
      return true;
    })
    .required("Please enter a valid number"),
});

export interface CreateCustomerParams {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  nationality: string | null;
  residence: string | null;
}

export type CustomerModelCreateFormDataParams = {
  photo: FileInputValueCollection<ImageInputValue>;
  data: string;
};

export type CustomerModelCreateFormData =
  ApiFormData<CustomerModelCreateFormDataParams>;

export default BookingWizardRegisterInfo;
