import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'
import Marquee from 'react-fast-marquee'

const VenueSection = () => {
  return (
    <Container
      fluid
      className='px-0 '
      style={{
        background: '#17292D',
      }}
    >
      <Row>
        <Col style={{zIndex: '9', marginTop: '180px'}}>
          <div className='bg-slider-venue text-black'>
            <Marquee autoFill={true} speed={70} direction='right'>
              <h6 className='py-3 m-0'>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>
                  JUMEIRAH EMIRATES TOWERS
                </span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>
                  {' '}
                  MUSEUM OF THE FUTURE
                </span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}> DIFC</span>
              </h6>
            </Marquee>
          </div>

          <Container fluid='xl' className='px-4 py-5 mt-0 mt-sm-5'>
            <Row className='mt-5'>
              <Col md={6} sm={12} className='order-2 order-md-2'>
                <h3 style={{color: '#A0FEF4'}} className={`${robotoCondensed.className} mb-4`}>
                  JOIN IN THIS INCREDIBLE EVENT
                </h3>
                <h1 className={`${monumentExtendedRegular.className} mb-4 text-white`}>
                  11, 12 & 13 JAN 2025
                </h1>
                <h1
                  className={`${monumentExtendedRegular.className} mb-4 economy-gradient-heading`}
                >
                  TRADE CENTRE, DUBAI
                </h1>
                <div
                  style={{
                    borderLeft: '2px solid',
                    borderColor: '#b1b1b1',
                    color: '#b1b1b1',
                  }}
                  className='ps-4'
                >
                  <h3 className={`${robotoCondensed.className} mb-4 `}>EMIRATES TOWER</h3>
                  <h3 className={`${robotoCondensed.className} mb-4 `}>MUSEUM OF THE FUTURE</h3>
                  <h3 className={`${robotoCondensed.className} mb-4 `}>
                    DUBAI INTERNATIONAL FINANCE CENTRE
                  </h3>
                </div>
              </Col>
              <Col md={6} sm={12} className='order-2 order-md-2'>
                <div className='d-flex h-100 justify-content-center'>
                  <Image
                    style={{
                      width: '100%',
                    }}
                    src={`${PUBLIC_FILE_URL}/cover-big.png`}
                    height={500}
                    width={500}
                    className='img-fluid br-15px'
                    alt={`Dubai`}
                    loading='lazy'
                  />
                </div>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default VenueSection
