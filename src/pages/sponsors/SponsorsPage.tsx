import React from "react";
import { Container, Col, Row } from "react-bootstrap";
import { ContainerWrapper } from "@/components/layouts/body/ContainerWrapper";

const SponsorsPage = () => {
  return (
    <>
      <ContainerWrapper
        height="85vh"
        src="/static/images/icons/1billionsummit.jpg"
      >
        <Container>
          <Row>
            <Col className={"col-6"}>
              <h1 className="text-light">UNLOCK UNMATCHED OPPORTUNITIES</h1>
              <p className="text-light">
                Join the world’s most influential gathering of digital content
                creators, industry pioneers, and thought leaders. Partnering
                with the 1 Billion Followers Summit places your brand at the
                forefront of innovation and creativity, offering unparalleled
                exposure and engagement opportunities.
              </p>
            </Col>
          </Row>
        </Container>
      </ContainerWrapper>
    </>
  );
};

export default SponsorsPage;
