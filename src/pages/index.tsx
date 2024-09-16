"use client";
import { Layout } from "@/components/Layout";
import Head from "next/head";
import { ContainerWrapper } from "@/components/layouts/body/ContainerWrapper";
import {
  PUBLIC_DESKTOP_THUMBNAIL,
  PUBLIC_MOBILE_THUMBNAIL,
  PUBLIC_STREAMING_MOBILE_URL,
  PUBLIC_STREAMING_URL,
} from "@/config/env";
import { Button, Col, Container, Row } from "react-bootstrap";
import { monumentExtendedBold, monumentExtendedRegular } from "@/utils/Fonts";
import { useBreakpoint } from "@/hooks/useBreakPoints";
import Link from "next/link";
import StatsSection from "@/components/home/StatsSection";
import { URLObjType } from "@/components/models/FooterModel";
import { getSocialMediaLinks } from "@/redux/axiosCrud";
import FloatingButton from "@/components/FloatingButton/FloatingButton";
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

export default function Home({ socialLinks }: PageProps) {
  const { isMobile } = useBreakpoint();

  noStore();
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="container-fluid gx-0 mb-0 mt-0">
        <Layout socialLinks={socialLinks}>
          <ContainerWrapper
            height="85vh"
            isVideo={true}
            src={isMobile ? PUBLIC_STREAMING_MOBILE_URL : PUBLIC_STREAMING_URL}
            thumbnail={
              isMobile ? PUBLIC_MOBILE_THUMBNAIL : PUBLIC_DESKTOP_THUMBNAIL
            }
          >
            <Container className="mb-5">
              <Row className="mb-2">
                <Col>
                  <h1
                    className={`mb-10 text-white ${monumentExtendedRegular.className} home-tagline-text`}
                  >
                    JOIN THE LARGEST
                    <br /> CONTENT CREATOR EXPO!
                  </h1>
                </Col>
              </Row>
              <Row className="mb-3">
                <Col>
                  <h1
                    className={`mb-10 ${
                      isMobile ? "mobile-gradient-heading" : "gradient-heading"
                    }  ${monumentExtendedBold.className}  home-tagline-text`}
                  >
                    JAN 11, 12 & 13, 2025 DUBAI
                  </h1>
                </Col>
              </Row>
              <Row>
                <Col>
                  <Link
                    href={"/booking"}
                    className={monumentExtendedRegular.className}
                  >
                    <Button
                      className="home-ticket-button border-0 text-white"
                      size="lg"
                    >
                      BOOK YOUR TICKET
                    </Button>
                  </Link>
                </Col>
              </Row>
            </Container>
          </ContainerWrapper>

          <StatsSection />
        </Layout>
        <FloatingButton />
      </div>
    </>
  );
}
