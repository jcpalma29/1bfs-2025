import { Layout } from "@/components/Layout";
import Head from "next/head";
import { ContainerWrapper } from "@/components/layouts/body/ContainerWrapper";
import { Button, Col, Container, Row } from "react-bootstrap";
import {
  monumentExtendedBold,
  monumentExtendedRegular,
  // monumentExtendedRegular,
  robotoCondensed,
} from "@/utils/Fonts";
// import Link from "next/link";
// import SponsorForm from "@/components/forms/sponsor/SponsorForm";
// import styles from '../components/forms/sponsor/SponsorForm.module.scss'
import FloatingButton from "@/components/FloatingButton/FloatingButton";
import { DefaulLayoutData, DefaulLayoutDataProps } from "@/data";
import Link from "next/link";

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
              <Col md={8} lg={8} sm={10} xs={12} className="flex-column">
                <h1
                  className={`text-white ${monumentExtendedBold.className} heading-tagline-text mb-3`}
                >
                  UNLOCK UNMATCHED OPPORTUNITIES
                </h1>
                <p
                  className={`text-white ${robotoCondensed.className} mb-4 heading-subtitle-text`}
                >
                  Join the world’s most influential gathering of digital content
                  creators, industry pioneers, and thought leaders. Partnering
                  with the 1 Billion Followers Summit places your brand at the
                  forefront of innovation and creativity, offering unparalleled
                  exposure and engagement opportunities.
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
                {/* <h4
                  className={`${monumentExtendedBold.className} my-3, ${styles.rainbowText}`}
                >
                  PARTNER WITH US NOW:
                </h4> */}
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>
        {/* <div className={styles.sponsor}>
          <Container className="form-container">
            <Row>
              <Col className="d-flex flex-grow-1 flex-column">
                <Container className={styles.sponsorForm}>
                  <SponsorForm />
                </Container>
              </Col>
            </Row>
          </Container>
        </div> */}
        <FloatingButton />
      </Layout>
    </>
  );
}
