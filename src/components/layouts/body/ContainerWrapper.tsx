import { VideoPlayer } from "@/components/video/VideoPlayer";
import Image from "next/image";
import React, { ReactNode } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { GradientBackground } from "../header/GradientBackground";
import { NavHeader } from "../header/NavHeader";

interface ContainerWrapperProps {
  children: ReactNode;
  className?: string;
  height?: string;
  isVideo?: boolean;
  src?: string;
}

export const ContainerWrapper = ({
  children,
  height,
  isVideo,
  src,
}: ContainerWrapperProps) => {
  return (
    <Container fluid className="p-0 ">
      <Row>
        <Col style={{ height }} className={`d-flex position-relative`}>
          {isVideo ? (
            <VideoPlayer />
          ) : (
            <Image
              src={src ? src : "/static/images/icons/1billionsummit.jpg"}
              width={`${window.innerWidth}`}
              height={window.innerHeight}
              style={{ zIndex: -1, position: "absolute" }}
              alt="1billion"
            />
          )}
          <GradientBackground>
            <NavHeader />
            <Container
              fluid="xl"
              className="py-5 mt-5 flex-grow-1 d-flex align-items-center flex-row"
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
