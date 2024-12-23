import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {Accordion, Button, Col, Container, Row} from 'react-bootstrap'
import SpeakerCard from '../cards/SpeakerCard'
import {useCallback, useRef, useState} from 'react'
import {Speaker} from '@/data/types/Speaker'
import Link from 'next/link'
import {KTSVG} from '../icon/KSTVG'

interface SectionProps {
  speakers?: Speaker[]
}

const FeaturedSpeaker = ({speakers}: SectionProps) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isAtStart, setIsAtStart] = useState(true)
  const [isAtEnd, setIsAtEnd] = useState(false)

  const handleScroll = () => {
    if (scrollRef.current) {
      const {scrollLeft, scrollWidth, clientWidth} = scrollRef.current
      setIsAtStart(scrollLeft === 0)
      setIsAtEnd(scrollLeft + clientWidth >= scrollWidth)
    }
  }

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({left: -300, behavior: 'smooth'})
    }
  }

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({left: 300, behavior: 'smooth'})
    }
  }

  const desktopCardContent = useCallback(
    (_speakers: any[]) => {
      return _speakers ? (
        <Container fluid className='px-0 '>
          <Row className='gx-0'>
            <Col
              sm={12}
              className='px-0 justify-content-center align-items-center position-relative '
            >
              <div className='position-relative d-flex align-items-center'>
                {!isAtStart && (
                  <Button
                    className='left-arrow'
                    onClick={scrollLeft}
                    style={{
                      position: 'absolute',
                      left: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      backgroundColor: 'transparent',
                      border: 'none',
                      padding: 0,
                      zIndex: 3,
                    }}
                    aria-label='Navigate Previous'
                  >
                    <KTSVG path='/static/images/icons/circle-previous.svg' />
                  </Button>
                )}

                <div
                  className='overflow-scroll scroll-container d-flex align-items-center'
                  ref={scrollRef}
                  onScroll={handleScroll}
                  style={{
                    scrollBehavior: 'smooth',
                    maxWidth: '100%',
                    flexGrow: 1,
                    gap: '10px',
                    height: '385px',
                  }}
                >
                  <div className='d-flex stack-row align-items-center justify-content-start flex-row'>
                    <Container
                      fluid
                      className='row-container align-items-center justify-content-start'
                      style={{paddingRight: 0}}
                    >
                      <Row className='gx-0'>
                        <Col className='py-4 flex-row d-flex gap-4'>
                          {_speakers.map((item: any, i: any) => {
                            return <SpeakerCard key={i} speaker={item} />
                          })}
                        </Col>
                      </Row>
                    </Container>
                  </div>
                </div>

                {!isAtEnd && (
                  <Button
                    className='right-arrow'
                    onClick={scrollRight}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      backgroundColor: 'transparent',
                      border: 'none',
                      padding: 0,
                      zIndex: 2,
                    }}
                    aria-label='Navigate Next'
                  >
                    <KTSVG path='/static/images/icons/circle-next.svg' />
                  </Button>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      ) : null
    },
    [isAtStart, isAtEnd]
  )

  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} mb-4`}>2025 SPEAKERS</h1>
              </Col>
            </Row>
            <Row className='mb-5'>
              <Col>
                <h3 className={`${robotoCondensed.className}`}>
                  Our 1 Billion Summit 2025 lineup welcomes a diverse range of speakers including
                  brand executives, agency leaders and creators to discuss trends, creator
                  partnerships, engagement opportunities and more.
                </h3>
              </Col>
            </Row>
            <Row className='d-block px-0 gx-0 g-0 mx-0'>
              <Col>
                <Accordion className='speaker-accordion px-0' defaultActiveKey='0'>
                  {speakers && desktopCardContent(speakers)}
                </Accordion>
              </Col>
            </Row>
            <Container className='px-0 d-flex justify-content-center'>
              <Row>
                <Col className='mb-4 align-items-center'>
                  <Link href={'/speakers'} className={monumentExtendedRegular.className}>
                    <Button className='speaker-button border-0 text-white' size='sm'>
                      SHOW ALL SPEAKERS
                    </Button>
                  </Link>
                </Col>
              </Row>
            </Container>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default FeaturedSpeaker
