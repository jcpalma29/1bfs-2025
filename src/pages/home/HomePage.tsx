import { VideoPlayer } from "@/components/video/VideoPlayer";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import React from "react";
import StatsSection from "./StatsSection";
import { monumentExtendedBold, monumentExtendedRegular } from "@/utils/Fonts";
import { Button, Col, Container, Row } from "react-bootstrap";
import Link from "next/link";
import { NavHeader } from "@/components/layouts/header/NavHeader";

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
                <Col className="home-container d-flex flex-column z-2">
                  <NavHeader />
                  <Container
                    fluid="xl"
                    className="flex-grow-1 d-flex align-items-center flex-row"
                  >
                    <Row className="mb-5">
                      <Col className="mb-5">
                        <Container className="mb-5">
                          <Row className="mb-2">
                            <Col>
                              <h1
                                className={`mb-10 text-white ${monumentExtendedRegular.className} home-tagline-text`}
                              >
                                JOIN THE LARGEST
                                <br /> CONTENT CREATOR EXPO!
                              </h1>
                            </Col>
                          </Row>
                          <Row className="mb-3">
                            <Col>
                              <h1
                                className={`mb-10 ${
                                  isMobile
                                    ? "mobile-gradient-heading"
                                    : "gradient-heading"
                                }  ${
                                  monumentExtendedBold.className
                                }  home-tagline-text`}
                              >
                                JAN 11, 12 & 13, 2025 DUBAI
                              </h1>
                            </Col>
                          </Row>
                          <Row>
                            <Col>
                              <Link
                                href={"/booking"}
                                className={monumentExtendedRegular.className}
                              >
                                <Button
                                  className="home-ticket-button border-0 text-white"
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
