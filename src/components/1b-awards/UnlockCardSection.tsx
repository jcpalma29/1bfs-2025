import {monumentExtendedRegular} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'

const UnlockCardSection = () => {
  return (
    <Container fluid='xl' className='p-4'>
      <Row>
        <Col>
          <Container fluid className='unlock-unlimited br-15px p-2 p-sm-5'>
            <Row className='text-center'>
              <Col>
                <h3 className={`${monumentExtendedRegular.className} text-white my-4`}>
                  UNLOCK UNLIMITED
                </h3>
              </Col>
            </Row>
            <Row className='text-center mb-4'>
              <Col>
                <h3 className={`${monumentExtendedRegular.className} mb-2 journey-heading`}>
                  OPPORTUNITIES
                </h3>
              </Col>
            </Row>
            <Row className='justify-content-between p-3 p-sm-0'>
              <Col sm={12} md={5} className='mb-4 mb-md-0'>
                <div
                  style={{
                    backgroundImage: `url(/static/images/site/event-signing-fund.jpg)`,
                  }}
                  className='h-100 unlock-long unlock-img br-15px'
                >
                  <div className='unlock-backdrop br-15px h-100 align-content-end text-center'>
                    <h6 className='unlock-gradient-txt mb-4'>
                      FUNDING & GROWTH <br />
                      OPPORTUNITIES
                    </h6>
                  </div>
                </div>
              </Col>
              <Col sm={12} md={7}>
                <Container fluid className='px-0'>
                  <Row className='g-4'>
                    <Col sm={12}>
                      <div
                        style={{
                          backgroundImage: `url(/static/images/site/event-award-winner.jpg)`,
                        }}
                        className='h-100 unlock-img unlock-wide br-15px mb-3'
                      >
                        <div className='unlock-backdrop br-15px h-100 align-content-end text-center'>
                          <h6 className='unlock-gradient-txt mb-4'>
                            GLOBAL <br />
                            RECOGNIZATION
                          </h6>
                        </div>
                      </div>
                    </Col>
                    <Col sm={12} md={6}>
                      <div
                        style={{
                          backgroundImage: `url(/static/images/site/creators-wall.jpg)`,
                        }}
                        className='h-100 unlock-img unlock-short br-15px'
                      >
                        <div className='unlock-backdrop br-15px h-100 align-content-end text-center'>
                          <h6 className='unlock-gradient-txt mb-4 mb-3'>
                            COMMUNITY & <br />
                            CONNECTIONS
                          </h6>
                        </div>
                      </div>
                    </Col>
                    <Col sm={12} md={6}>
                      <div
                        style={{
                          backgroundImage: `url(/static/images/site/event-expo-stage.jpg)`,
                        }}
                        className='h-100 unlock-img unlock-short br-15px'
                      >
                        <div className='unlock-backdrop br-15px h-100 align-content-end text-center'>
                          <h6 className='unlock-gradient-txt mb-4'>
                            EXCLUSIVE SUMMIT <br />
                            EXPERIENCE
                          </h6>
                        </div>
                      </div>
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

export default UnlockCardSection
