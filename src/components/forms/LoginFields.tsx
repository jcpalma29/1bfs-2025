import { FormikProps } from "@/pages/booking/BookingWizard.tsx/steps/BookingWizardCustomerInfo";
import { useAuthStepperState } from "@/pages/booking/BookingWizard.tsx/useAuthStepperState";
import { OrDivider } from "@/utils/OrDivider";
import clsx from "clsx";
import { FormikContextType } from "formik";
import { useMemo } from "react";
import { Button } from "react-bootstrap";

interface LoginFieldsProps {
  formik: FormikContextType<FormikProps>;
}
export const LoginFields = ({ formik }: LoginFieldsProps) => {
  const { registerSubmit, setClickedRegister } = useAuthStepperState();
  return useMemo(() => {
    return (
      <>
        <div className="fv-row mb-10">
          <label className="form-label fs-6 fw-bolder text-dark">
            Username
          </label>
          <input
            placeholder="Email or Mobile"
            {...formik.getFieldProps("username")}
            className={clsx(
              "form-control form-control-lg form-control-solid",
              {
                "is-invalid": formik.touched.username && formik.errors.username,
              },
              {
                "is-valid": formik.touched.username && !formik.errors.username,
              }
            )}
            type="text"
            name="username"
            autoComplete="off"
          />
          {formik.touched.username && formik.errors.username && (
            <div className="fv-plugins-message-container">
              <div className="fv-help-block">
                <span role="alert">{formik.errors.username}</span>
              </div>
            </div>
          )}
        </div>

        {!registerSubmit && (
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
        )}
      </>
    );
  }, [formik, registerSubmit, setClickedRegister]);
};
