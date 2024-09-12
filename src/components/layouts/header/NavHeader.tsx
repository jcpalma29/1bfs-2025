import Image from "next/image";
import React, { useCallback } from "react";
import { NavButton } from "./NavButton";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import { useRouter } from "next/router";

export interface NavHeaderItemsProps {
  title: string;
  to: string;
  type: string;
}

interface NavHeaderProps {
  items?: NavHeaderItemsProps[];
}
export const NavHeader = ({ items }: NavHeaderProps) => {
  const { isMobile } = useBreakpoint();
  const router = useRouter();

  const handleRedirect = useCallback(
    (value?: string) => {
      switch (value) {
        case "home":
          router.push("/");
          break;
        case "booking":
          router.push("/booking");
      }
    },
    [router]
  );
  return (
    <div className="header-container ">
      <div className="nav-container">
        <div onClick={() => handleRedirect("home")} className="logo-container">
          <Image
            src={"/static/icons/logo.svg"}
            className={`${"logo-header"}`}
            width={25}
            height={25}
            alt="1Billion"
          />
        </div>
        <div className="nav-bar-container align-items-center justify-content-center align-content-center">
          {isMobile ? (
            <div className="d-flex justify-content-between align-items-center h-100 gap-5 py-0 px-5">
              <div>
                <button className="drawer-button">
                  <span className="hamburger-icon">&#9776;</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="d-flex justify-content-between align-items-center h-100 gap-5 align-content-center">
              <div
                className="d-flex gap-2 gap-md-3 gap-lg-2 py-2 align-items-center"
                style={{
                  overflowX: "hidden",
                  // whiteSpace: 'nowrap',
                  overflow: "hidden",
                  overflowY: "hidden",
                }}
              >
                {items &&
                  items.length &&
                  items.map((item, idx) => {
                    return (
                      <NavButton key={`${item.title}${idx}`} item={item} />
                    );
                  })}
              </div>
            </div>
          )}
        </div>
        {isMobile ? null : (
          <div
            className="d-flex"
            style={{
              minWidth: "200px",
            }}
          >
            <button
              onClick={() => handleRedirect("booking")}
              className={"nav-book-button"}
            >
              Book your Ticket
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
