"use client";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import { useMemo } from "react";

const StatsSection = () => {
  const { isMobile } = useBreakpoint();
  const subtitleSize = useMemo(() => {
    if (isMobile) {
      return "14px";
    }
    return "15px";
  }, [isMobile]);
  return (
    <div className="container-fluid section1-container  justify-content-center align-items-center align-content-center">
      <div className="row gx-2 justify-content-center align-items-center align-content-center py-5  overflow-auto">
        <div className={"col-4"}>
          <h1 className=" text-center text-white title-text  fs-xs-20">7800</h1>
          <p
            style={{ fontSize: subtitleSize, minWidth: "100px" }}
            className="text-center text-white section-p fs-xs-12"
          >
            ATTENDEES
          </p>
        </div>

        <div className={" mb-1 col-4"}>
          <h1 className="text-center text-white title-text  fs-xs-20">
            3000
            <span style={{ verticalAlign: "super", position: "absolute" }}>
              +
            </span>
          </h1>
          <p
            style={{
              fontSize: subtitleSize,
            }}
            className="text-center text-white section-p fs-xs-12"
          >
            CONTENT CREATORS
          </p>
        </div>
        <div className={"col-4"}>
          <h1 className="text-center text-white title-text fs-xs-20 ">195</h1>
          <p
            style={{ fontSize: subtitleSize }}
            className={`text-center text-white ml-2 section-p fs-xs-12`}
          >
            SPEAKERS
          </p>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
