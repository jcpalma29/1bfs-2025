import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular} from '@/utils/Fonts'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'

const UnlockCardSection = () => {
  return (
    <Container>
      <Row>
        <Col>
          <Container
            style={{background: '#04121d', borderRadius: '15px'}}
            className='p-5 my-5 h-100 w-100'
          >
            <Row className='text-center'>
              <Col>
                <h3 className={`${monumentExtendedRegular.className} text-white mb-4`}>
                  UNLOCK UNLIMITED
                </h3>
              </Col>
            </Row>
            <Row className='text-center mb-xl-5 mb-3'>
              <Col>
                <h3 className={`${monumentExtendedRegular.className} mb-2 journey-heading`}>
                  OPPORTUNITIES
                </h3>
              </Col>
            </Row>
            <Row className='d-flex'>
              <Col xl={5} className='px-0'>
                <div
                  className='image-scale text-center position-relative'
                  // style={{height: 'auto'}}
                >
                  <Image
                    style={{
                      borderRadius: '15px',
                      maxWidth: '100%',
                      height: 'auto%',
                    }}
                    src={`${PUBLIC_FILE_URL}/unlock-image1.png`}
                    height={500}
                    width={500}
                    className='img-fluid'
                    alt={`Inspire`}
                    loading='lazy'
                  />
                  <span
                    className='d-block unlock-gradient-txt text-center position-absolute w-100'
                    style={{
                      position: 'absolute',
                      right: '50%',
                      left: '0%',
                      bottom: '6%',
                      textAlign: 'center',
                      // zIndex: '5',
                    }}
                  >
                    FUNDING & GROWTH <br />
                    OPPORTUNITIES
                  </span>
                </div>
              </Col>
              <Col xl={7}>
                <Row>
                  <Col xl={12}>
                    <div className='position-relative'>
                      <Image
                        style={{
                          borderRadius: '15px',
                          height: '100%',
                          width: '100%',
                          // width: '700px',
                          // height: '150px',
                          // objectFit: 'cover',
                          // objectPosition: '0% 85%',
                        }}
                        src={`${PUBLIC_FILE_URL}/unlock-image3.png`}
                        height={500}
                        width={500}
                        className='img-fluid'
                        alt={`Inspire`}
                        loading='lazy'
                      />
                      <div>
                        <span
                          className='d-block unlock-gradient-txt text-center position-absolute w-100'
                          style={{
                            position: 'absolute',
                            right: '50%',
                            left: '30%',
                            bottom: '25%',
                            textAlign: 'center',
                            // zIndex: '5',
                          }}
                        >
                          GLOBAL <br />
                          RECOGNIZATION
                        </span>
                      </div>
                    </div>
                  </Col>
                </Row>
                <Row>
                  <Col xl={6}>
                    <div className='mt-4 position-relative' style={{height: '100%'}}>
                      <Image
                        style={{
                          borderRadius: '15px',
                          height: '100%',
                        }}
                        src={`${PUBLIC_FILE_URL}/unlock-image2.png`}
                        height={500}
                        width={500}
                        className='img-fluid'
                        alt={`Inspire`}
                        loading='lazy'
                      />
                      <span
                        style={{bottom: '10%'}}
                        className='d-block unlock-gradient-txt text-center position-absolute w-100'
                      >
                        COMMUNITY & <br />
                        CONNECTIONS
                      </span>
                    </div>
                  </Col>
                  <Col xl={6}>
                    <div className='mt-4 position-relative' style={{height: '100%'}}>
                      <Image
                        style={{
                          borderRadius: '15px',
                          height: '100%',
                        }}
                        src={`${PUBLIC_FILE_URL}/unlock-image4.png`}
                        height={500}
                        width={500}
                        className='img-fluid'
                        alt={`Inspire`}
                        loading='lazy'
                      />
                      <span
                        style={{bottom: '10%'}}
                        className='d-block unlock-gradient-txt text-center position-absolute w-100'
                      >
                        EXCLUSIVE SUMMIT <br />
                        EXPERIENCE
                      </span>
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default UnlockCardSection
