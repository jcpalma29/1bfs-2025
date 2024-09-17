import { monumentExtendedRegular, robotoCondensed } from "@/utils/Fonts";
import { ReactNode, useMemo } from "react";
import {
  Accordion,
  Button,
  ButtonGroup,
  Col,
  Container,
  Row,
  Stack,
} from "react-bootstrap";

interface SectionProps {
  location?: [];
}

const FeaturedLocation = ({ location }: SectionProps) => {
  return (
    <Container fluid className="px-0 bg-track-color">
      <Row>
        <Col>
          <Container className="p-5 my-5">
            <Row>
              <Col>
                <h1
                  className={`text-white ${monumentExtendedRegular.className} mb-4`}
                >
                  EXPLORE OUR SUMMIT TRACKS
                </h1>
              </Col>
            </Row>
            <Row className="mb-5">
              <Col>
                <h3 className={`text-white ${robotoCondensed.className}`}>
                  {`Explore the three distinct tracks, with the option to access one or explore all based on your preference.`}
                </h3>
              </Col>
            </Row>
            <Row className="d-block d-sm-none">
              <Col>
                <Accordion className="mobile" defaultActiveKey="0">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header
                      className={`${robotoCondensed.className}`}
                    >
                      TECHNOLOGY TRACK
                    </Accordion.Header>
                    <Accordion.Body
                      className={`text-white ${robotoCondensed.className}`}
                    >
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      Duis aute irure dolor in reprehenderit in voluptate velit
                      esse cillum dolore eu fugiat nulla pariatur. Excepteur
                      sint occaecat cupidatat non proident, sunt in culpa qui
                      officia deserunt mollit anim id est laborum.
                    </Accordion.Body>
                  </Accordion.Item>
                  <Accordion.Item eventKey="1">
                    <Accordion.Header
                      className={`${robotoCondensed.className}`}
                    >
                      CONTENT TRACK
                    </Accordion.Header>
                    <Accordion.Body
                      className={`text-white ${robotoCondensed.className}`}
                    >
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      Duis aute irure dolor in reprehenderit in voluptate velit
                      esse cillum dolore eu fugiat nulla pariatur. Excepteur
                      sint occaecat cupidatat non proident, sunt in culpa qui
                      officia deserunt mollit anim id est laborum.
                    </Accordion.Body>
                  </Accordion.Item>
                  <Accordion.Item eventKey="3">
                    <Accordion.Header
                      className={`${robotoCondensed.className}`}
                    >
                      ECONOMY TRACK
                    </Accordion.Header>
                    <Accordion.Body
                      className={`text-white ${robotoCondensed.className}`}
                    >
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                      ullamco laboris nisi ut aliquip ex ea commodo consequat.
                      Duis aute irure dolor in reprehenderit in voluptate velit
                      esse cillum dolore eu fugiat nulla pariatur. Excepteur
                      sint occaecat cupidatat non proident, sunt in culpa qui
                      officia deserunt mollit anim id est laborum.
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </Col>
            </Row>
            <Row className="d-none d-sm-block my-5">
              <Col>
                <ButtonGroup aria-label="Feature Location" className="desktop">
                  <Button className="bg-tech">
                    <Stack gap={5} className="p-3">
                      <Col>
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          TECHNOLOGY TRACK
                        </h1>
                      </Col>
                      <Col className="align-content-end">
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          +
                        </h1>
                      </Col>
                    </Stack>
                  </Button>
                  <Button className="bg-content active">
                    <Stack gap={5} className="p-3">
                      <Col>
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          CONTENT TRACK
                        </h1>
                      </Col>
                      <Col className="align-content-end">
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          +
                        </h1>
                      </Col>
                    </Stack>
                  </Button>
                  <Button className="bg-economy">
                    <Stack gap={5} className="p-3">
                      <Col>
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          ECONOMY TRACK
                        </h1>
                      </Col>
                      <Col className="align-content-end">
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          +
                        </h1>
                      </Col>
                    </Stack>
                  </Button>
                </ButtonGroup>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export default FeaturedLocation;
