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

export default function Sponsors({ appData }: PageProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Layout appData={appData}>
        <ContainerWrapper height="85vh" src="/static/images/bg-partner.png">
          <Container className="align-items-center d-flex  ">
            <Row>
              <Col className="d-flex  flex-grow-1 flex-column">
                <h1
                  className={`text-white ${monumentExtendedBold.className} heading-tagline-text mb-3`}
                >
                  UNLOCK UNMATCHED
                  <br /> OPPORTUNITIES
                </h1>
                <p
                  className={`text-white ${robotoCondensed.className} mb-4 heading-subtitle-text`}
                >
                  Join the world’s most influential gathering of digital content
                  <br />
                  creators, industry pioneers, and thought leaders. Partnering
                  with
                  <br />
                  the 1 Billion Followers Summit places your brand at the
                  forefront of
                  <br />
                  innovation and creativity, offering unparalleled exposure and
                  <br />
                  engagement opportunities.
                </p>
                <Link
                  href={"https://1bfs.typeform.com/to/HR2dQTLJ"}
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
