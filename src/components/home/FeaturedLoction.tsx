import { Location } from "@/data/types/Location";
import {
  monumentExtendedRegular,
  robotoCondensed,
  robotoCondensedBold,
} from "@/utils/Fonts";
import clsx from "clsx";
import { useCallback, useState } from "react";
import { Accordion, Col, Collapse, Container, Row } from "react-bootstrap";

interface SectionProps {
  locations?: Location[];
}

const FeaturedLocation = ({ locations }: SectionProps) => {
  const [eventKey, setEventKey] = useState<string>("technology");
  const [mobileKey, setMobileKey] = useState<string>("");

  const mobileAccordionContent = useCallback(
    (key: string) => {
      return locations?.map((_location, i) => {
        return (
          <Accordion
            key={i}
            className="c-accordion"
            defaultActiveKey={"0"}
            activeKey={key || "0"}
            onSelect={(eventkey) => {
              if (eventkey) {
                setMobileKey(eventkey?.toString());
              }
            }}
          >
            <Accordion.Item eventKey={i.toString()}>
              <Accordion.Header
                className={` ${
                  key
                    ? key === i.toString()
                      ? robotoCondensedBold.className
                      : robotoCondensed.className
                    : i === 0
                    ? robotoCondensedBold.className
                    : robotoCondensed.className
                } bg-${_location.slug?.toLowerCase()}`}
              >
                {_location.name}
              </Accordion.Header>
              <Accordion.Body
                className={`text-white  ${robotoCondensed.className}`}
              >
                {_location.description}
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        );
      });
    },
    [locations]
  );

  const accordionHeadings = useCallback(
    (key: string) => {
      return locations?.map((_location, i) => {
        return (
          <Col
            key={i}
            sm={4}
            className={clsx(
              `c-accordion-item bg-${_location.slug?.toLowerCase()}`,
              `${key === _location.slug?.toLowerCase() && "active"}`
            )}
          >
            <div
              className="c-accordion-body d-flex flex-column justify-content-between px-3 py-4"
              aria-controls={`expand-key-${_location.slug?.toLowerCase()}`}
              aria-expanded={key === _location.slug?.toLowerCase()}
              onClick={() => {
                if (_location?.slug) {
                  setEventKey(_location.slug.toLowerCase());
                }
              }}
            >
              <h1
                className={`text-white text-uppercase c-accordion-title ${
                  key === _location?.slug?.toLowerCase()
                    ? robotoCondensedBold.className
                    : robotoCondensed.className
                }`}
              >
                {_location.name}
              </h1>
              <div className={"c-accordion-caret"} />
            </div>
          </Col>
        );
      });
    },
    [locations]
  );

  const collapsedDescription = useCallback(
    (key: string) => {
      return locations?.map((_location, i) => {
        return (
          <Collapse key={i} in={key === _location?.slug?.toLowerCase()}>
            <div
              id={`expand-key-${_location?.slug?.toLowerCase()}`}
              className={`my-5 mx-2 fs-regular fs-3 text-white ${robotoCondensed.className}`}
            >
              <p>{_location.description}</p>
            </div>
          </Collapse>
        );
      });
    },
    [locations]
  );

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
              <Col>{mobileAccordionContent(mobileKey)}</Col>
            </Row>
            <Row className="d-none d-sm-block mt-5">
              <Col>
                <Container className="px-0">
                  <Row className="c-accordion">
                    {accordionHeadings(eventKey)}
                  </Row>
                  <Row>
                    <Col className="c--body">
                      {collapsedDescription(eventKey)}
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
