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
    console.log("er", er);
  }
};

export default function Speakers({ appData }: PageProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Layout appData={appData}>
        <ContainerWrapper height="85vh" src="/static/images/bg-speaker.png">
          <Container className="align-items-center d-flex  ">
            <Row>
              <Col className="d-flex  flex-grow-1 flex-column">
                <h1
                  className={`text-white ${monumentExtendedBold.className} heading-tagline-text mb-3`}
                >
                  SHARE YOUR VISION
                  <br />
                  WITH THE WORLD
                </h1>
                <p
                  className={`text-white ${robotoCondensed.className} mb-4 heading-subtitle-text`}
                >
                  Are you a trailblazer in your field with groundbreaking ideas
                  and insights?
                  <br />
                  The 2025 1 Billion Followers Summit is your platform to
                  influence and
                  <br />
                  engage a global community of influencers, content creators,
                  and
                  <br />
                  digital innovators. Join us and leave your mark on the future
                  of
                  <br />
                  digital content and creativity.
                </p>
                <Link
                  href={"https://1bfs.typeform.com/to/TDEan8GU"}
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
