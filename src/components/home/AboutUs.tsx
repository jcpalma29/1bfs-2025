import { Col, Container, Row } from "react-bootstrap";
import { AboutUsModel } from "@/data/types/AboutUs";
import { DraftJsRenderer } from "@/utils/DraftJsRenderer";

interface SectionProps {
  content?: AboutUsModel;
}

const AboutUs = ({ content }: SectionProps) => {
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
            fluid="xl"
            className="d-flex flex-grow-1 px-4 py-5 my-5 z-2 flex-column justify-content-center"
            style={{ height: "100%" }}
          >
            <Row>
              <Col className="flex-column">
                <Container fluid="xl" className="px-0">
                  <Row className="mb-4">
                    <Col md={9} lg={7} sm={8} xs={10}>
                      <DraftJsRenderer isAboutUs>
                        {content?.description}
                      </DraftJsRenderer>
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
