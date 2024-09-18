import clsx from "clsx";
import { useMemo } from "react";

type HTMLTextAreaInputProps = React.DetailedHTMLProps<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  HTMLTextAreaElement
>;

export interface TextAreaInputProps extends HTMLTextAreaInputProps {
  label: string;
  errorMessage?: string;
  isTouched?: boolean;
  noMargin?: boolean;
  isRequired?: boolean;
  labelClassName?: string;
  inputClassName?: string;
  errorClassName?: string;

}

export const TextAreaInput = ({
  className,
  label,
  isTouched,
  errorMessage,
  noMargin,
  isRequired,
  labelClassName,
  inputClassName,
  errorClassName,
  ...inputProps
}: TextAreaInputProps) => {
  const validationClassName = useMemo(() => {
    if (!isTouched) {
      return null;
    }
    return errorMessage ? "is-invalid" : "is-valid";
  }, [isTouched, errorMessage]);

  return (
    <div className={clsx({ "mb-5": !noMargin, className })}>
      <label
        className={clsx(
          isRequired ? "form-label w-100 required" : "form-label w-100",
          labelClassName
        )}
      >
        {label}
      </label>
      <textarea
        className={clsx(
          "form-control form-control-solid",
          validationClassName,
          inputClassName,
        )}
        style={{minHeight: "100px"}}
        {...inputProps}
      />
      {isTouched && errorMessage && (
        <p className={`text-danger ${errorClassName}`}>{errorMessage}</p>
      )}
    </div>
  );
};
