import clsx from "clsx";
import React from "react";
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
import { URLObjType } from "./models/FooterModel";
import { Container } from "react-bootstrap";
import { monumentExtendedRegular } from "@/utils/Fonts";

// import store from '../setup/redux/Store'

export interface LayoutProps {
  children: ReactNode;
  className?: string;
  socialLinks?: URLObjType;
}
_redux.setupAxios(axios);

export const Layout = ({ children, className, socialLinks }: LayoutProps) => {
  const router = useRouter();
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
      <Container fluid className="gx-0 my-0 overflow-x-hidden">
        <div
          className={clsx(
            "d-flex flex-column justify-content-between",
            className,
            monumentExtendedRegular.className
          )}
        >
          <MetaCustomHead />
          {children}
          <Footer socialLinks={socialLinks} />
        </div>
      </Container>
    </LayoutProvider>
  );
};
