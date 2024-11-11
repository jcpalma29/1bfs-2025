import {PUBLIC_FILE_URL} from '@/config/env'
import {DefaulLayoutDataProps} from '@/data'
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'
import Marquee from 'react-fast-marquee'

interface PageProps {
  appData?: DefaulLayoutDataProps
}
const PrestigiousSection = ({appData}: PageProps) => {
  return (
    <Container fluid className='px-0 bg-track-color'>
      <Row>
        <Col style={{zIndex: '9', marginTop: '-20px'}}>
          <div className='bg-slider text-black pt-2 h-30'>
            <Marquee autoFill={true} speed={70}>
              <h5>
                {' '}
                &#10023; 1B AWARDS &#10023; STORYTELLING &#10023; INOVATION &#10023; IMPACTFUL
                CONTENT&#160;
              </h5>
            </Marquee>
          </div>

          <Container className='p-4' style={{marginTop: '100px'}}>
            <Row>
              <Col sm={6} md={6} lg={6} xl={6} xs={12}>
                <div>
                  <h2
                    className={`${monumentExtendedRegular.className} mb-4 economy-gradient-heading`}
                  >
                    1B AWARDS
                  </h2>
                  <h1 className={`${monumentExtendedRegular.className} mb-4 text-white`}>
                    The most prestigious and valuable award in the world
                  </h1>
                  <h3 className={`${robotoCondensed.className} mb-4 economy-gradient-heading`}>
                    FOR CONTENT CREATORS
                  </h3>
                  <h6 className={`${robotoCondensed.className} mb-4 text-white opacity-50`}>
                    With a prize of US $1 million, the 1B Award stands as the world’s most
                    prestigious and valuable award in the world of content creation. It honors
                    creators whose scientific, cultural, humanitarian, educational, edutainment,
                    etc. work drives positive change and progress within communities. This is the
                    ultimate recognition for those shaping a better future through the power of
                    content.
                  </h6>
                </div>
              </Col>
              <Col
                sm={6}
                md={6}
                lg={6}
                xl={6}
                xs={12}
                className='cs-pad-60 px-0 d-none d-sm-block d-md-block d-lg-block d-xl-block'
              >
                <div className='d-flex h-100 justify-content-end'>
                  <div className='d-flex flex-column justify-content-center me-4'>
                    <Image
                      style={{
                        width: '100px',
                        height: '300px',
                        objectFit: 'cover',
                        borderRadius: '70px',
                      }}
                      src={`${PUBLIC_FILE_URL}/capsule-img1.png`}
                      height={500}
                      width={500}
                      className='img-fluid card-img-top'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                  </div>
                  <div className='d-flex flex-column me-4'>
                    <Image
                      style={{
                        width: '100px',
                        height: '300px',
                        objectFit: 'cover',
                        borderRadius: '70px',
                      }}
                      src={`${PUBLIC_FILE_URL}/capsule-img2.png`}
                      height={500}
                      width={500}
                      className='img-fluid card-img-top mb-3'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                    <Image
                      style={{
                        width: '100px',
                        height: '300px',
                        objectFit: 'cover',
                        borderRadius: '70px',
                      }}
                      src={`${PUBLIC_FILE_URL}/capsule-img3.png`}
                      height={500}
                      width={500}
                      className='img-fluid card-img-top'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                  </div>
                  <div className='d-flex flex-column me-4' style={{marginTop: '-66px'}}>
                    <Image
                      style={{
                        width: '100px',
                        height: '300px',
                        objectFit: 'cover',
                        borderRadius: '70px',
                        objectPosition: '40%',
                      }}
                      src={`${PUBLIC_FILE_URL}/capsule-img4.png`}
                      height={500}
                      width={500}
                      className='img-fluid card-img-top mb-3'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                    <Image
                      style={{
                        width: '100px',
                        height: '300px',
                        objectFit: 'cover',
                        borderRadius: '70px',
                        objectPosition: '43%',
                      }}
                      src={`${PUBLIC_FILE_URL}/capsule-img5.png`}
                      height={500}
                      width={500}
                      className='img-fluid card-img-top'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                  </div>
                  <div className='d-flex flex-column' style={{marginTop: '-15px'}}>
                    <Image
                      style={{
                        width: '100px',
                        height: '300px',
                        objectFit: 'cover',
                        borderRadius: '70px',
                        objectPosition: '50%',
                      }}
                      src={`${PUBLIC_FILE_URL}/capsule-img6.png`}
                      height={500}
                      width={500}
                      className='img-fluid card-img-top mb-3'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                    <Image
                      style={{
                        width: '100px',
                        height: '300px',
                        objectFit: 'cover',
                        borderRadius: '70px',
                        objectPosition: '45%',
                      }}
                      src={`${PUBLIC_FILE_URL}/capsule-img7.png`}
                      height={500}
                      width={500}
                      className='img-fluid card-img-top'
                      alt={`Inspire`}
                      loading='lazy'
                    />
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

export default PrestigiousSection
