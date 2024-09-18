import { monumentExtendedBold, robotoCondensed } from "@/utils/Fonts";
import React from "react";
import { Card, Col, Container, Row } from "react-bootstrap";

const SpeakerCard = () => {
  return (
    <Container fluid className="px-5">
      <Row>
        <Col className="px-4">
          <Card
            style={{
              width: "18rem",
              height: "280px",
              position: "relative",
              display: "inline-table",
              backgroundColor: "#bcbbc0",
              borderColor: "transparent",
            }}
          >
            <Card.Img variant="top" src="/static/images/Example.png" />
            <Card.Body>
              <Card.Title className={`${monumentExtendedBold.className}`}>
                Card Title
              </Card.Title>
              <Card.Text className={`${robotoCondensed.className}`}>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col className="px-4">
          <Card
            style={{
              width: "18rem",
              height: "280px",
              position: "relative",
              display: "inline-table",
              backgroundColor: "#bcbbc0",
              borderColor: "transparent",
            }}
          >
            <Card.Img variant="top" src="/static/images/Example.png" />
            <Card.Body>
              <Card.Title className={`${monumentExtendedBold.className}`}>
                Card Title
              </Card.Title>
              <Card.Text className={`${robotoCondensed.className}`}>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col className="px-4">
          <Card
            style={{
              width: "18rem",
              height: "280px",
              position: "relative",
              display: "inline-table",
              backgroundColor: "#bcbbc0",
              borderColor: "transparent",
            }}
          >
            <Card.Img variant="top" src="/static/images/Example.png" />
            <Card.Body>
              <Card.Title className={`${monumentExtendedBold.className}`}>
                Card Title
              </Card.Title>
              <Card.Text className={`${robotoCondensed.className}`}>
                Some quick example text to build on the card title and make up
                the bulk of the card's content.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default SpeakerCard;
