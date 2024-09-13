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
      <div className="row gx-2 mt-2 justify-content-center align-items-center align-content-center   overflow-auto">
        <div className={"col-4"}>
          <h1 className=" text-center text-white title-text ">7800</h1>
          <p
            style={{ fontSize: subtitleSize, minWidth: "100px" }}
            className="text-center text-white section-p fs-xs-12"
          >
            ATTENDEES
          </p>
        </div>

        <div className={" mb-md-3 mb-sm-1 mb-1 col-4 "}>
          <h1 className="text-center text-white title-text  ">
            3000
            <span
              style={{
                verticalAlign: "super",
              }}
            >
              +
            </span>
          </h1>
          <p
            style={{
              fontSize: subtitleSize,
              paddingRight: "10px",
            }}
            className="text-center text-white section-p "
          >
            CONTENT CREATORS
          </p>
        </div>
        <div className={"col-4"}>
          <h1 className="text-center text-white title-text ">195</h1>
          <p
            style={{ fontSize: subtitleSize }}
            className={`text-center text-white section-p `}
          >
            SPEAKERS
          </p>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
