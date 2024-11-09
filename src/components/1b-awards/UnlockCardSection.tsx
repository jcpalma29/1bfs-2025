import {monumentExtendedRegular} from '@/utils/Fonts'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'

const UnlockCardSection = () => {
  return (
    <Container>
      <Row>
        <Col>
          <Container style={{background: '#04121d', borderRadius: '15px'}} className='p-5 my-5'>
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
            <Row>
              <Col xl={4} className='px-0'>
                <div className='text-center h-100'>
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
                </div>
              </Col>
              <Col xl={8}>
                <Row>
                  <Col xl={12}>
                    <div className='text-center'>
                      <Image
                        style={{
                          borderRadius: '15px',
                          width: '350px',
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
                <Row>
                  <Col xl={6}>
                    <div className='text-center'>
                      <Image
                        style={{
                          borderRadius: '15px',
                          width: '350px',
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
                  <Col xl={6}>
                    <div className='text-center'>
                      <Image
                        style={{
                          borderRadius: '15px',
                          width: '350px',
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
