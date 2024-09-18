import { Col, Container, Row } from "react-bootstrap";
import { robotoCondensed, monumentExtendedRegular } from "@/utils/Fonts";

const AboutUs = () => {
  return (
    <Container fluid className="p-0 ">
      <Row>
        <Col
          style={{
            minHeight: "65vh",
            overflow: "hidden",
          }}
          className="d-flex flex-column position-relative"
        >
          <div
            style={{
              backgroundImage: "url(/static/images/bg-about-us.png)",
            }}
            className="img-bg-container"
          />

          <Container
            className="d-flex flex-grow-1 py-5 z-2 flex-column justify-content-center"
            style={{ height: "100%" }}
          >
            <Row>
              <Col className="flex-column">
                <Container>
                  <Row>
                    <Col>
                      <Container>
                        <Row className="mb-4">
                          <Col md={9} lg={7} sm={8} xs={10}>
                            <h1
                              className={`text-white text-uppercase ${monumentExtendedRegular.className}`}
                            >
                              What is the 1 billion followers summit?
                            </h1>
                          </Col>
                        </Row>
                        <Row>
                          <Col md={9} lg={7} sm={8} xs={10}>
                            <h3
                              className={`text-white ${robotoCondensed.className}`}
                            >
                              {`The 1 Billion Followers Summit is an unparalleled
                              three-days experience, converging the world's top
                              creators and industry experts for entertainment
                              and professional growth.`}
                            </h3>
                          </Col>
                        </Row>
                      </Container>
                    </Col>
                  </Row>
                </Container>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutUs;
