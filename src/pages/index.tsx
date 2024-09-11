import { Layout } from "@/components/Layout";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import { Toolbar } from "@/components/Toolbar";
import clsx from "clsx";
import { BookingPage } from "./booking/BookingPage";
import 'bootstrap/dist/css/bootstrap.min.css';


export default function Home() {
  const { isMobile } = useBreakpoint();

  return (
    <>
      <div>
        <Layout>
          <div id="landing_page" className="landing-content">
            {!isMobile && (
              <Toolbar>{/* <NavHeader items={NAV_HEADER_ITEMS} /> */}</Toolbar>
            )}
            <div className="booking-container" id="booking_products">
              <BookingPage/>
            </div>

            <div className={clsx("btn-bg-secondary-gradient-right")}>
              <div className="container-xxl px-4 px-xxl-0">
                <div className="row justify-content-end">
                  <div className="col-6 col-md-3">
                    {/* <GoTopButton
                        targetId='carousel'
                        className='btn-text rounded-0 w-100 justify-content-end text-white'
                        arrowClassName='svg-icon-white'
                      /> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Layout>
      </div>
    </>
  );
}
