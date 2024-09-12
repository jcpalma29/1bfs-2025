import clsx from "clsx";
import React, { useMemo } from "react";
import * as _redux from "../setup";
import { ReactNode, useEffect } from "react";
import { useRouter } from "next/router";
import { useScroll } from "../hooks/useScroll";
// import { useBreakpoint } from "../hooks/useBreakPoints"
// import {AlertContainer} from './alerts/AlertContainer'
import axios from "axios";
import { MetaCustomHead } from "./MetaHead";
import { LayoutProvider } from "@/hooks/useLayoutContext";
import Footer from "./footer/Footer";
import { NavHeader, NavHeaderItemsProps } from "./layouts/header/NavHeader";
import content from "../../public/content/content.json";
import { montserrat } from "../../public/static/fonts/fonts";

// import store from '../setup/redux/Store'

interface LayoutProps {
  children: ReactNode;
  // navItems?: NavHeaderItemsProps[]
  className?: string;
}
_redux.setupAxios(axios);

const CONTENT = content;

export const Layout = ({
  children,
  // navItems,
  className,
}: LayoutProps) => {
  const router = useRouter();
  // const { locale } = router
  // const { isMobile } = useBreakpoint()
  const { handleClickScroll } = useScroll();

  const NAV_HEADER_ITEMS = useMemo(() => {
    return CONTENT.nav as NavHeaderItemsProps[];
  }, []);

  useEffect(() => {
    const { asPath } = router;
    if (!asPath.includes("#")) {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 200);
    } else {
      setTimeout(() => {
        const index = asPath.indexOf("#");
        handleClickScroll(
          asPath.substring(index + 1, asPath.length).replaceAll("-", "_")
        );
      }, 400);
    }
  }, [handleClickScroll, router, router.events]);

  return (
    <LayoutProvider>
      <div
        id="kt_wrapper"
        className={
          (clsx(
            "min-vh-100 d-flex flex-column justify-content-between",
            className
          ),
          montserrat.className)
        }
      >
        <MetaCustomHead />
        <div className="background-wrapper">
          <NavHeader items={NAV_HEADER_ITEMS} />

          <div id="kt_content">{children}</div>
        </div>
        <Footer />
        {/* <AlertContainer /> */}
      </div>
    </LayoutProvider>
  );
};
