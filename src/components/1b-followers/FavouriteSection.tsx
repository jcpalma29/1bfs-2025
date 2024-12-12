import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {useMemo} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import {PUBLIC_FILE_URL} from '@/config/env'

import {PartnerStatic} from '@/data/types/Partner'

export const STRATEGIC_PARTNERS: PartnerStatic[] = [
  {
    name: 'META',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/meta.png',
    },
    link: 'https://about.meta.com/',
  },
  {
    name: 'IG',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/ig.png',
    },
    link: 'https://www.instagram.com/',
  },

  {
    name: 'X',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/x.png',
    },
    link: 'https://x.com/?lang=en',
  },
  {
    name: 'Tiktok',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/tiktok.png',
    },
    link: 'https://www.tiktok.com/en/',
  },
  {
    name: 'Snapchat',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/snap.png',
    },
    link: 'https://www.snapchat.com/',
  },
  {
    name: 'Youtube',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/youtube.png',
    },
    link: 'https://www.youtube.com/',
  },
  {
    name: 'LinkedIn',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/linkedin.png',
    },
    link: 'https://www.youtube.com/',
  },
]

const FavouriteSection = () => {
  const renderStrategicPartners = useMemo(() => {
    return STRATEGIC_PARTNERS.map((data, index) => (
      <Col key={`${data.name}-${index}`} className='px-3'>
        <div
          style={{
            backgroundImage: `url(${data?.photo?.slug}?w=150&h=150&auto=format)`,
            // backgroundImage: `url(static/images/1b-followers/inv-insights.png)`,
            // src={`${data?.photo?.slug}?w=150&h=150&auto=format`}
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            minHeight: '100px',
            minWidth: '100px',
            // backgroundColor: 'white',
          }}
          className=' unlock-img unlock-wide mb-3 br-15px'
        ></div>
      </Col>
    ))
  }, [])

  return (
    <Container fluid style={{background: '#F9F8F8'}} className='px-0'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row className='text-center'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} text-black mt-5`}>
                  YOUR<span className='ms-3 follower-top-heading'>FAVOURITE PLATFORMS,</span>
                </h1>
                <h1 className={`${monumentExtendedRegular.className} text-black mb-5`}>
                  LIVE AT THE SUMMIT
                </h1>
              </Col>
            </Row>

            <Row className='text-center'>
              <Col>
                <h4 className={`${robotoCondensed.className} mb-5`}>
                  Join conversations and collaborations on the biggest social platforms, all in one
                  place.
                </h4>
              </Col>
            </Row>
            <Row>
              {/* <Col className='d-flex'>{renderStrategicPartners}</Col> */}
              {renderStrategicPartners}
            </Row>
            <Row>
              <Col sm={5} className='d-flex flex-column pe-0'>
                <div
                  style={{
                    // backgroundImage: `url(${PUBLIC_FILE_URL}/ex-net.png?fit=crop&w=800&h=300)`,
                    backgroundImage: `url(static/images/1b-followers/favo-card-1.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                ></div>
                <div
                  style={{
                    // backgroundImage: `url(${PUBLIC_FILE_URL}/ex-net.png?fit=crop&w=800&h=300)`,
                    backgroundImage: `url(static/images/1b-followers/favo-card-2.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    minHeight: '300px',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px d-none d-sm-block'
                ></div>
                <div
                  style={{
                    // backgroundImage: `url(${PUBLIC_FILE_URL}/ex-net.png?fit=crop&w=800&h=300)`,
                    backgroundImage: `url(static/images/1b-followers/favo-card-2.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px  d-block d-sm-none'
                ></div>
              </Col>
              <Col sm={7} className='d-flex flex-column'>
                <div
                  style={{
                    // backgroundImage: `url(${PUBLIC_FILE_URL}/ex-net.png?fit=crop&w=800&h=300)`,
                    backgroundImage: `url(static/images/1b-followers/favo-card-3.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                ></div>
                <div
                  style={{
                    // backgroundImage: `url(${PUBLIC_FILE_URL}/ex-net.png?fit=crop&w=800&h=300)`,
                    backgroundImage: `url(static/images/1b-followers/favo-card-4.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                ></div>
              </Col>
            </Row>
            <Row>
              <Col sm={6} className='d-flex flex-column pe-0'>
                <div
                  style={{
                    // backgroundImage: `url(${PUBLIC_FILE_URL}/ex-net.png?fit=crop&w=800&h=300)`,
                    backgroundImage: `url(static/images/1b-followers/favo-card-5.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                ></div>
              </Col>
              <Col sm={6} className='d-flex flex-column '>
                <div
                  style={{
                    // backgroundImage: `url(${PUBLIC_FILE_URL}/ex-net.png?fit=crop&w=800&h=300)`,
                    backgroundImage: `url(static/images/1b-followers/favo-card-6.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                ></div>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default FavouriteSection
