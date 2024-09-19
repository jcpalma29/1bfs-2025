import { PUBLIC_FILE_URL } from "@/config/env";
import { Speaker } from "@/data/types/Speaker";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import { robotoCondensed } from "@/utils/Fonts";
import React, { useMemo } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
interface SpeakerProps {
  speaker?: Speaker;
  idx?: number;
}
const SpeakerCard = ({ speaker, idx }: SpeakerProps) => {
  const { isMobile } = useBreakpoint();
  const imageUrl = useMemo(() => {
    if (speaker?.photo) {
      return `${PUBLIC_FILE_URL}/${speaker?.photo.slug}`;
    }
  }, []);
  return (
    <Card
      key={idx}
      style={{
        minWidth: isMobile ? "9rem" : "11rem",
        height: "210px",
        minHeight: "210px",
        position: "relative",
        display: "inline-table",
        backgroundColor: "#bcbbc0",
        borderColor: "transparent",
      }}
    >
      <Container className="mb-0 px-0">
        <Row>
          <Col>
            <Container className="px-0 p-0 d-flex speaker-img-container">
              <Row className="px-0 d-flex flex-grow-1">
                <Col>
                  <Card.Img variant="top" src={imageUrl} />
                  {/* <div className="z-2 px-4 py-0 follower-text justify-content-end position-absolute   flex-column">
                    <h4
                      className={`py-0 mt-3 mb-0 follower-title ${monumentExtendedBold.className}`}
                    >
                      {speaker?.followers}
                    </h4>
                    <p
                      className={`py-0 pt-0 mt-1 follower-p ${robotoCondensed.className}`}
                    >
                      Followers
                    </p>
                  </div> */}
                </Col>
              </Row>
            </Container>
            <Card.Body className="py-2 p-3">
              <Card.Title className={`${robotoCondensed.className} mb-0 `}>
                {`${speaker?.firstName} ${speaker?.lastName}`}
              </Card.Title>
              <Card.Text className={`${robotoCondensed.className}`}>
                {speaker?.bio}
              </Card.Text>
            </Card.Body>
          </Col>
        </Row>
      </Container>
    </Card>
  );
};

export default SpeakerCard;
