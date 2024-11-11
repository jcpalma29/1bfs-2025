import {monumentExtendedRegular} from '@/utils/Fonts'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'

const UnlockCardSection = () => {
  return (
    <Container>
      <Row>
        <Col>
          <Container
            style={{
              position: 'relative',
              zIndex: 999,
              background: '#04121d',
              borderRadius: '15px',
              marginBottom: '-11rem',
            }}
            className='p-5 mt-5'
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
            <Row className='px-5'>
              <Col xl={4} className='ps-5'>
                <div className='h-100 position-relative'>
                  <Image
                    style={{
                      borderRadius: '15px',
                      height: '100%',
                    }}
                    src={`/static/images/1b-awards/unlock-1st.png`}
                    height={250}
                    width={200}
                    className='img-fluid card-img-top'
                    alt={`Inspire`}
                    loading='lazy'
                  />
                  <span
                    style={{bottom: '8px'}}
                    className='d-block economy-gradient-txt text-center position-absolute w-100'
                  >
                    FUNDING & GROWTH <br />
                    OPPORTUNITIES
                  </span>
                </div>
              </Col>
              <Col xl={8}>
                <Row>
                  <Col xl={12}>
                    <div className='text-center w-100 pb-2'>
                      <Image
                        style={{
                          borderRadius: '15px',
                          width: '100%',
                          height: '200px',
                        }}
                        src={`/static/images/1b-awards/global-recognition.png`}
                        height={250}
                        width={200}
                        className='img-fluid card-img-top'
                        alt={`Inspire`}
                        loading='lazy'
                      />
                    </div>
                  </Col>
                </Row>
                <Row>
                  <Col xl={6} className='pe-2 pt-2'>
                    <div className='align-content-center w-100'>
                      <Image
                        style={{
                          borderRadius: '15px',
                          width: '100%',
                          height: '200px',
                        }}
                        src={`/static/images/1b-awards/community-connections.png`}
                        height={250}
                        width={200}
                        className='img-fluid card-img-top'
                        alt={`Inspire`}
                        loading='lazy'
                      />
                    </div>
                  </Col>
                  <Col xl={6} className='ps-2 pt-2'>
                    <div className='text-center w-100'>
                      <Image
                        style={{
                          borderRadius: '15px',
                          width: '100%',
                          height: '200px',
                        }}
                        src={`/static/images/1b-awards/unlock-1st.png`}
                        height={250}
                        width={200}
                        className='img-fluid card-img-top'
                        alt={`Inspire`}
                        loading='lazy'
                      />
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
