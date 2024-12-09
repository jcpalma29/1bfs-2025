import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import Image from 'next/image'
import {useMemo, useRef, useState} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import {PUBLIC_FILE_URL} from '@/config/env'
import dynamic from 'next/dynamic'
const ReactPlayer = dynamic(() => import('react-player/lazy'), {ssr: false})

export const CARDS_DATA: any[] = [
  {
    title: 'INSPIRE POSITIVE CHANGE',
    description: `'Content for Good' that uplifts and brings meaningful improvement to communities.`,
    image: 'card-inspire.png',
  },
  {
    title: 'TELL STORIES THAT MATTER',
    description: `Projects with a vision for sustainable and long-term benefits are key`,
    image: 'card-stories.png',
  },
  {
    title: 'DRIVE LASTING IMPACT',
    description: `Projects with a vision for sustainable and long-term benefits are key`,
    image: 'card-drive.png',
  },
]
const ExploreSection = () => {
  const playerRef = useRef(null)
  const [isPlaying, setPlaying] = useState<boolean>(false)
  const [isFinishedLoading, setFinishedLoading] = useState(false)
  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row className='text-center'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} text-black`}>
                  EXPLORE YOUR PATH TO SUCCESS
                </h1>
              </Col>
            </Row>
            <Row className='text-center'>
              <Col>
                <h1
                  className={`${monumentExtendedRegular.className} mb-3 economy-gradient-heading`}
                >
                  TAILORED TRACKS FOR EVERY CREATOR
                </h1>
              </Col>
            </Row>

            <Row className='text-center'>
              <Col>
                <h5 className={`${robotoCondensed.className} mb-5`}>
                  Delve into specialized tracks designed to fuel your journey in <br />
                  technology, content creation and the digital economy.
                </h5>
              </Col>
            </Row>
            <Row>
              <Col sm={4} className='order-2 order-sm-1'>
                <div
                  className={`text-center text-white ${robotoCondensed.className} d-flex flex-column p-3 mb-3`}
                  style={{
                    background: 'linear-gradient(257.35deg, #70267E 12.9%, #0C9DC8 97.13%)',
                    borderRadius: '15px',
                  }}
                >
                  <span className={`fs-20px mb-2 ${robotoCondensedBold.className}`}>
                    TECHNOLOGY
                  </span>
                  <span className='mb-2'>
                    Explore the latest in AI, media tools, and tech innovations shaping the future
                    of content.
                  </span>
                  <div>
                    <span className='me-3'>{`#AI`}</span>
                    <span>#NewMediaTools</span>
                  </div>
                </div>
                <div
                  className={`text-center text-white ${robotoCondensed.className} d-flex flex-column p-3 mb-3`}
                  style={{
                    background: 'linear-gradient(257.35deg, #ED1D67 2.81%, #F69727 97.13%)',

                    borderRadius: '15px',
                  }}
                >
                  <span className={`fs-20px mb-2 ${robotoCondensedBold.className}`}>CONTENT</span>
                  <span className='mb-2'>
                    Dive into strategies for storytelling, audience growth & brand-building to
                    amplify your reach.
                  </span>
                  <div>
                    <span className='me-3'>{`#ContentStrategy`}</span>
                    <span>#BuildingAudience</span>
                  </div>
                </div>
                <div
                  className={`text-center text-white ${robotoCondensed.className} d-flex flex-column p-3`}
                  style={{
                    background: 'linear-gradient(257.35deg, #6BC512 2.81%, #D7A027 97.13%)',
                    borderRadius: '15px',
                  }}
                >
                  <span className={`fs-20px mb-2 ${robotoCondensedBold.className}`}>ECONOMY</span>
                  <span className='mb-2'>
                    Learn how to monetize your creativity and build sustainable revenue streams.
                  </span>
                  <div>
                    <span className='me-3'>{`#RevenueModels`}</span>
                    <span>#Monetization</span>
                  </div>
                </div>
              </Col>
              <Col sm={8} className='order-1 order-sm-2 mb-3'>
                <div className='d-flex h-100 justify-content-center '>
                  {/* <Image
                    style={{
                      borderRadius: '15px',
                    }}
                    src={`${PUBLIC_FILE_URL}/capsule-img2.png?fit=crop&w=300&h=300&auto=format`}
                    height={300}
                    width={400}
                    className='img-fluid'
                    alt={`Inspire`}
                    loading='lazy'
                  /> */}
                  {/* <VideoPlayer
                    src={
                      'https://customer-aie0wiu5d9z69zg0.cloudflarestream.com/9625d95baa4e59709bf1bc27e013217d/manifest/video.m3u8'
                    }
                    thumbnail={`${PUBLIC_FILE_URL}/capsule-img2.png?fit=crop&w=300&h=300&auto=format`}
                  /> */}
                  <ReactPlayer
                    className='react-player-follower'
                    ref={playerRef}
                    playing={isPlaying}
                    playsinline={true}
                    url={
                      'https://customer-aie0wiu5d9z69zg0.cloudflarestream.com/9625d95baa4e59709bf1bc27e013217d/manifest/video.m3u8'
                    }
                    muted={true}
                    height={'100%'}
                    width={'100%'}
                    controls={true}
                    loop={true}
                    pip={false}
                    onReady={() => {
                      //   setPlaying(true)
                      //   setFinishedLoading(true)
                    }}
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

export default ExploreSection
