import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'
import Marquee from 'react-fast-marquee'

const PrestigiousSection = () => {
  return (
    <Container
      fluid
      className='px-0 bg-awards-color'
      style={{
        backgroundImage: `url(${PUBLIC_FILE_URL}/prestigious-bg.png?duotone=06141E,06141E&duotone-alpha=60)`,
        backgroundRepeat: 'repeat',
      }}
    >
      <Row>
        <Col style={{zIndex: '9', marginTop: '-20px'}}>
          <div className='bg-slider text-black'>
            <Marquee autoFill={true} speed={70}>
              <h6 className='py-3 m-0'>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>1B AWARDS</span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>STORYTELLING</span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>INOVATION</span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>
                  IMPACTFUL CONTENT
                </span>
              </h6>
            </Marquee>
          </div>

          <Container fluid='xl' className='px-4 py-5 mt-0 mt-sm-5'>
            <Row>
              <Col md={6} sm={12} className='order-2 order-md-2'>
                <h2
                  className={`${monumentExtendedRegular.className} mb-4 economy-gradient-heading`}
                >
                  1B AWARD
                </h2>
                <h1 className={`${monumentExtendedRegular.className} mb-4 text-white`}>
                  The most prestigious and valuable award in the world
                </h1>
                <h1 className={`${robotoCondensedBold.className} mb-4 economy-gradient-heading`}>
                  FOR CONTENT CREATORS
                </h1>
                <h3 className={`${robotoCondensed.className} mb-4 text-white opacity-50`}>
                  With a prize of US $1 million, the 1B Award stands as the world’s most prestigious
                  and valuable award in the world of content creation. It honors creators whose
                  scientific, cultural, humanitarian, educational, edutainment, etc. work drives
                  positive change and progress within communities. This is the ultimate recognition
                  for those shaping a better future through the power of content.
                </h3>
              </Col>
              <Col md={6} sm={12} className='cs-pad-60 px-0 order-1 order-md-2 mb-5'>
                <div className='d-flex h-100 justify-content-center'>
                  <div className='d-flex flex-column justify-content-center me-2 me-md-3'>
                    <Image
                      src={`${PUBLIC_FILE_URL}/capsule-img1.png?fit=crop&w=100&h=300&auto=format`}
                      height={300}
                      width={100}
                      className='img-fluid img-awards'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                  </div>
                  <div className='d-flex flex-column me-2 me-md-3'>
                    <Image
                      src={`${PUBLIC_FILE_URL}/capsule-img2.png?fit=crop&w=100&h=300&auto=format`}
                      height={300}
                      width={100}
                      className='img-fluid img-awards mb-3'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                    <Image
                      src={`${PUBLIC_FILE_URL}/capsule-img3.png?fit=crop&w=100&h=300&auto=format`}
                      height={300}
                      width={100}
                      className='img-fluid img-awards'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                  </div>
                  <div className='d-flex flex-column me-2 me-md-3' style={{marginTop: '-66px'}}>
                    <Image
                      src={`${PUBLIC_FILE_URL}/capsule-img4.png?fit=crop&w=100&h=300&auto=format`}
                      height={300}
                      width={100}
                      className='img-fluid img-awards mb-3'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                    <Image
                      src={`${PUBLIC_FILE_URL}/capsule-img5.png?fit=crop&w=100&h=300&auto=format`}
                      height={300}
                      width={100}
                      className='img-fluid img-awards'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                  </div>
                  <div className='d-flex flex-column' style={{marginTop: '-15px'}}>
                    <Image
                      src={`${PUBLIC_FILE_URL}/capsule-img6.png?fit=crop&w=100&h=300&auto=format`}
                      height={300}
                      width={100}
                      className='img-fluid img-awards mb-3'
                      alt={`Inspire`}
                      loading='lazy'
                    />
                    <Image
                      src={`${PUBLIC_FILE_URL}/capsule-img7.png?fit=crop&w=100&h=300&auto=format`}
                      height={300}
                      width={100}
                      className='img-fluid img-awards'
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
