"use client";
import { Layout } from "@/components/Layout";
import HomePage from "./home/HomePage";
import Head from "next/head";
import { ConfigURLModel } from "@/components/models/FooterModel";
import { getSocialMediaLinks } from "@/redux/axiosCrud";
import FloatingButton from "@/components/FloatingButton/FloatingButton";

interface PageProps {
  socialLinks?: ConfigURLModel;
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

export default function Home({ socialLinks }: PageProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="container-fluid gx-0 mb-0 mt-0">
        <Layout socialLinks={socialLinks}>
          <div className="position-relative mb-0 mt-0 ">
            <HomePage />
          </div>
          {/* <FloatingButton /> */}
        </Layout>
      </div>
    </>
  );
}
