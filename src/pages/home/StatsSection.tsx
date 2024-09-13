"use client";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import { useMemo } from "react";
import { Col, Container, Row } from "react-bootstrap";

const StatsSection = () => {
  const { isMobile } = useBreakpoint();
  const subtitleSize = useMemo(() => {
    if (isMobile) {
      return "14px";
    }
    return "15px";
  }, [isMobile]);
  return (
    <Container
      fluid
      className="section1-container px-0 d-flex flex-grow-1 justify-content-center py-5"
    >
      <Row className="justify-content-md-center flex-grow-1 align-items-center">
        <Col xs={4} sm={4} md={3} lg={3}>
          <h1 className=" text-center text-white title-text ">7800</h1>
          <p className="text-center text-white section-p mb-0 ">ATTENDEES</p>
        </Col>
        <Col xs={4} md={3} sm={4} lg={3}>
          <h1 className="text-center text-white title-text  ">
            3000
            <sup
              style={{
                verticalAlign: "super",
                top: 1,
              }}
            >
              +
            </sup>
          </h1>
          <p className="text-center text-white section-p mb-0 ">
            CONTENT CREATORS
          </p>
        </Col>
        <Col xs={4} md={3} sm={4} lg={3}>
          <h1 className="text-center text-white title-text ">195</h1>
          <p className={`text-center text-white section-p mb-0 `}>SPEAKERS</p>
        </Col>
      </Row>
    </Container>
  );
};

export default StatsSection;
