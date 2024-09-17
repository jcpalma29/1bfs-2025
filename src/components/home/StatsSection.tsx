"use client";
import { Col, Container, Row } from "react-bootstrap";
import { robotoCondensed, monumentExtendedRegular } from "@/utils/Fonts";

const StatsSection = () => {
  return (
    <Container
      fluid
      className="section1-container px-0 d-flex flex-grow-1 justify-content-center py-5"
    >
      <Row className="justify-content-center flex-grow-1 align-items-center">
        <Col>
          <Container>
            <Row className="justify-content-center">
              <Col xs={4} sm={4} md={4} lg={3} className="">
                <h1
                  className={`text-center title-text ${monumentExtendedRegular.className}`}
                >
                  7800
                </h1>
                <p
                  className={`text-center text-white section-p mb-0 ${robotoCondensed.className}`}
                >
                  ATTENDEES
                </p>
              </Col>
              <Col xs={4} md={4} sm={4} lg={3}>
                <h1
                  className={`text-center title-text  ${monumentExtendedRegular.className}`}
                >
                  3000
                  <sup
                    style={{
                      verticalAlign: "super",
                      top: 1,
                    }}
                    className="plus-text"
                  >
                    +
                  </sup>
                </h1>
                <p
                  className={`text-center text-white section-p mb-0 ${robotoCondensed.className}`}
                >
                  CONTENT CREATORS
                </p>
              </Col>
              <Col xs={4} md={4} sm={4} lg={3}>
                <h1
                  className={`text-center  title-text  ${monumentExtendedRegular.className}`}
                >
                  195
                </h1>
                <p
                  className={`text-center text-white section-p mb-0 ${robotoCondensed.className}`}
                >
                  SPEAKERS
                </p>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export default StatsSection;
