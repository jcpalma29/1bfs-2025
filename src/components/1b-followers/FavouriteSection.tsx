import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {useMemo, useRef, useState} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import {PUBLIC_FILE_URL} from '@/config/env'
import dynamic from 'next/dynamic'
import Image from 'next/image'
const ReactPlayer = dynamic(() => import('react-player/lazy'), {ssr: false})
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
  const playerRef = useRef(null)
  const [playing, setPlaying] = useState<boolean>(false)
  const renderStrategicPartners = useMemo(() => {
    return STRATEGIC_PARTNERS.map((data, index) => (
      <Col key={`${data.name}-${index}`} className='px-0'>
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
              <Col sm={3} className='d-flex flex-column pe-0'>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/favo-card-1.png?fit=crop&w=400&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/favo-card-1.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'top center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                ></div>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/favo-card-2.png?fit=crop&crop=faces&w=800&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/favo-card-2.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    minHeight: '300px',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px d-none d-sm-block'
                ></div>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/favo-card-2.png?fit=crop&w=800&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/favo-card-2.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px  d-block d-sm-none'
                ></div>
              </Col>
              <Col sm={3} className='d-flex flex-column pe-0'>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/favo-card-3.png?fit=crop&crop=faces&w=400&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/favo-card-3.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'top center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                ></div>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/favo-card-4.png?fit=crop&w=500&h=300)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                ></div>
              </Col>
              <Col sm={6} className='d-flex flex-column'>
                {/* <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/favo-card-3.png?fit=crop&crop=faces&w=400&h=800)`,
                    // backgroundImage: `url(static/images/1b-followers/favo-card-3.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                ></div> */}
                <ReactPlayer
                  className='react-player-follower mb-3'
                  ref={playerRef}
                  playing={playing}
                  playsinline={true}
                  url={
                    'https://customer-aie0wiu5d9z69zg0.cloudflarestream.com/9625d95baa4e59709bf1bc27e013217d/manifest/video.m3u8'
                  }
                  muted={false}
                  height={'100%'}
                  width={'100%'}
                  controls={true}
                  loop={false}
                  pip={false}
                  light={
                    <Image
                      src='https://cdn-1bfs.imgix.net/energized.png?fit=crop&crop=faces&w=900&h=810'
                      alt='Thumbnail'
                      className='img-fluid br-15px'
                      width={900}
                      height={510}
                      style={{
                        height: '100%',
                      }}
                    />
                  }
                  onClickPreview={() => {
                    setPlaying(true)
                  }}
                  onReady={() => {
                    //   setPlaying(true)
                    //   setFinishedLoading(true)
                  }}
                />
              </Col>
            </Row>
            <Row>
              <Col sm={6} className='d-flex flex-column pe-0'>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/favo-card-5.png?fit=crop&w=800&h=300)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'top center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                ></div>
              </Col>
              <Col sm={6} className='d-flex flex-column '>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/favo-card-6.png?fit=crop&crop=faces&w=650&h=200)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'top center',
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
