import { Layout } from "@/components/Layout";
import Head from "next/head";
import { ContainerWrapper } from "@/components/layouts/body/ContainerWrapper";
import { Button, Col, Container, Row } from "react-bootstrap";
import {
  monumentExtendedBold,
  monumentExtendedRegular,
  robotoCondensed,
} from "@/utils/Fonts";
import Link from "next/link";
import { URLObjType } from "@/components/models/FooterModel";
import { getSocialMediaLinks } from "@/redux/axiosCrud";
import FloatingButton from "@/components/FloatingButton/FloatingButton";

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

export default function Exhibitors({ socialLinks }: PageProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="container-fluid gx-0 mb-0 mt-0">
        <Layout socialLinks={socialLinks}>
          <ContainerWrapper height="85vh" src="/static/images/bg-exhibit.png">
            <Container className="align-items-center d-flex  ">
              <Row>
                <Col className="d-flex  flex-grow-1 flex-column">
                  <h1
                    className={`text-white ${monumentExtendedBold.className} heading-tagline-text mb-3`}
                  >
                    SHOWCASE YOUR BRAND
                    <br /> TO A GLOBAL AUDIENCE
                  </h1>
                  <p
                    className={`text-white ${robotoCondensed.className} mb-4 heading-subtitle-text `}
                  >
                    Join us at the 1 Billion Followers Summit and take advantage
                    <br /> of an unparalleled platform to showcase your brand,
                    <br /> products, and services to over 30,000 influencers,
                    content
                    <br /> creators, and industry leaders from around the world.
                  </p>
                  <Link
                    href={
                      "https://1bfs.typeform.com/to/HR2dQTLJ?typeform-source=www.1billionsummit.com"
                    }
                    target="_blank"
                    className={monumentExtendedRegular.className}
                  >
                    <Button
                      className="home-ticket-button border-0 text-white"
                      size="lg"
                    >
                      APPLY NOW
                    </Button>
                  </Link>
                </Col>
              </Row>
            </Container>
          </ContainerWrapper>
        </Layout>
        <FloatingButton />
      </div>
    </>
  );
}
