import { DetailedHTMLProps, LabelHTMLAttributes } from "react";
import clsx from "clsx";

type LabelProps = DetailedHTMLProps<
  LabelHTMLAttributes<HTMLLabelElement>,
  HTMLLabelElement
>;

export interface InputLabelProps extends LabelProps {
  isRequired?: boolean;
}

export const InputLabel = ({
  children,
  className,
  isRequired,
  ...props
}: InputLabelProps) => {
  return (
    <label
      className={clsx("form-label", isRequired && "required", className)}
      {...props}
    >
      {children}
    </label>
  );
};
