import {
  monumentExtendedRegular,
  robotoCondensed,
  robotoCondensedBold,
} from "@/utils/Fonts";
import {
  Accordion,
  Button,
  Carousel,
  Col,
  Container,
  Row,
  Stack,
} from "react-bootstrap";
import SpeakerCard from "../cards/SpeakerCard";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import { useMemo } from "react";
import Link from "next/link";

interface SectionProps {
  speakers?: [];
}

const FeaturedSpeaker = ({}: SectionProps) => {
  const { isMobile, isMedium } = useBreakpoint();
  const speakers = [
    {
      id: 1,
      name: "Khaby Lame",
      description: "#1 Most Followed TikToker Worldwide",
      followers: "251.9M",
    },
    {
      id: 2,
      name: "Khaby Lame",
      description: "#1 Most Followed TikToker Worldwide",
      followers: "251.9M",
    },
    {
      id: 3,
      name: "Khaby Lame",
      description: "#1 Most Followed TikToker Worldwide",
      followers: "251.9M",
    },
    {
      id: 4,
      name: "Khaby Lame",
      description: "#1 Most Followed TikToker Worldwide",
      followers: "251.9M",
    },
    {
      id: 5,
      name: "Khaby Lame",
      description: "#1 Most Followed TikToker Worldwide",
      followers: "251.9M",
    },
    {
      id: 6,
      name: "Khaby Lame",
      description: "#1 Most Followed TikToker Worldwide",
      followers: "251.9M",
    },
    {
      id: 7,
      name: "Khaby Lame",
      description: "#1 Most Followed TikToker Worldwide",
      followers: "251.9M",
    },
    {
      id: 8,
      name: "Khaby Lame",
      description: "#1 Most Followed TikToker Worldwide",
      followers: "251.9M",
    },
  ];

  const reduceSpeakers = (acc: any[][], cur: any, index: number) => {
    const groupIndex = Math.floor(index / (isMobile || isMedium ? 3 : 4));
    if (!acc[groupIndex]) acc[groupIndex] = [];
    acc[groupIndex].push(cur);
    return acc;
  };

  const mobileCardContent = useMemo(() => {
    return speakers ? (
      <Carousel interval={null} style={{ minHeight: "300px" }}>
        {speakers.map((_speaker, i) => {
          return (
            <Carousel.Item key={i}>
              <Stack
                direction="vertical"
                style={{ minHeight: "300px" }}
                className="justify-content-center align-items-center"
                gap={4}
              >
                <SpeakerCard idx={i} speaker={_speaker} />
              </Stack>
            </Carousel.Item>
          );
        })}
      </Carousel>
    ) : null;
  }, []);

  const desktopCardContent = useMemo(() => {
    return speakers ? (
      <Carousel interval={null} style={{ minHeight: "300px" }}>
        {speakers.reduce(reduceSpeakers, []).map((item: any, i: any) => {
          return (
            <Carousel.Item
              key={i}
              className="justify-content-center align-items-center"
            >
              <Stack
                direction="horizontal"
                style={{ minHeight: "300px" }}
                className="justify-content-center align-items-center gap-md-2 gap-lg-4 gap-sm-2 gap-xs-2 gap-xl-4"
              >
                {item.map((_speaker: any, i: any) => {
                  return <SpeakerCard idx={i} speaker={_speaker} />;
                })}
              </Stack>
            </Carousel.Item>
          );
        })}
      </Carousel>
    ) : null;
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
                  <Accordion.Item eventKey="0">
                    <Accordion.Header
                      className={`${robotoCondensedBold.className} bg-day1`}
                    >
                      DAY 1
                    </Accordion.Header>
                    <Accordion.Body
                      className={`text-white ${robotoCondensed.className}`}
                    >
                      {isMobile ? mobileCardContent : desktopCardContent}
                      <Container className="px-0 d-flex justify-content-center">
                        <Row>
                          <Col className="align-items-center">
                            <Link
                              href={"/booking"}
                              className={monumentExtendedRegular.className}
                            >
                              <Button
                                className="home-ticket-button border-0 text-white"
                                size="lg"
                              >
                                SHOW ALL SPEAKERS
                              </Button>
                            </Link>
                          </Col>
                        </Row>
                      </Container>
                    </Accordion.Body>
                  </Accordion.Item>
                  <Accordion.Item eventKey="1">
                    <Accordion.Header
                      className={`${robotoCondensedBold.className} bg-day2`}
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
                      className={`${robotoCondensedBold.className} bg-day3`}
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
