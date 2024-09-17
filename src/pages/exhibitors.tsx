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
import FloatingButton from "@/components/FloatingButton/FloatingButton";
import { DefaulLayoutData, DefaulLayoutDataProps } from "@/data";

interface PageProps {
  appData?: DefaulLayoutDataProps;
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData();
    return { props: { appData } };
  } catch (er) {
    return {};
  }
};

export default function Exhibitors({ appData }: PageProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Layout appData={appData}>
        <ContainerWrapper height="85vh" src="/static/images/bg-exhibit.png">
          <Container className="align-items-center  ">
            <Row>
              <Col md={8} lg={8} sm={10} xs={12} className=" flex-column">
                <h1
                  className={`text-white ${monumentExtendedBold.className} heading-tagline-text mb-3`}
                >
                  SHOWCASE YOUR BRAND TO A GLOBAL AUDIENCE
                </h1>
                <p
                  className={`text-white ${robotoCondensed.className} mb-4 heading-subtitle-text `}
                >
                  Join us at the 1 Billion Followers Summit and take advantage
                  of an unparalleled platform to showcase your brand, products,
                  and services to over 30,000 influencers, content creators, and
                  industry leaders from around the world.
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
        <FloatingButton />
      </Layout>
    </>
  );
}
