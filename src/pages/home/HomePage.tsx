import { VideoPlayer } from "@/components/video/VideoPlayer";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import React from "react";
import StatsSection from "./StatsSection";
import { montserrat } from "@/utils/Fonts";
import { Button, Col, Container, Row } from "react-bootstrap";
import Image from "next/image";
import Link from "next/link";

const HomePage = () => {
  const { isMobile } = useBreakpoint();

  return (
    <>
      <Container fluid className="p-0">
        <Row>
          <Col className="position-relative">
            <VideoPlayer />
            <Container fluid>
              <Row>
                <Col className="home-container d-flex flex-column ">
                  <Container fluid="xl">
                    <Row>
                      <Col>
                        <Image
                          src="/static/icons/logo.svg"
                          width={150}
                          height={100}
                          alt="logo"
                        />
                      </Col>
                    </Row>
                  </Container>
                  <Container
                    fluid="xl"
                    className="flex-grow-1 d-flex align-items-center flex-row "
                  >
                    <Row>
                      <Col>
                        <Container className="mb-5">
                          <Row>
                            <Col>
                              <h1
                                className={`mb-10 text-white ff-mi-bold  ${montserrat.className} `}
                              >
                                JOIN THE LARGEST
                                <br /> CONTENT CREATOR EXPO!
                              </h1>
                            </Col>
                          </Row>
                          <Row>
                            <Col>
                              <h1
                                className={`mb-10 ${
                                  isMobile
                                    ? "mobile-gradient-heading"
                                    : "gradient-heading"
                                } ff-mi-bold ${montserrat.className} `}
                              >
                                JAN 11, 12 & 13, 2025 DUBAI
                              </h1>
                            </Col>
                          </Row>
                          <Row>
                            <Col>
                              <Link href={"/booking"}>
                                <Button
                                  className="home-ticket-button rounded-sm border-0"
                                  size="lg"
                                >
                                  BOOK YOUR TICKET
                                </Button>
                              </Link>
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

      <StatsSection />
    </>
  );
};

export default HomePage;
