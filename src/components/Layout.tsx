import clsx from "clsx";
import React from "react";
import * as _redux from "../setup";
import { ReactNode, useEffect } from "react";
import { useRouter } from "next/router";
import { useScroll } from "../hooks/useScroll";
import { useBreakpoint } from "../hooks/useBreakPoints";
// import {AlertContainer} from './alerts/AlertContainer'
import axios from "axios";
import { MetaCustomHead } from "./MetaHead";
import { LayoutProvider } from "@/hooks/useLayoutContext";
import Footer from "./footer/Footer";
// import store from '../setup/redux/Store'

interface LayoutProps {
  children: ReactNode;
  // navItems?: NavHeaderItemsProps[]
  className?: string;
}
_redux.setupAxios(axios);
export const Layout = ({
  children,
  // navItems,
  className,
}: LayoutProps) => {
  const router = useRouter();
  const { locale } = router;
  const { isMobile } = useBreakpoint();
  const { handleClickScroll } = useScroll();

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
        className={clsx(
          "min-vh-100 d-flex flex-column justify-content-between",
          className
        )}
        style={{
          direction: locale && locale === "ar" ? "rtl" : "ltr",
        }}
      >
        {/* <MetaCustomHead /> */}
        {/* <Header navItems={navItems} /> */}
        <div
          id="kt_content"
          style={{
            paddingTop:
              isMobile && !router.pathname.includes("/auth")
                ? "75px"
                : router.pathname.includes("/auth")
                ? "150px"
                : "175px",
          }}
        >
          {children}
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
          }}
        >
          <Footer />
        </div>
        {/* <AlertContainer /> */}
      </div>
    </LayoutProvider>
  );
};
