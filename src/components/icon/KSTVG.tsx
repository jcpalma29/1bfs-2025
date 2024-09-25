/* eslint-disable react/display-name */
import SVG from "react-inlinesvg";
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
        <SVG
          src={path}
          className={svgClassName}
        />
      </span>
    );
  }
);
