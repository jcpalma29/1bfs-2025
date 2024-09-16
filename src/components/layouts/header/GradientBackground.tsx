import React, { ReactNode } from "react";
import { Col, Container, Row } from "react-bootstrap";

interface GradientLayoutProps {
  children: ReactNode;
  className?: string;
}

export const GradientBackground = ({ children }: GradientLayoutProps) => {
  return (
    <Container
      fluid
      className="z-2 p-0 gradient-bg flex-grow-1 d-flex flex-column"
    >
      <Row className="flex-grow-1">
        <Col className="d-flex flex-column">{children}</Col>
      </Row>
    </Container>
  );
};
