import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'

const JourneySection = () => {
  return (
    <Container fluid className='px-0 journey-bg-technology'>
      <Row>
        <Col>
          <Container className='p-4 my-5'>
            <Row className='text-center'>
              <Col>
                <h3 className={`${monumentExtendedRegular.className} text-white mb-4`}>
                  YOUR JOURNET TO THE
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
            <Row>
              <Col className='px-0'>
                <Container className='border-dsh'>
                  <Row>
                    <Col>
                      <div className='d-flex p-5'>
                        <div className=''>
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
                            Content creators to be chosen for their impactful 'Content for Good'
                            project
                          </span>
                        </div>
                        <div className='align-content-center'>
                          <h1 className='text-white'>&#8594;</h1>
                        </div>
                      </div>
                    </Col>
                    <Col>
                      <span
                        style={{color: '#a3a8af'}}
                        className={`${robotoCondensed.className} text-center`}
                      >
                        Highest-voted projects will be announce online, gaining recognition on a
                        global scale
                      </span>
                    </Col>
                    <Col>
                      <span
                        style={{color: '#a3a8af'}}
                        className={`${robotoCondensed.className} text-center`}
                      >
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
    </Container>
  )
}

export default JourneySection
