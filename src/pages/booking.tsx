// import BookingPage from "./booking/BookingPage"
import { Layout } from "@/components/Layout";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import clsx from "clsx";
import BookingWizard from "./booking/BookingWizard.tsx/BookingWizard";
import { NavHeader } from "@/components/layouts/header/NavHeader";
const Booking = () => {
  const { isMobile } = useBreakpoint();

  return (
    <div className="booking-background-wrapper">
      <Layout>
        <NavHeader />
        <div id="landing_page" className="landing-content">
          <div
            className={clsx("booking-container", {
              "booking-mobile-container": isMobile,
            })}
            id="booking_products"
          >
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
