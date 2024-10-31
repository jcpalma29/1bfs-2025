import {Layout} from '@/components/Layout'
import {montserrat, monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {Accordion, Col, Container, Row} from 'react-bootstrap'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {GetFaqByEventCode} from '@/data/api/Faqs'
import {FaqModel} from '@/data/types/Faq'
import {useMemo} from 'react'
import {DraftJsRenderer} from '@/utils/DraftJsRenderer'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {MetaCustomHead} from '@/components/MetaHead'

interface PageProps {
  appData?: DefaulLayoutDataProps
  faq?: FaqModel[]
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const faq = await GetFaqByEventCode()
    return {props: {appData, faq}}
  } catch (er) {
    return {}
  }
}

const FaqPage = ({appData, faq}: PageProps) => {
  const renderAccordionItems = useMemo(() => {
    return faq
      ? faq?.map((_faq: FaqModel, i) => (
          <Accordion.Item key={i} eventKey={i.toString()}>
            <Accordion.Header className={`${montserrat.className}`}>{_faq.name}</Accordion.Header>
            <Accordion.Body className={`${robotoCondensed.className} faq-body-text`}>
              <DraftJsRenderer>{_faq.description}</DraftJsRenderer>
            </Accordion.Body>
          </Accordion.Item>
        ))
      : null
  }, [faq])

  return (
    <>
      <MetaCustomHead
        title={'1 Billion Followers Summit - Frequently Asked Questions'}
        description={`1B Pitches is an event at the 1 Billion Followers Summit, where content creators and startups in the content creation space have a chance to shine. Think of it as a "Shark Tank" for the creator economy! Twenty-five innovative startups will get the opportunity to participate in the event and pitch their groundbreaking ideas to a panel of top investors and industry experts. The aim is to advance the creator economy by connecting talented creators with the support and investment needed to turn their visions into reality.`}
      />
      <div className='bg-linear'>
        <Layout appData={appData}>
          <Container fluid='xl'>
            <Row>
              <Col>
                <NavHeader />
              </Col>
            </Row>
            <Row>
              <Col md={8} className='mx-auto my-5'>
                <Container className='faq-page-white p-2 mb-5'>
                  <Row className='d-flex faq-col'>
                    <Col md={12} lg={4} className='pe-0 mt-5'>
                      <h4 className={`${monumentExtendedRegular.className} text-start mt-3`}>
                        ANSWERS TO 1B AWARD
                        <br /> AND 1B PITCHES FAQS
                      </h4>
                    </Col>
                    <Col md={12} lg={8} className='my-5 px-0'>
                      <Accordion className='faq-accordion-item mb-5'>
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
    </>
  )
}

export default FaqPage
