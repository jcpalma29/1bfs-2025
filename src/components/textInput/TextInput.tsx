/* eslint-disable react/display-name */
import clsx from "clsx";
import { forwardRef, ReactNode, useMemo } from "react";

type InputProps = React.DetailedHTMLProps<
  React.InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
>;

export interface TextInputProps extends InputProps {
  label?: ReactNode;
  errorMessage?: string;
  isTouched?: boolean;
  noMargin?: boolean;
  fullWidth?: boolean;
  isRequired?: boolean;
  inputClassName?: string;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  labelClassName?: string;
  errorClassName?: string;
  isSearch?: boolean;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      className,
      label,
      id,
      errorMessage,
      isTouched,
      noMargin,
      fullWidth,
      inputClassName,
      startAdornment,
      endAdornment,
      isRequired,
      labelClassName,
      errorClassName,
      isSearch = false,
      placeholder = "Search...",
      ...inputProps
    },
    ref
  ) => {
    const validationClassName = useMemo(() => {
      if (!isTouched) {
        return null;
      }
      return errorMessage ? "is-invalid" : "is-valid";
    }, [errorMessage, isTouched]);

    const endAdornmentNode = useMemo(() => {
      if (typeof endAdornment === "string") {
        return (
          <div className="input-group-append">
            <span className="input-group-text" id="basic-addon2">
              {endAdornment}
            </span>
          </div>
        );
      }
      return <div className="input-group-append">{endAdornment}</div>;
    }, [endAdornment]);

    const startAdornmentNode = useMemo(() => {
      if (typeof startAdornment === "string") {
        return (
          <div className="input-group-append">
            <span className="input-group-text" id="basic-addon2">
              {startAdornment}
            </span>
          </div>
        );
      }
      return <div className="input-group-append">{startAdornment}</div>;
    }, [startAdornment]);

    return (
      <div
        className={clsx(
          {
            "mb-5": !noMargin,
            "w-100": fullWidth,
          },
          className
        )}
      >
        {label && (
          <div>
            <label
              className={clsx(
                isRequired ? "form-label w-100 required" : "form-label w-100",
                labelClassName
              )}
              htmlFor={id}
            >
              {label}
            </label>
          </div>
        )}
        <div
          className={clsx({
            "input-group input-group-solid": Boolean(
              startAdornment || endAdornment
            ),
          })}
        >
          {startAdornmentNode}
          {!isSearch}
          <input
            className={clsx(
              "form-control form-control-solid",
              validationClassName,
              inputClassName
            )}
            id={id}
            ref={ref}
            style={{
              width: "100%",
              boxSizing: "border-box",
              border: "1px solid #ccc",
              borderRadius: isSearch ? "0.375rem" : "0px",
              // fontSize: "15px",
              backgroundColor: "white",
              backgroundImage: isSearch
                ? `url('/static/images/icons/search.svg')`
                : "none",
              backgroundPosition: "10px 10px",
              backgroundRepeat: "no-repeat",
              padding: isSearch ? "12px 20px 12px 40px" : "12px 20px",
            }}
            placeholder={placeholder}
            {...inputProps}
          />
          {endAdornmentNode}
        </div>
        {isTouched && errorMessage && (
          <div className="fv-plugins-message-container">
            <div className="fv-help-block">
              <span role="alert" className={`text-danger ${errorClassName}`}>
                {errorMessage}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }
);
