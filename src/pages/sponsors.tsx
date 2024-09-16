import React from "react";
import { Container, Col, Row, Button } from "react-bootstrap";
import { ContainerWrapper } from "@/components/layouts/body/ContainerWrapper";
import { Layout } from "@/components/Layout";
import Head from "next/head";

export default function Sponsors() {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="container-fluid gx-0 mb-0 mt-0">
        <Layout>
          <div className="position-relative mb-0 mt-0 ">
            <ContainerWrapper
              height="85vh"
              src="/static/images/icons/1billionsummit.jpg"
            >
              <Container>
                <Row>
                  <Col className={"col-lg-8"}>
                    <h1 className="text-light">
                      UNLOCK UNMATCHED OPPORTUNITIES
                    </h1>
                    <p className="text-light">
                      Join the world’s most influential gathering of digital
                      content creators, industry pioneers, and thought leaders.
                      Partnering with the 1 Billion Followers Summit places your
                      brand at the forefront of innovation and creativity,
                      offering unparalleled exposure and engagement
                      opportunities.
                    </p>
                    <Button
                      className="home-ticket-button border-0 text-white"
                      size="lg"
                      href="https://1bfs.typeform.com/to/UWSHJ7ZL?typeform-source=www.1billionsummit.com"
                      target="_blank"
                    >
                      APPLY NOW!
                    </Button>
                  </Col>
                </Row>
              </Container>
            </ContainerWrapper>
          </div>
        </Layout>
      </div>
    </>
  );
}
