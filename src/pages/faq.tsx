import { Layout } from "@/components/Layout";
import {
  montserrat,
  monumentExtendedRegular,
  robotoCondensed,
} from "@/utils/Fonts";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import { Accordion, Col, Container, Row } from "react-bootstrap";
import { DefaulLayoutData, DefaulLayoutDataProps } from "@/data";
import { GetFaqByEventCode } from "@/data/api/Faqs";
import { FaqModel } from "@/data/types/Faq";
import { useMemo } from "react";
import { DraftJsRenderer } from "@/utils/DraftJsRenderer";
import FloatingButton from "@/components/FloatingButton/FloatingButton";

interface PageProps {
  appData?: DefaulLayoutDataProps;
  faq?: FaqModel[];
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData();
    const faq = await GetFaqByEventCode();
    return { props: { appData, faq } };
  } catch (er) {
    return {};
  }
};

const FaqPage = ({ appData, faq }: PageProps) => {
  const renderAccordionItems = useMemo(() => {
    return faq
      ? faq?.map((_faq: FaqModel, i) => (
          <Accordion.Item key={i} eventKey={i.toString()}>
            <Accordion.Header className={`${montserrat.className}`}>
              {_faq.name}
            </Accordion.Header>
            <Accordion.Body
              className={`${robotoCondensed.className} faq-body-text`}
            >
              <DraftJsRenderer>{_faq.description}</DraftJsRenderer>
            </Accordion.Body>
          </Accordion.Item>
        ))
      : null;
  }, [faq]);

  return (
    <div className="booking-background-wrapper">
      <Layout appData={appData}>
        <Container fluid="xl">
          <Row>
            <Col>
              <NavHeader />
            </Col>
          </Row>
          <Row>
            <Col md={8} className="mx-auto my-5">
              <Container className="faq-page-white p-2 mb-5">
                <Row className="d-flex faq-col">
                  <Col md={4} lg={4} className="px-0 mt-5">
                    <h4
                      className={`${monumentExtendedRegular.className} text-start`}
                    >
                      ANSWERS TO <br /> 1B PITCHES FAQS
                    </h4>
                  </Col>
                  <Col md={8} lg={8} className="my-5 px-0">
                    <Accordion
                      defaultActiveKey="0"
                      className="faq-accordion-item"
                    >
                      {renderAccordionItems}
                    </Accordion>
                  </Col>
                </Row>
              </Container>
            </Col>
          </Row>
        </Container>
        <FloatingButton />
      </Layout>
    </div>
  );
};

export default FaqPage;
