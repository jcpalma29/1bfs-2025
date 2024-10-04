import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {Accordion, Button, Col, Container, Row} from 'react-bootstrap'
import SpeakerCard from '../cards/SpeakerCard'
import {useCallback} from 'react'
import {Speaker} from '@/data/types/Speaker'
import Link from 'next/link'

interface SectionProps {
  speakers?: Speaker[]
}

const FeaturedSpeaker = ({speakers}: SectionProps) => {
  const desktopCardContent = useCallback((_speakers: any[]) => {
    return _speakers ? (
      <Container fluid className='px-0 '>
        <Row className='gx-0'>
          <Col sm={12} className='px-0  justify-content-center align-items-center  '>
            <div className='overflow-scroll d-flex justify-content-center align-items-center stack-container'>
              <div className='d-flex flex-grow-1 stack-row align-items-center justify-content-center flex-row'>
                <Container
                  fluid
                  className='mt-5 mb-4 row-container align-items-center justify-content-center'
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
          </Col>
        </Row>
      </Container>
    ) : null
  }, [])

  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid={'xl'}>
            <Row>
              <Col>
                <h1 className={ `${monumentExtendedRegular.className} mb-4`}>2025 SPEAKERS</h1>
              </Col>
            </Row>
            <Row className='mb-5'>
              <Col>
                <h3 className={ `${robotoCondensed.className}`}>
                  Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more.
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

