import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'
import Marquee from 'react-fast-marquee'
import dynamic from 'next/dynamic'
const ReactPlayer = dynamic(() => import('react-player/lazy'), {ssr: false})
import {useRef, useState} from 'react'

const AboutSection = () => {
  const playerRef = useRef(null)
  const [isPlaying, setPlaying] = useState<boolean>(false)
  const [isFinishedLoading, setFinishedLoading] = useState(false)
  return (
    <Container
      fluid
      className='px-0 bg-awards-color bg-white mb-5'
      //   style={{
      //     backgroundImage: `url(${PUBLIC_FILE_URL}/prestigious-bg.png)`,
      //     backgroundRepeat: 'repeat',
      //   }}
    >
      <Row>
        <Col style={{zIndex: '9', marginTop: '-20px'}}>
          <div className='bg-slider-follower text-black'>
            <Marquee autoFill={true} speed={70}>
              <h6 className='py-3 m-0'>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>1B AWARDS</span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>ENTERTAINMENT</span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>1B PITCHES</span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>WORKSHOP</span>
              </h6>
            </Marquee>
          </div>

          <Container fluid='xl' className='px-4 py-5 mt-0 mt-sm-5'>
            <Row>
              <Col md={6} sm={12} className='order-2 order-md-2'>
                <h1 className={`${monumentExtendedRegular.className} mb-4 text-black`}>WHAT IS</h1>
                <h1
                  className={`${monumentExtendedRegular.className} mb-4 economy-gradient-heading`}
                >
                  1 BILLION FOLLOWERS <br /> SUMMIT?
                </h1>

                <h4 style={{color: '#525866'}} className={`${robotoCondensed.className} mb-5`}>
                  The 1 Billion Followers Summit is an unparalleled three-day experience, converging
                  the world's top creators and industry experts for entertainment and professional
                  growth.
                </h4>
                <div className={`d-flex text-center gap-5`}>
                  <div className='d-flex flex-column '>
                    <span className={`${robotoCondensed.className} fs-40px`}>1500+</span>
                    <span className={`fs-20px ${robotoCondensed.className}`}>ATTENDEES</span>
                  </div>
                  <div className='d-flex flex-column'>
                    <span className={`${robotoCondensed.className} fs-40px`}>5000+</span>
                    <span className={`fs-20px ${robotoCondensed.className}`}>CONTENT CREATORS</span>
                  </div>
                  <div className='d-flex flex-column'>
                    <span className={`${robotoCondensed.className} fs-40px`}>195</span>
                    <span className={`fs-20px ${robotoCondensed.className}`}>SPEAKERS</span>
                  </div>
                </div>
              </Col>
              <Col md={6} sm={12} className='cs-pad-60 px-0 order-1 order-md-2 mb-5'>
                <div className='d-flex h-100 justify-content-center'>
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

export default AboutSection
