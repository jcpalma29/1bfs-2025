// import { OrDivider } from "@/utils/OrDivider";
import { robotoCondensed, robotoCondensedBold } from "@/utils/Fonts";
import clsx from "clsx";
import { FormikContextType } from "formik";
import { useMemo } from "react";
// import { Button } from "react-bootstrap";

interface LoginFieldsProps {
  formik: FormikContextType<FormikProps>;
}

export interface FormikProps {
  username: string;
  otpValue: string;
}

export const LoginFields = ({ formik }: LoginFieldsProps) => {
  // const { registerSubmit, setClickedRegister } = useAuthStepperState();
  return useMemo(() => {
    return (
      <>
        <div className="fv-row mb-10">
          <label
            className={`form-label fs-5 text-dark ${robotoCondensedBold.className}`}
          >
            Email
          </label>
          <input
            placeholder="Enter Email"
            {...formik.getFieldProps("username")}
            className={clsx(
              "form-control form-control-lg form-control-solid",
              {
                "is-invalid": formik.touched.username && formik.errors.username,
              },
              {
                "is-valid": formik.touched.username && !formik.errors.username,
              },
              ` ${robotoCondensed.className}`
            )}
            type="text"
            name="username"
            autoComplete="off"
          />
          {formik.touched.username && formik.errors.username && (
            <div
              className={`fv-plugins-message-container text-danger ${robotoCondensed.className}`}
            >
              <div className="fv-help-block">
                <span role="alert">{formik.errors.username}</span>
              </div>
            </div>
          )}
        </div>

        {/* {!registerSubmit && (
          <>
            <OrDivider className="my-10" />
            <div className="d-flex flex-wrap justify-content-center register-btn">
              <Button
                variant="text"
                size="sm"
                className={clsx(
                  "text-white px-3 mb-1 ms-1 rounded-pill",
                  "booking-btn",
                 
                )}
                onClick={() => setClickedRegister(true)}
                disabled={formik.isSubmitting}
              >
                Register
              </Button>
            </div>
          </>
        )} */}
      </>
    );
  }, [formik]);
};
