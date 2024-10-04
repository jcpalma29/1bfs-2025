import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'
import SpeakerCard from '../cards/SpeakerCard'
import {useCallback} from 'react'
import {Speaker} from '@/data/types/Speaker'

interface SectionProps {
  speakers?: Speaker[]
}

const SpeakerList = ({speakers}: SectionProps) => {
  const desktopCardContent = useCallback((_speakers: any[]) => {
    return _speakers ? (
      <Container fluid className='px-0'>
        <Row className='gx-0'>
          <Col sm={12} className='px-0 justify-content-center align-items-center'>
            <div className='d-flex justify-content-center align-items-center stack-container'>
              <div className='d-flex flex-grow-1 stack-row align-items-center justify-content-center flex-row'>
                <Container
                  fluid
                  className='mt-5 mb-4 row-container align-items-center justify-content-center'
                >
                  <Row className='g-3 justify-content-center'>
                    {_speakers.map((item: any, i: any) => {
                      return (
                        <Col
                          key={i}
                          xs={12}
                          md={6}   
                          lg={3}
                          className='py-4 d-flex justify-content-center'
                        >
                          <SpeakerCard speaker={item} />
                        </Col>
                      )
                    })}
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
    <Container fluid className='px-0 bg-white h-50'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid={'xl'}>
            <Row>
              <Col>
                <h1 className={` ${monumentExtendedRegular.className} mb-4`}>2025 SPEAKERS</h1>
              </Col>
            </Row>
            <Row className='mb-5'>
              <Col>
                <h3 className={` ${robotoCondensed.className}`}>
                  {`Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more.`}
                </h3>
              </Col>
            </Row>
            <Row className='d-block px-0 gx-0 g-0 mx-0'>
              <Col className='speaker-container'>{speakers && desktopCardContent(speakers)}</Col>
            </Row>
  
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default SpeakerList
