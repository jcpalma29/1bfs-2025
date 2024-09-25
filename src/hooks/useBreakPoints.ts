import { useState, useMemo, useCallback, useEffect } from "react";
import { debounce } from "lodash";

export type Breakpoint = "xs" | "sm" | "md" | "lg" | "xl" | "xxl";

const resolveBreakpoint = (width: number): Breakpoint => {
  if (width < 576) {
    return "xs";
  } else if (width >= 576 && width < 768) {
    return "sm";
  } else if (width >= 768 && width < 992) {
    return "md";
  } else if (width >= 992 && width < 1200) {
    return "lg";
  } else if (width >= 1200 && width < 1440) {
    return "xl";
  }
  return "xxl";
};

export const useBreakpoint = () => {
  const [size, setSize] = useState<Breakpoint>(() =>
    typeof window !== "undefined" ? resolveBreakpoint(window.innerWidth) : "md"
  );

  useEffect(() => {
    if (typeof window === "undefined") return;

    const resizeHandler = debounce(() => {
      setSize(resolveBreakpoint(window.innerWidth));
    }, 200);

    window.addEventListener("resize", resizeHandler);

    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  const down = useCallback(
    (breakpoint: Breakpoint) => {
      const a = breakpointRanking.indexOf(breakpoint);
      const b = breakpointRanking.indexOf(size);

      return b <= a;
    },
    [size]
  );

  const up = useCallback(
    (breakpoint: Breakpoint) => {
      const a = breakpointRanking.indexOf(breakpoint);
      const b = breakpointRanking.indexOf(size);

      return b >= a;
    },
    [size]
  );

  const isMobile = useMemo(() => down("sm"), [down]);

  const isMedium = useMemo(() => down("md"), [down]);

  const isLarge = useMemo(() => down("lg"), [down]);

  return { size, up, down, isMobile, isMedium, isLarge };
};

const breakpointRanking: Breakpoint[] = ["xs", "sm", "md", "lg", "xl", "xxl"];

export const MOBILE_BREAKPOINTS: Breakpoint[] = ["xs", "sm", "md"];
