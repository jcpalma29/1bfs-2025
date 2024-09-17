import { Layout } from "@/components/Layout";
import BookingWizard from "./booking/BookingWizard.tsx/BookingWizard";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import { Col, Container, Row } from "react-bootstrap";
import { DefaulLayoutData, DefaulLayoutDataProps } from "@/data";

interface PageProps {
  appData?: DefaulLayoutDataProps;
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData();
    return { props: { appData } };
  } catch (er) {
    return {};
  }
};

const Booking = ({ appData }: PageProps) => {
  return (
    <div className="booking-background-wrapper">
      <Layout appData={appData}>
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
