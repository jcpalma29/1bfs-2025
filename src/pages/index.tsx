import { Layout } from "@/components/Layout";
import clsx from "clsx";
import HomePage from "./home/HomePage";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import { VideoPlayer } from "@/components/video/VideoPlayer";

export default function Home() {
  return (
    <div className="container-fluid gx-0">
      <Layout>
        <div className="position-relative home-bg ">
          <HomePage />
        </div>

        {/* <div className={clsx("btn-bg-secondary-gradient-right")}>
          <div className="container-xxl px-0 px-xxl-0">
            <div className="row justify-content-end">
              <div className="col-6 col-md-3"></div>
            </div>
          </div>
        </div> */}
      </Layout>
    </div>
  );
}
