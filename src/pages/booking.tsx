// import BookingPage from "./booking/BookingPage"
import { Layout } from "@/components/Layout";
import clsx from "clsx";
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
            {/* <BookingPage /> */}
            <BookingWizard />
          </div>

          <div className={clsx("btn-bg-secondary-gradient-right")}>
            <div className="container-xxl px-4 px-xxl-0">
              <div className="row justify-content-end"></div>
            </div>
          </div>
        </div>
      </Layout>
    </div>
  );
};

export default Booking;
