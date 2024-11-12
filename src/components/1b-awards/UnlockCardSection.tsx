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
            className='p-sm-5 p-md-5 p-lg-5 p-xl-5 p-3 mt-5'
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
              <Col
                md={5}
                lg={5}
                xl={5}
                xs={12}
                className='px-0 d-none d-sm-block d-md-block d-lg-block d-xl-block'
              >
                <div className='image-scale text-center position-relative'>
                  <Image
                    style={{
                      borderRadius: '15px',
                      width: '100%',
                      height: '525px',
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
              <Col
                md={7}
                lg={7}
                xl={7}
                xs={12}
                className='d-none d-sm-block d-md-block d-lg-block d-xl-block'
              >
                <Row>
                  <Col xl={12} xs={12} className=''>
                    <div className='position-relative'>
                      <Image
                        style={{
                          borderRadius: '15px',
                          width: '100%',
                          height: '250px',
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
                          className='d-block unlock-gradient-txt text-center position-absolute'
                          style={{
                            right: '25px',
                            bottom: '85px',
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
                  <Col md={6} lg={6} xl={6} xs={12}>
                    <div className='mt-4 position-relative' style={{height: '100%'}}>
                      <Image
                        style={{
                          borderRadius: '15px',
                          height: '250px',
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
                  <Col md={6} lg={6} xl={6} xs={12}>
                    <div className='mt-4 position-relative' style={{height: '100%'}}>
                      <Image
                        style={{
                          borderRadius: '15px',
                          height: '250px',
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
              {/* Mobile view */}
              <Col xs={12} className='d-block d-sm-none d-md-none d-lg-none d-xl-none'>
                <div>
                  <div className='image-scale text-center position-relative mb-3'>
                    <Image
                      style={{
                        borderRadius: '15px',
                        width: '100%',
                        height: '200px',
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
                  <div className='position-relative mb-3'>
                    <Image
                      style={{
                        borderRadius: '15px',
                        width: '100%',
                        height: '200px',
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
                        className='d-block unlock-gradient-txt text-center position-absolute'
                        style={{
                          right: '25px',
                          bottom: '60px',
                        }}
                      >
                        GLOBAL <br />
                        RECOGNIZATION
                      </span>
                    </div>
                  </div>
                  <div className=' position-relative mb-3'>
                    <Image
                      style={{
                        borderRadius: '15px',
                        height: '200px',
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
                  <div className=' position-relative' style={{height: '100%'}}>
                    <Image
                      style={{
                        borderRadius: '15px',
                        height: '200px',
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
                </div>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default UnlockCardSection
