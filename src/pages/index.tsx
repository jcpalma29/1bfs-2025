import { Layout } from "@/components/Layout";
import clsx from "clsx";
import "bootstrap/dist/css/bootstrap.min.css";
import { HomePage } from "./home/HomePage";
import { montserrat } from "../../public/static/fonts/fonts";

export default function Home() {
  return (
    <div className={montserrat.className}>
      <Layout>
        <div id="landing_page" className="landing-content">
          <div>
            <HomePage />
          </div>

          <div className={clsx("btn-bg-secondary-gradient-right")}>
            <div className="container-xxl px-4 px-xxl-0">
              <div className="row justify-content-end">
                <div className="col-6 col-md-3"></div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    </div>
  );
}
