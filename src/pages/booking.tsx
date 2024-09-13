import BookingPage from "./booking/BookingPage";
import { Layout } from "@/components/Layout";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import clsx from "clsx";

const Booking = () => {
  const { isMobile } = useBreakpoint();

  return (
    <>
      <NavHeader />
      <div className="booking-background-wrapper">
        <Layout>
          <div id="landing_page" className="landing-content">
            <div
              className={clsx("booking-container", {
                "booking-mobile-container": isMobile,
              })}
              id="booking_products"
            >
              <BookingPage />
            </div>

            <div className={clsx("btn-bg-secondary-gradient-right")}>
              <div className="container-xxl px-4 px-xxl-0">
                <div className="row justify-content-end"></div>
              </div>
            </div>
          </div>
        </Layout>
      </div>
    </>
  );
};

export default Booking;
