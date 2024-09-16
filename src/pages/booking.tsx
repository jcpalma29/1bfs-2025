import { Layout } from "@/components/Layout";
import BookingWizard from "./booking/BookingWizard.tsx/BookingWizard";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import { Col, Container, Row } from "react-bootstrap";
import { URLObjType } from "@/components/models/FooterModel";
import { getSocialMediaLinks } from "@/redux/axiosCrud";
import { unstable_noStore as noStore } from "next/cache";

interface PageProps {
  socialLinks?: URLObjType;
}

export const getServerSideProps = async () => {
  try {
    const { data } = await getSocialMediaLinks();
    const socialLinks = data?.filter((item) => item.code === "SOCIALLINKS");
    return { props: { socialLinks: socialLinks[0]?.data } };
  } catch (er) {
    console.log("er", er);
  }
};


const Booking = ({ socialLinks }: PageProps) => {
  noStore()
  return (
    <div className="booking-background-wrapper">
      <Layout socialLinks={socialLinks}>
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
