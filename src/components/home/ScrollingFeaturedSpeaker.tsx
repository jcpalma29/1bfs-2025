import { monumentExtendedRegular, robotoCondensed } from "@/utils/Fonts";
import { Accordion, Button, Col, Container, Row } from "react-bootstrap";
import SpeakerCard from "../cards/SpeakerCard";
import { useCallback, useMemo } from "react";
import Link from "next/link";
import { SpeakerGroup } from "@/data/types/SpeakerGroup";

interface SectionProps {
  speakers?: SpeakerGroup[];
}

const ScrollingFeaturedSpeaker = ({ speakers }: SectionProps) => {
  const desktopCardContent = useCallback((_speakers: any[]) => {
    return _speakers ? (
      <Container fluid className="px-0 ">
        <Row>
          <Col
            sm={12}
            className="px-0  justify-content-center align-items-center  "
          >
            <div className="overflow-scroll d-flex justify-content-center align-items-center stack-container">
              <div className="d-flex flex-grow-1 stack-row align-items-center justify-content-center flex-row">
                <Container
                  fluid={"xl"}
                  className="mt-5 mb-4 row-container align-items-center justify-content-center"
                >
                  <Row>
                    <Col
                      sm={10}
                      xs={12}
                      lg={6}
                      md={8}
                      className="py-4 flex-row d-flex gap-4 "
                    >
                      {_speakers.map((item: any, i: any) => {
                        return <SpeakerCard key={i} speaker={item} />;
                      })}
                    </Col>
                  </Row>
                </Container>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    ) : null;
  }, []);
  const speakerGroupAccordion = useMemo(() => {
    return speakers && speakers.length > 0
      ? speakers.map((_speakerGroup, i) => {
          return (
            <Accordion.Item key={i} eventKey={i.toString()}>
              <Accordion.Header
                className={`${
                  robotoCondensed.className
                } bg-${_speakerGroup.slug?.toLowerCase()}`}
              >
                {_speakerGroup.name}
              </Accordion.Header>
              <Accordion.Body
                className={`text-white ${robotoCondensed.className}`}
              >
                {_speakerGroup?.cmsSpeakers &&
                _speakerGroup.cmsSpeakers?.length > 0 ? (
                  <>
                    {desktopCardContent(_speakerGroup?.cmsSpeakers)}
                    {/* 
                    <Container className="px-0 d-flex justify-content-center">
                      <Row>
                        <Col className="mb-4 align-items-center">
                          <Link
                            href={"/speakers"}
                            className={monumentExtendedRegular.className}
                          >
                            <Button
                              className="speaker-button border-0 text-white"
                              size="sm"
                            >
                              SHOW ALL SPEAKERS
                            </Button>
                          </Link>
                        </Col>
                      </Row>
                    </Container> */}
                  </>
                ) : null}
              </Accordion.Body>
            </Accordion.Item>
          );
        })
      : null;
  }, []);
  return (
    <Container fluid className="px-0 bg-white">
      <Row>
        <Col>
          <Container className="p-4 my-5" fluid={"xl"}>
            <Row>
              <Col>
                <h1 className={` ${monumentExtendedRegular.className} mb-4`}>
                  2025 SPEAKERS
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
            <Row className="d-block px-0 gx-0 g-0 mx-0">
              <Col>
                <Accordion
                  className="speaker-accordion px-0"
                  defaultActiveKey="0"
                >
                  {speakerGroupAccordion}
                </Accordion>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export default ScrollingFeaturedSpeaker;
