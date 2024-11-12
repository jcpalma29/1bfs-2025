import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'
import JorneyScrollingSection from './JorneyScrollingSection'
import UnlockCardSection from './UnlockCardSection'
import FaqSection from './Faq'
import {FaqModel} from '@/data/types/Faq'
import {PUBLIC_FILE_URL} from '@/config/env'
import {KTSVG} from '../icon/KSTVG'
interface JourneySectionProps {
  faq?: FaqModel[]
}

const JourneySection = ({faq}: JourneySectionProps) => {
  return (
    <Container
      data-spy='scroll'
      data-target='#list-example'
      data-offset='50'
      fluid
      className='px-0 pt-5 bg-awards-color'
      id='leave-scroll-area'
      style={{
        backgroundImage: `url(${PUBLIC_FILE_URL}/prestigious-bg.png)`,
        backgroundRepeat: 'repeat',
      }}
    >
      <Row>
        <Col>
          <Container fluid='xl' className='p-4'>
            <Row className='text-center'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} text-white my-4`}>
                  YOUR JOURNEY TO THE
                </h1>
              </Col>
            </Row>
            <Row className='text-center mb-xl-5'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} mb-4 journey-heading`}>
                  1 BILLION AWARDS
                </h1>
              </Col>
            </Row>
            <Row>
              <Col>
                <Container fluid className='border-dsh p-5 p-md-5 p-sm-3 my-5'>
                  <Row>
                    <Col xs={12} sm={3}>
                      <div className='d-flex align-content-center justify-content-center mb-3'>
                        <KTSVG path='/static/icons/step-1.svg' className='me-3' />
                        <h1 className={`${monumentExtendedRegular.className} mb-0 journey-heading`}>
                          10
                        </h1>
                      </div>
                      <span className={`${robotoCondensed.className} text-color-gray`}>
                        {`Content creators to be chosen for their impactful 'Content for Good' project`}
                      </span>
                    </Col>
                    <Col className='align-content-center'>
                      <h1 className='text-white text-center mb-0 py-5 d-none d-sm-block'>
                        &#8594;
                      </h1>
                      <h1 className='text-white text-center mb-0 py-5 d-block d-sm-none fs-h-45px'>
                        &#8681;
                      </h1>
                    </Col>
                    <Col xs={12} sm={3}>
                      <div className='d-flex align-content-center justify-content-center mb-3'>
                        <KTSVG path='/static/icons/step-2.svg' className='me-3' />
                        <h1 className={`${monumentExtendedRegular.className} mb-0 journey-heading`}>
                          5
                        </h1>
                      </div>
                      <span className={`${robotoCondensed.className} text-color-gray`}>
                        Highest-voted projects will be announce online, gaining recognition on a
                        global scale
                      </span>
                    </Col>
                    <Col className='align-content-center'>
                      <h1 className='text-white text-center mb-0 py-5 d-none d-sm-block'>
                        &#8594;
                      </h1>
                      <h1 className='text-white text-center mb-0 py-5 d-block d-sm-none fs-h-45px'>
                        &#8681;
                      </h1>
                    </Col>
                    <Col xs={12} sm={3}>
                      <div className='d-flex align-content-center justify-content-center mb-3'>
                        <KTSVG path='/static/icons/step-3.svg' className='me-3' />
                        <h1 className={`${monumentExtendedRegular.className} mb-0 journey-heading`}>
                          1
                        </h1>
                      </div>
                      <span className={`${robotoCondensed.className} text-color-gray`}>
                        The judges will select the ultimate winner to be celebrated at the 1Billion
                        Followers Summit.
                      </span>
                    </Col>
                  </Row>
                </Container>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
      <Row>
        <Col className=''>
          <JorneyScrollingSection />
        </Col>
      </Row>
      <Row style={{position: 'relative', marginBottom: '-150px', zIndex: 1}}>
        <Col>
          <UnlockCardSection />
        </Col>
      </Row>
      <Row>
        <Col>
          <div className='px-0 bg-white' style={{height: '200px', marginBottom: '-5px'}}></div>
        </Col>
      </Row>
      <Row className=''>
        <Col className='px-0'>
          <FaqSection faq={faq} />
        </Col>
      </Row>
    </Container>
  )
}

export default JourneySection
