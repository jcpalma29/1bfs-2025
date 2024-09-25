/* eslint-disable react/jsx-no-undef */
import clsx from "clsx";
import { ReactNode } from "react";
import { KTSVG } from "../icon/KSTVG";

export interface TableColumnIconProps {
  onClick: () => void;
  iconType?: string;
  iconName?: string;
  label?: string | ReactNode;
  className?: string;
}

export const TableColumnIcon = ({
  iconName,
  // iconType,
  label,
  onClick,
  className,
}: TableColumnIconProps) => {
  // TODO: update metronicon
  return (
    <>
      <span
        className={clsx("text-dark text-uppercase p-0 w-auto", className)}
        onClick={onClick}
        role="button"
      >
        {label}

        {iconName === "Arrow-up" ? (
          <KTSVG path="/static/images/icons/arrow-up.svg" />
        ) : (
          <KTSVG path="/static/images/icons/arrow-down.svg" />
        )}
      </span>
    </>
  );
};
