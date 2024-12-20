/* eslint-disable react-hooks/rules-of-hooks */
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'
import Marquee from 'react-fast-marquee'
import dynamic from 'next/dynamic'
const ReactPlayer = dynamic(() => import('react-player/lazy'), {ssr: false})
import {useRef, useState} from 'react'
import Image from 'next/image'
import {usePriceFormatter} from '@/hooks/usePriceFormatter'

const AboutSection = () => {
  const playerRef = useRef(null)
  const [playing, setPlaying] = useState<boolean>(false)

  const renderNumbers = (price: number | null | undefined) => {
    return price ? usePriceFormatter(price?.toString()) : null
  }
  return (
    <Container
      fluid
      className='px-0 bg-awards-color mb-5'
      style={{
        background: '#F9F8F8',
        // clipPath:
        //   // 'polygon(50% 0%, 100% 0, 100% 91%, 86% 96%, 70% 98%, 47% 100%, 26% 98%, 13% 95%, 0 90%, 0 0)',
        //   'polygon(50% 0%, 100% 0, 100% 91%, 94% 95%, 80% 100%, 50% 100%, 18% 100%, 4% 98%, 0 93%, 0 0)',
      }}
    >
      <Row>
        <Col style={{zIndex: '2', marginTop: '-13px'}}>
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
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>COLLABORATION</span>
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
                  {`The 1 Billion Followers Summit is an unparalleled three-day experience, converging
                  the world's top creators and industry experts for entertainment and professional
                  growth.`}
                </h4>
                <div className={`d-flex text-center gap-4`}>
                  <div className='d-flex flex-column '>
                    <span className={`${robotoCondensedBold.className} fs-40px`}>
                      {renderNumbers(15000)}+
                    </span>
                    <span className={`fs-20px ${robotoCondensed.className}`}>ATTENDEES</span>
                  </div>
                  <div className='d-flex flex-column'>
                    <span className={`${robotoCondensedBold.className} fs-40px`}>
                      {renderNumbers(5000)}+
                    </span>
                    <span className={`fs-20px ${robotoCondensed.className}`}>CONTENT CREATORS</span>
                  </div>
                  <div className='d-none d-sm-flex flex-column'>
                    <span className={`${robotoCondensedBold.className} fs-40px`}>
                      {renderNumbers(350)}+
                    </span>
                    <span className={`fs-20px ${robotoCondensed.className}`}>SPEAKERS</span>
                  </div>
                </div>
                <div className='d-flex d-sm-none flex-column mt-4'>
                  <span className={`${robotoCondensedBold.className} fs-40px`}>
                    {renderNumbers(350)}+
                  </span>
                  <span className={`fs-20px ${robotoCondensed.className}`}>SPEAKERS</span>
                </div>
              </Col>
              <Col md={6} sm={12} className='cs-pad-60 px-0 order-1 order-md-2 mb-5'>
                <div
                  style={{
                    maxHeight: '450px',
                  }}
                  className='d-flex h-100 justify-content-center'
                >
                  <ReactPlayer
                    className='react-player-follower'
                    ref={playerRef}
                    playing={playing}
                    playsinline={true}
                    url={`https://customer-3pcvup48na087mhu.cloudflarestream.com/417f101c473245ffdb1873712424fb1e/manifest/video.m3u8`}
                    muted={false}
                    width={''}
                    height={'100%'}
                    controls={true}
                    loop={false}
                    pip={false}
                    light={
                      <Image
                        src='https://cdn-1bfs.imgix.net/memo-card-1.png?fit=crop&crop=faces&w=900&h=510'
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
