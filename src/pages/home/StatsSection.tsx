"use client";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import { useMemo } from "react";

export const StatsSection = () => {
  const { isMobile } = useBreakpoint();
  const subtitleSize = useMemo(() => {
    if (isMobile) {
      return "14px";
    }
    return "17px";
  }, [isMobile]);
  return (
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

      <div
        className={isMobile ? "mobile-stat-column mb-3" : "stat-column mb-3"}
      >
        <h1 className="mb-0 text-center text-white">
          3000
          <span className="mb-1" style={{ verticalAlign: "super" }}>
            +
          </span>
        </h1>
        <h1
          style={{
            fontSize: subtitleSize,
            minWidth: "140px",
            width: "200px",
          }}
          className="mb-0 text-center text-white"
        >
          CONTENT CREATORS
        </h1>
      </div>
      <div className={isMobile ? "mobile-stat-column" : "stat-column"}>
        <h1 className="mb-0 text-center text-white  ">195</h1>
        <h1
          style={{ fontSize: subtitleSize }}
          className={`mb-0 text-center text-white ml-2 ${subtitleSize}`}
        >
          SPEAKERS
        </h1>
      </div>
    </div>
  );
};
