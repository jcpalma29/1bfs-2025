import { useCallback, useMemo } from "react";
import { NavHeaderItemsProps } from "./NavHeader";
import clsx from "clsx";
import { useRouter } from "next/router";
import { useBreakpoint } from "@/hooks/useBreakPoints";

interface NavButtonProps {
  item: NavHeaderItemsProps;
  className?: string;
}

export const NavButton = ({ item, className }: NavButtonProps) => {
  const { isMedium, isMobile } = useBreakpoint();

  const { pathname, push } = useRouter();

  const navButtonClassNames = useMemo(() => {
    return clsx(
      " navButton ff-mi-bold",

      className
    );
  }, [className]);

  const handleClickNavButton = useCallback(() => {
    push(`${pathname}${item.to}`);
  }, [item.to, pathname, push]);

  return item.to ? (
    <button
      type="button"
      className="nav-button"
      style={{
        color: "#ffff",
        cursor: "pointer",
      }}
      onClick={handleClickNavButton}
    >
      {item.title}
    </button>
  ) : (
    <button
      type="button"
      className={clsx(navButtonClassNames)}
      data-kt-menu-trigger="hover"
      data-kt-menu-placement="bottom-start"
    >
      {item.title}
    </button>
  );
};
