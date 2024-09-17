import { Layout } from "@/components/Layout";
import Head from "next/head";
import { ContainerWrapper } from "@/components/layouts/body/ContainerWrapper";
import { Col, Container, Row } from "react-bootstrap";
import {
  monumentExtendedBold,
  // monumentExtendedRegular,
  robotoCondensed,
} from "@/utils/Fonts";
// import Link from "next/link";
import { URLObjType } from "@/components/models/FooterModel";
import { getSocialMediaLinks } from "@/redux/axiosCrud";
import FloatingButton from "@/components/FloatingButton/FloatingButton";
import SponsorForm from "@/components/forms/sponsor/SponsorForm";
import styles from '../components/forms/sponsor/SponsorForm.module.scss'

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

export default function Sponsors({ socialLinks }: PageProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Layout socialLinks={socialLinks}>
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
                {/* <Link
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
                </Link> */}
                <h4
                  className={`${monumentExtendedBold.className} my-3, ${styles.rainbowText}`}
                >
                  PARTNER WITH US NOW:
                </h4>
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>
        <div className={styles.sponsor}>
          <Container className="form-container">
            <Row>
              <Col className="d-flex flex-grow-1 flex-column">
                <div className={styles.sponsorForm}>
                  <SponsorForm />
                </div>
              </Col>
            </Row>
          </Container>
        </div>
        <FloatingButton />
      </Layout>
    </>
  );
}
