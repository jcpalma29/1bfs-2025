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
        <div id="landing_page" className="landing-content">
          <div className="booking-container" id="booking_products">
            <BookingWizard />
          </div>
        </div>
      </Layout>
    </div>
  );
};

export default Booking;
