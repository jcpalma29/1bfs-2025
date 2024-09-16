import { VideoPlayer } from "@/components/video/VideoPlayer";
import React, { ReactNode } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { GradientBackground } from "../header/GradientBackground";
import { NavHeader } from "../header/NavHeader";

interface ContainerWrapperProps {
  children: ReactNode;
  height: string;
  className?: string;
  isVideo?: boolean;
  src?: string;
  thumbnail?: string;
}

export const ContainerWrapper = ({
  children,
  height,
  isVideo,
  src,
  thumbnail,
}: ContainerWrapperProps) => {
  return (
    <Container fluid className="p-0 ">
      <Row>
        <Col style={{ height }} className={`d-flex position-relative`}>
          {isVideo ? (
            <VideoPlayer
              src={src || ""}
              height={height}
              thumbnail={thumbnail || ""}
            />
          ) : src ? (
            <div
              style={{
                backgroundImage: `url(${src})`,
                height,
              }}
              className="bg-image"
            />
          ) : null}
          <GradientBackground>
            <NavHeader />
            <Container
              fluid={"xl"}
              className="mt-lg-5 mt-md-3 py-md-3 mt-3 py-3 py-lg-5 d-flex flex-grow-8 align-items-center align-content-center"
            >
              <Row className="mb-5">
                <Col className="mb-5">{children}</Col>
              </Row>
            </Container>
          </GradientBackground>
        </Col>
      </Row>
    </Container>
  );
};
