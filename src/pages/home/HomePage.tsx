import { VideoPlayer } from "@/components/video/VideoPlayer";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import { useRouter } from "next/router";
import React, { useCallback } from "react";
import StatsSection from "./StatsSection";
import { montserrat } from "@/utils/Fonts";
import clsx from "clsx";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import Link from "next/link";
import Image from "next/image";

const HomePage = () => {
  const { isMobile } = useBreakpoint();
  const router = useRouter();

  const handleBookTicket = useCallback(() => {
    router.push("/booking");
  }, [router]);

  return (
    <div className="py-0 position-relative ">
      <VideoPlayer />

      <div className="home-container">
        <div className="mx-auto px-5 py-4 ">
          <Image
            src="/static/icons/logo.svg"
            width="25"
            height="25"
            className="logo-header mx-1 mx-lg-5"
            alt="1Billion"
          />
        </div>
        <div
          className={clsx(
            "mt-0 col-12 ",
            isMobile ? "mobile-heading-container" : `heading-container`
          )}
        >
          <h1
            className={`mb-0 text-white ff-mi-bold heading-text  ${montserrat.className} `}
          >
            JOIN THE LARGEST
            <br /> CONTENT CREATOR EXPO!
          </h1>
          <h1
            className={`mb-9 ${
              isMobile
                ? "mobile-gradient-heading"
                : "gradient-heading date-text"
            } ff-mi-bold ${montserrat.className} `}
          >
            JAN 11, 12 & 13, 2025 DUBAI
          </h1>
          <button
            onClick={handleBookTicket}
            className={`mt-4 fs-9 home-ticket-button ff-mi-bold ${montserrat.className}`}
          >
            BOOK YOUR TICKET
          </button>
        </div>
      </div>
      <StatsSection />
    </div>
  );
};

export default HomePage;
