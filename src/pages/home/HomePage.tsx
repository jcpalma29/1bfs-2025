import { VideoPlayer } from "@/components/video/VideoPlayer";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import { useRouter } from "next/router";
import React, { useCallback } from "react";
import StatsSection from "./StatsSection";
import { montserrat } from "@/utils/Fonts";
import clsx from "clsx";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import Link from "next/link";

const HomePage = () => {
  const { isMobile } = useBreakpoint();
  const router = useRouter();

  const handleBookTicket = useCallback(() => {
    router.push("/booking");
  }, [router]);

  return (
    <div
      style={{ top: "-150px", height: "94vh" }}
      className="py-0 position-relative landing-height"
    >
      <VideoPlayer />

      <div className="home-container">
        <div
          className={clsx(
            "mt-2 col-12 ",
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
                : "gradient-heading heading-text"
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
