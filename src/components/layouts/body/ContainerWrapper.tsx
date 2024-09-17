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
        <Col
          style={{ minHeight: height, height }}
          className={`d-flex position-relative`}
        >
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
              }}
              className="bg-image"
            />
          ) : null}
          <GradientBackground>
            <NavHeader />
            <Container fluid={"xl"} className=" ">
              <Row className="mb-5">
                <Col className="my-5 mb-5">{children}</Col>
              </Row>
            </Container>
          </GradientBackground>
        </Col>
      </Row>
    </Container>
  );
};
