import "react-phone-number-input/style.css";
import { ReactNode, useCallback, useMemo } from "react";
import PhoneInput from "react-phone-number-input";
import clsx from "clsx";
import { InputLabel } from "./InputLabel";

type InputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
>;

export interface MobileNumberInputProps
  extends Omit<InputProps, "value" | "onChange" | "ref"> {
  value: string;
  onChange: (value: string) => void;
  inputClassName?: string;
  helperClassName?: string;
  label?: string | ReactNode;
  errorMessage?: string;
  helperMessage?: string;
  isTouched?: boolean;
  noMargin?: boolean;
  labelClassName?: string;
  isRequired?: boolean;
}

export const MobileNumberInput = ({
  onChange,
  value,
  id,
  label,
  errorMessage,
  helperMessage,
  isTouched,
  className,
  onFocus,
  onBlur,
  inputClassName,
  labelClassName,
  helperClassName,
  noMargin,
  isRequired,
  ...inputProps
}: MobileNumberInputProps) => {
  const handleChange = useCallback(
    (phoneNumber: string = "") => {
      onChange(phoneNumber);
    },
    [onChange]
  );

  const validationClassName = useMemo(() => {
    if (!isTouched) {
      return null;
    }
    return errorMessage ? "is-invalid" : "is-valid";
  }, [errorMessage, isTouched]);

  const footer = useMemo(() => {
    return (
      <div className={clsx("fv-plugins-message-container", helperClassName)}>
        <div className="fv-help-block text-danger">
          {isTouched && errorMessage && (
            <span role="alert">{errorMessage}</span>
          )}
        </div>
        <div className={clsx("fv-help-block")}>
          {helperMessage && <span role="alert">{helperMessage}</span>}
        </div>
      </div>
    );
  }, [errorMessage, helperClassName, helperMessage, isTouched]);

  return (
    <div className={clsx({ "mb-5": !noMargin }, className)}>
      {label && (
        <InputLabel
          className={labelClassName}
          htmlFor={id}
          isRequired={isRequired}
        >
          {label}
        </InputLabel>
      )}
      <PhoneInput
        className="me-0"
        smartCaret={false}
        numberInputProps={{
          ...inputProps,
          className: clsx(
            "form-control form-control-solid",
            validationClassName,
            inputClassName
          ),
        }}
        onBlur={onBlur}
        onFocus={onFocus}
        value={value}
        onChange={handleChange}
      />
      {footer}
    </div>
  );
};
