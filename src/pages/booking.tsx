import { Layout } from "@/components/Layout";
import BookingWizard from "./booking/BookingWizard.tsx/BookingWizard";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import { Col, Container, Row } from "react-bootstrap";
const Booking = () => {
  return (
    <div className="booking-background-wrapper">
      <Layout>
        <Container fluid="xl">
          <Row>
            <Col>
              <NavHeader />
            </Col>
          </Row>
        </Container>
        <Container fluid="xl" className="my-5">
          <Row>
            <Col>
              <BookingWizard />
            </Col>
          </Row>
        </Container>
      </Layout>
    </div>
  );
};

export default Booking;
