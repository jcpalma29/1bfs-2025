/* eslint-disable react/display-name */
import Image from "next/image";
import React, { forwardRef } from "react";

type SpanProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLSpanElement>,
  HTMLSpanElement
>;

export interface KTSVGProps extends SpanProps {
  className?: string;
  path: string;
  svgClassName?: string;
  svgRef?: React.Ref<SVGElement>;
}

export const KTSVG = forwardRef<HTMLSpanElement, KTSVGProps>(
  ({ className = "", path, svgClassName, ...spanProps }, ref) => {
    return (
      <span ref={ref} className={`svg-icon ${className}`} {...spanProps}>
        <Image
          src={path}
          width={20}
          height={20}
          alt="photo"
          className={svgClassName}
        />
      </span>
    );
  }
);
