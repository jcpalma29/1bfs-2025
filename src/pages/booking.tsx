import BookingPage from "./booking/BookingPage"
import { Layout } from "@/components/Layout"
import clsx from "clsx"

const Bookinag = () => {


  return (
    <div>
      <Layout>
        <div id="landing_page" className="landing-content">
          <div className="booking-container" id="booking_products">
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
  )
}

export default Bookinag
