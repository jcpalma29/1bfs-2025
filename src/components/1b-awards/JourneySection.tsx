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
      className='px-0 bg-awards-color'
      id='leave-scroll-area'
      style={{
        backgroundImage: `url(${PUBLIC_FILE_URL}/prestigious-bg.png?duotone=06141E,06141E&duotone-alpha=60)`,
        backgroundRepeat: 'repeat',
      }}
    >
      <Row>
        <Col>
          <Container className='p-4 my-5'>
            <Row className='text-center'>
              <Col>
                <h3 className={`${monumentExtendedRegular.className} text-white mb-4`}>
                  YOUR JOURNEY TO THE
                </h3>
              </Col>
            </Row>
            <Row className='text-center mb-xl-5 mb-3'>
              <Col>
                <h3 className={`${monumentExtendedRegular.className} mb-2 journey-heading`}>
                  1 BILLION AWARDS
                </h3>
              </Col>
            </Row>
            <Row className='d-sm-none d-md-none d-lg-none d-xl-block d-none'>
              <Col className='px-0'>
                <Container className='border-dsh h-100 px-0'>
                  <div className='d-flex'>
                    <div className='py-5'>
                      <div className='px-5'>
                        <div className='d-flex justify-content-center'>
                          <div className='mb-3 me-2'>
                            <KTSVG path='/static/icons/step-1.svg' />
                          </div>
                          <h3
                            className={`${monumentExtendedRegular.className} mb-2 journey-heading`}
                          >
                            10
                          </h3>
                        </div>
                        <span style={{color: '#a3a8af'}} className={`${robotoCondensed.className}`}>
                          {`Content creators to be chosen for their impactful 'Content for Good'
                            project`}
                        </span>
                      </div>
                    </div>
                    <div className='py-5 align-content-center'>
                      <h1 className='text-white'>&#8594;</h1>
                    </div>
                    <div className='d-flex py-5'>
                      <div className='px-5'>
                        <div className='d-flex justify-content-center'>
                          <div className='mb-3 me-2'>
                            <KTSVG path='/static/icons/step-2.svg' />
                          </div>
                          <h3
                            className={`${monumentExtendedRegular.className} mb-0 journey-heading`}
                          >
                            5
                          </h3>
                        </div>
                        <span
                          style={{color: '#a3a8af'}}
                          className={`${robotoCondensed.className} text-center`}
                        >
                          Highest-voted projects will be announce online, gaining recognition on a
                          global scale
                        </span>
                      </div>
                    </div>
                    <div className='py-5 align-content-center'>
                      <h1 className='text-white'>&#8594;</h1>
                    </div>
                    <div className='d-flex py-5'>
                      <div className='px-5'>
                        <div className='d-flex justify-content-center'>
                          <div className='mb-3 me-2'>
                            <KTSVG path='/static/icons/step-3.svg' />
                          </div>
                          <h3
                            className={`${monumentExtendedRegular.className} mb-0 journey-heading`}
                          >
                            1
                          </h3>
                        </div>
                        <span
                          style={{color: '#a3a8af'}}
                          className={`${robotoCondensed.className} text-center`}
                        >
                          The judges will select the ultimate winner to be celebrated at the
                          1Billion Followers Summit.
                        </span>
                      </div>
                    </div>
                  </div>
                  {/* <Row className=''>
                    <Col className='' style={{width: '30%'}}>
                      <div className='py-5'>
                        <div className='px-5'>
                          <div className='text-center'>
                            <h3
                              className={`${monumentExtendedRegular.className} mb-2 journey-heading`}
                            >
                              10
                            </h3>
                          </div>
                          <span
                            style={{color: '#a3a8af'}}
                            className={`${robotoCondensed.className}`}
                          >
                            {`Content creators to be chosen for their impactful 'Content for Good'
                            project`}
                          </span>
                        </div>
                      </div>
                    </Col>
                    <Col>
                      <div className='d-flex justify-content-center align-items-center h-100'>
                        <h1 className='text-white'>&#8594;</h1>
                      </div>
                    </Col>
                    <Col>
                      <div className='d-flex py-5'>
                        <div className='px-5'>
                          <div className='text-center'>
                            <h3
                              className={`${monumentExtendedRegular.className} mb-2 journey-heading`}
                            >
                              5
                            </h3>
                          </div>
                          <span
                            style={{color: '#a3a8af'}}
                            className={`${robotoCondensed.className} text-center`}
                          >
                            Highest-voted projects will be announce online, gaining recognition on a
                            global scale
                          </span>
                        </div>
                      </div>
                    </Col>
                    <Col>
                      <div className='d-flex justify-content-center align-items-center h-100'>
                        <h1 className='text-white'>&#8594;</h1>
                      </div>
                    </Col>
                    <Col>
                      <div className='d-flex py-5'>
                        <div className='px-5'>
                          <div className='text-center'>
                            <h3
                              className={`${monumentExtendedRegular.className} mb-2 journey-heading`}
                            >
                              1
                            </h3>
                          </div>
                          <span
                            style={{color: '#a3a8af'}}
                            className={`${robotoCondensed.className} text-center`}
                          >
                            The judges will select the ultimate winner to be celebrated at the
                            1Billion Followers Summit.
                          </span>
                        </div>
                      </div>
                    </Col>
                  </Row> */}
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
