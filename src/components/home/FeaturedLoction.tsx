import { monumentExtendedRegular, robotoCondensed } from "@/utils/Fonts";
import clsx from "clsx";
import { useState } from "react";
import { Accordion, Col, Collapse, Container, Row } from "react-bootstrap";

interface SectionProps {
  location?: [];
}

const FeaturedLocation = ({ location }: SectionProps) => {
  const [eventKey, setEventKey] = useState<string>("tech");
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
                <Accordion className="c-accordion" defaultActiveKey="0">
                  <Accordion.Item eventKey="0">
                    <Accordion.Header
                      className={`${robotoCondensed.className} bg-tech`}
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
                      className={`${robotoCondensed.className} bg-content`}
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
                      className={`${robotoCondensed.className} bg-economy`}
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
            <Row className="d-none d-sm-block mt-5">
              <Col>
                <Container className="px-0">
                  <Row className="c-accordion">
                    <Col
                      sm={4}
                      className={clsx(
                        "c-accordion-item bg-tech",
                        `${eventKey === "tech" && "active"}`
                      )}
                    >
                      <div
                        className="c-accordion-body d-flex flex-column justify-content-between px-3 py-4"
                        aria-controls="expand-key-tech"
                        aria-expanded={eventKey === "tech"}
                        onClick={() => setEventKey("tech")}
                      >
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          TECHNOLOGY TRACK
                        </h1>
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          +
                        </h1>
                      </div>
                    </Col>
                    <Col
                      sm={4}
                      className={clsx(
                        "c-accordion-item bg-content",
                        `${eventKey === "content" && "active"}`
                      )}
                    >
                      <div
                        className="c-accordion-body d-flex flex-column justify-content-between px-3 py-4"
                        aria-controls="expand-key-content"
                        aria-expanded={eventKey === "content"}
                        onClick={() => setEventKey("content")}
                      >
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          CONTENT TRACK
                        </h1>
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          +
                        </h1>
                      </div>
                    </Col>
                    <Col
                      sm={4}
                      className={clsx(
                        "c-accordion-item bg-economy",
                        `${eventKey === "economy" && "active"}`
                      )}
                    >
                      <div
                        className="c-accordion-body d-flex flex-column justify-content-between px-3 py-4"
                        aria-controls="expand-key-economy"
                        aria-expanded={eventKey === "economy"}
                        onClick={() => setEventKey("economy")}
                      >
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          ECONOMY TRACK
                        </h1>
                        <h1
                          className={`text-white ${robotoCondensed.className}`}
                        >
                          +
                        </h1>
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col className="c--body">
                      <Collapse in={eventKey === "tech"}>
                        <div
                          id="expand-key-tech"
                          className={`my-5 mx-2 fs-regular text-white ${robotoCondensed.className}`}
                        >
                          <p>
                            Anim pariatur cliche reprehenderit, enim eiusmod
                            high life accusamus terry richardson ad squid. Nihil
                            anim keffiyeh helvetica, craft beer labore wes
                            anderson cred nesciunt sapiente ea proident. Anim
                            pariatur cliche reprehenderit, enim eiusmod high
                            life accusamus terry richardson ad squid. Nihil anim
                            keffiyeh helvetica, craft beer labore wes anderson
                            cred nesciunt sapiente ea proident.
                          </p>
                        </div>
                      </Collapse>
                      <Collapse in={eventKey === "content"}>
                        <div
                          id="expand-key-content"
                          className={`my-5 mx-2 fs-regular text-white ${robotoCondensed.className}`}
                        >
                          Anim pariatur cliche reprehenderit, enim eiusmod high
                          life accusamus terry richardson ad squid. Nihil anim
                          keffiyeh helvetica, craft beer labore wes anderson
                          cred nesciunt sapiente ea proident.
                        </div>
                      </Collapse>
                      <Collapse in={eventKey === "economy"}>
                        <div
                          id="expand-key-economy"
                          className={`my-5 mx-2 fs-regular text-white ${robotoCondensed.className}`}
                        >
                          Anim pariatur cliche reprehenderit, enim eiusmod high
                          life accusamus terry richardson ad squid. Nihil anim
                          keffiyeh helvetica, craft beer labore wes anderson
                          cred nesciunt sapiente ea proident.
                        </div>
                      </Collapse>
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

export default FeaturedLocation;
