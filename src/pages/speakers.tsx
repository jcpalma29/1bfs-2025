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
                      SHARE YOUR VISION WITH THE WORLD
                    </h1>
                    <p className="text-light">
                      Are you a trailblazer in your field with groundbreaking
                      ideas and insights? The 2025 1 Billion Followers Summit is
                      your platform to influence and engage a global community
                      of influencers, content creators, and digital innovators.
                      Join us and leave your mark on the future of digital
                      content and creativity.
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
