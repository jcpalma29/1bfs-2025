import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {Col, Container, Row, Spinner} from 'react-bootstrap'
import SpeakerCard from '../cards/SpeakerCard'
import {useCallback} from 'react'
import {Speaker} from '@/data/types/Speaker'

interface SectionProps {
  speakers?: Speaker[]
  isLoading?: boolean
}

const SpeakerList = ({speakers, isLoading}: SectionProps) => {
  const desktopCardContent = useCallback((_speakers: any[]) => {
    return _speakers ? (
      <Row className='g-5'>
        {_speakers.map((item: any, i: any) => {
          return (
            <Col
              key={i}
              xs={12}
              md={6}
              sm={6}
              lg={4}
              xl={3}
              className='py-4 justify-content-center d-flex  '
            >
              <SpeakerCard speaker={item} />
            </Col>
          )
        })}
      </Row>
    ) : null
  }, [])

  return (
    <Container fluid className='px-0 bg-white'>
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
            {speakers && desktopCardContent(speakers)}
            {isLoading && (
              <div className='d-flex justify-content-center align-items-center py-3'>
                <Spinner className='me-2' animation='grow' size='sm' variant='primary' />
              </div>
            )}
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default SpeakerList
