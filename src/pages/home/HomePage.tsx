import { VideoPlayer } from "@/components/video/VideoPlayer";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import { useRouter } from "next/router";
import React, { useCallback, useMemo } from "react";

export const HomePage = () => {
  const { isMobile } = useBreakpoint();
  const router = useRouter();

  const subtitleSize = useMemo(() => {
    if (isMobile) {
      return "14px";
    }
    return "17px";
  }, [isMobile]);

  const handleBookTicket = useCallback(() => {
    router.push("/booking");
  }, [router]);
  return (
    <div style={{ position: "relative", top: -140 }}>
      <VideoPlayer />
      <div className="mt-4 home-container">
        <div className="heading-container">
          <h1 className="mb-0 text-white ff-mi-bold">
            JOIN THE LARGEST
            <br /> CONTENT CREATOR EXPO!
          </h1>
          <h1
            className={`mb-9 ${
              isMobile ? "mobile-gradient-heading" : "gradient-heading"
            } ff-mi-bold `}
          >
            JAN 11, 12 & 13, 2025 DUBAI
          </h1>
          <button
            onClick={handleBookTicket}
            className="mt-4 fs-9 home-ticket-button ff-mi-bold"
          >
            BOOK YOUR TICKET
          </button>
        </div>
      </div>

      <div className="section1-container">
        <div className={isMobile ? "mobile-stat-column" : "stat-column"}>
          <h1 className="mb-0 text-center text-white">7800</h1>
          <p
            style={{ fontSize: subtitleSize, minWidth: "100px" }}
            className="mb-0 text-center text-white ff-mi-bold"
          >
            ATTENDEES
          </p>
        </div>
        <div className={isMobile ? "mobile-stat-column" : "stat-column"}>
          <h1 className="mb-0 text-center text-white">3000</h1>
          <p
            style={{
              fontSize: subtitleSize,
              minWidth: "140px",
              width: "200px",
            }}
            className="mb-0 text-center text-white"
          >
            CONTENT CREATORS
          </p>
        </div>
        <div className={isMobile ? "mobile-stat-column" : "stat-column"}>
          <h1 className="mb-0 text-center text-white  ">195</h1>
          <p
            style={{ fontSize: subtitleSize }}
            className={`mb-0 text-center text-white ml-2 ${subtitleSize}`}
          >
            SPEAKERS
          </p>
        </div>
      </div>
    </div>
  );
};
