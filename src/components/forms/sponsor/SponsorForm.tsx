import { useAlerts } from "@/components/alerts/useAlerts";
import { MobileNumberInput } from "@/components/inputs/MobileNumberInput";
import { TextAreaInput } from "@/components/inputs/TextAreaInput";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { TextInput } from "@/components/textInput/TextInput";
import { EVENT_CODE } from "@/config/env";
import { useFormikStringInputHelpers } from "@/hooks/useFormikStringInputHelpers";
import { useFormikTextInputHelpers } from "@/hooks/useFormikTextInputHelpers";
import { useOnChange } from "@/hooks/useOnChange";
import { monumentExtendedRegular, robotoCondensed } from "@/utils/Fonts";
import { MobileNumberParser } from "@/utils/MobileNumberParser";
import { useFormik } from "formik";
import { useState } from "react";
import { Button, Col, Container, Row, Stack } from "react-bootstrap";
import * as yup from "yup";
import styles from "./SponsorForm.module.scss";

export interface SponsorFormValues {
  firstName: string;
  lastName: string;
  title: string;
  company: string;
  email: string;
  mobile: string;
  bio: string;
}

export const INITIAL_VALUES: SponsorFormValues = {
  firstName: "",
  lastName: "",
  title: "",
  company: "",
  email: "",
  mobile: "",
  bio: "",
};

export const validationSchema = yup.object().shape({
  email: yup
    .string()
    .required("Please enter an email")
    .email("Please enter a valid email"),
  firstName: yup.string().required("Please enter first name"),
  lastName: yup.string().required("Please enter last name"),
  bio: yup.string().required("Please enter objectives"),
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

const SponsorForm = () => {
  const event = EVENT_CODE;
  const [isLoading, setIsLoading] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const { pushError } = useAlerts();

  const getPayload = (values: SponsorFormValues) => {
    const payload = {
      firstName: values.firstName,
      lastName: values.lastName,
      title: values.title,
      company: values.company,
      email: values.email,
      bio: values.bio,
    };

    return payload;
  };

  const formik = useFormik({
    initialValues: INITIAL_VALUES,
    validationSchema,
    onSubmit: async (values) => {
      if (event) {
        try {
          setIsLoading(true);
          const payload = getPayload(values);
          console.log("payload", [payload]);
          //   await ApplyForSponsor(payload);
          setHasSubmitted(true);
          //alertmsg
        } catch (e: any) {
          pushError(e);
        } finally {
          setIsLoading(false);
        }
      }
    },
    validateOnMount: true,
  });

  useOnChange(hasSubmitted, () => {
    if (hasSubmitted) {
      formik.resetForm;
    }
  });

  const textInputHelpers = useFormikTextInputHelpers(formik);
  const stringInputHelpers = useFormikStringInputHelpers(formik);

  return (
    <Container>
      <Row className="justify-content-center align-items-center">
        <Col xs={12} sm={10} md={8} lg={12}>
          <div
            className="bg-body rounded p-10 p-lg-15 signup-frm"
            style={{ margin: "auto" }}
          >
            <div className="bg-body rounded form w-100 pt-2 px-4">
              <Stack gap={3}>
                <Row className="g-3">
                     <Col xs={12} sm={6} className="mb-3 mb-sm-0">
                    <TextInput
                      isRequired
                      noMargin
                      placeholder="Enter First Name"
                      label="First Name"
                      labelClassName={`${monumentExtendedRegular.className}`}
                      inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                      errorClassName={`${robotoCondensed.className}`}
                      {...textInputHelpers.getProps("firstName")}
                    />
                  </Col>
                  <Col xs={12} sm={6}>
                    <TextInput
                      isRequired
                      placeholder="Enter Last Name"
                      label="Last Name"
                      noMargin
                      labelClassName={`${monumentExtendedRegular.className}`}
                      inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                      errorClassName={`${robotoCondensed.className}`}
                      {...textInputHelpers.getProps("lastName")}
                    />
                  </Col>
                </Row>
                <TextInput
                  isRequired
                  placeholder="Enter Title"
                  label="Title"
                  noMargin
                  labelClassName={`${monumentExtendedRegular.className}`}
                  inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                  errorClassName={`${robotoCondensed.className}`}
                  {...textInputHelpers.getProps("title")}
                />
                <TextInput
                  isRequired
                  placeholder="Enter company name"
                  label="Company"
                  noMargin
                  labelClassName={`${monumentExtendedRegular.className}`}
                  inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                  errorClassName={`${robotoCondensed.className}`}
                  {...textInputHelpers.getProps("company")}
                />
                <TextInput
                  isRequired
                  placeholder="Enter a valid Email"
                  label="Work Email"
                  noMargin
                  labelClassName={`${monumentExtendedRegular.className}`}
                  inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                  errorClassName={`${robotoCondensed.className}`}
                  {...textInputHelpers.getProps("email")}
                />
                <MobileNumberInput
                  isRequired
                  noMargin
                  inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                  helperClassName={`${robotoCondensed.className}`}
                  placeholder="Enter a valid Mobile Number"
                  labelClassName={`${monumentExtendedRegular.className}`}
                  label="Phone"
                  helperMessage="Ex: +971551234567"
                  {...stringInputHelpers.getProps("mobile")}
                  className={`${monumentExtendedRegular.className}`}
                />
                <TextAreaInput
                  isRequired
                  errorMessage={formik.errors.bio}
                  isTouched={formik.touched.bio}
                  {...formik.getFieldProps("bio")}
                  placeholder="Enter your objectives"
                  label="Describe your main objectives from sponsoring the summit"
                  noMargin
                  labelClassName={`${monumentExtendedRegular.className}`}
                  inputClassName={`border border-primary ${robotoCondensed.className}`}
                  errorClassName={`${robotoCondensed.className}`}
                />
              </Stack>
              <div className="col col-xs-12 py-4 ">
                <Button
                  type="button"
                  className={`rounded-pill ${styles.sponsorSubmit} ${
                    !formik.isValid || formik.isSubmitting ? "disabled" : ""
                  }`}
                  disabled={!formik.isValid || formik.isSubmitting}
                  onClick={() => formik.handleSubmit}
                >
                  <LoadingSpinner loading={isLoading} spinnerOnly />
                  <span
                    className={`py-1 px-2 ${monumentExtendedRegular.className}`}
                  >
                    Submit
                  </span>
                </Button>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};
export default SponsorForm;
