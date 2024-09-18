import { monumentExtendedRegular, robotoCondensed } from "@/utils/Fonts";
import { Accordion, Carousel, Col, Container, Row } from "react-bootstrap";
import SpeakerCard from "../cards/SpeakerCard";

interface SectionProps {
  speakers?: [];
}

const FeaturedSpeaker = ({}: SectionProps) => {
  return (
    <Container fluid className="px-0 bg-white">
      <Row>
        <Col>
          <Container className="p-5 my-5">
            <Row>
              <Col>
                <h1 className={` ${monumentExtendedRegular.className} mb-4`}>
                  2024 SPEAKERS
                </h1>
              </Col>
            </Row>
            <Row className="mb-5">
              <Col>
                <h3 className={` ${robotoCondensed.className}`}>
                  {`Our 1 Billion SUmmit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more.`}
                </h3>
              </Col>
            </Row>
            <Row className="d-block">
              <Col>
                <Accordion className="speaker-accordion" defaultActiveKey="0">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header
                      className={`${robotoCondensed.className} bg-day1`}
                    >
                      DAY 1
                    </Accordion.Header>
                    <Accordion.Body
                      className={`text-white ${robotoCondensed.className}`}
                    >
                      <Carousel>
                        <Carousel.Item>
                          <SpeakerCard />
                        </Carousel.Item>
                      </Carousel>
                    </Accordion.Body>
                  </Accordion.Item>
                  <Accordion.Item eventKey="1">
                    <Accordion.Header
                      className={`${robotoCondensed.className} bg-day2`}
                    >
                      Day 2
                    </Accordion.Header>
                    <Accordion.Body
                      className={`text-white  ${robotoCondensed.className}`}
                    >
                      <Carousel>
                        <Carousel.Item>
                          <SpeakerCard />
                        </Carousel.Item>
                      </Carousel>
                    </Accordion.Body>
                  </Accordion.Item>
                  <Accordion.Item eventKey="3">
                    <Accordion.Header
                      className={`${robotoCondensed.className} bg-economy`}
                    >
                      Day 3
                    </Accordion.Header>
                    <Accordion.Body
                      className={`text-white  ${robotoCondensed.className}`}
                    >
                      <Carousel>
                        <Carousel.Item>
                          <SpeakerCard />
                        </Carousel.Item>
                      </Carousel>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export default FeaturedSpeaker;
