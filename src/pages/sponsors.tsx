import { Layout } from "@/components/Layout";
import Head from "next/head";
import SponsorsPage from "./sponsors/SponsorsPage";

export default function Sponsors() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="container-fluid gx-0 mb-0 mt-0">
        <Layout>
          <div className="position-relative mb-0 mt-0 ">
            <SponsorsPage />
          </div>
        </Layout>
      </div>
    </>
  );
}
