import { Layout } from "@/components/Layout";
import HomePage from "./home/HomePage";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="container-fluid gx-0 mb-0 mt-0">
        <Layout>
          <div className="position-relative mb-0 mt-0 ">
            <HomePage />
          </div>
        </Layout>
      </div>
    </>
  );
}
