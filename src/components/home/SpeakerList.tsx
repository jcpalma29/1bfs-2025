import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {Button, Col, Container, Row} from 'react-bootstrap'
import SpeakerCard from '../cards/SpeakerCard'
import {useCallback, useState} from 'react'
import {Speaker} from '@/data/types/Speaker'
import {SpeakerModal} from '../modals/SpeakerModal'

interface SectionProps {
  speakers?: Speaker[]
  isLoading?: boolean
  hasMore?: boolean
  loadMoreSpeakers?: () => void
}

const SpeakerList = ({speakers, isLoading, hasMore, loadMoreSpeakers}: SectionProps) => {
  const [speaker, setSpeaker] = useState<Speaker>()
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const handleCloseModal = useCallback(() => {
    setIsOpen(false)
  }, [setIsOpen])

  const handleClickCard = useCallback((value: Speaker) => {
    setIsOpen(true)
    setSpeaker(value)
  }, [])

  const desktopCardContent = useCallback(
    (_speakers: any[]) => {
      return _speakers ? (
        <Row style={{cursor: 'pointer'}} className='g-5'>
          {_speakers.map((item: any, i: any) => {
            return (
              <Col
                key={i}
                xs={12}
                md={6}
                sm={6}
                lg={4}
                xl={3}
                className='py-4 justify-content-center d-flex '
                onClick={() => handleClickCard(item)}
              >
                <SpeakerCard speaker={item} />
              </Col>
            )
          })}
        </Row>
      ) : null
    },
    [handleClickCard]
  )

  return (
    <>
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
              {hasMore && !isLoading && (
                <div className='d-flex justify-content-center align-items-center py-3'>
                  <Button
                    onClick={loadMoreSpeakers}
                    className='speaker-button border-0 text-white'
                    size='sm'
                  >
                    VIEW MORE
                  </Button>
                </div>
              )}
              {isLoading && (
                <div className='d-flex justify-content-center align-items-center py-3'>
                  <h1 className='circle-loader text-primary' />
                </div>
              )}
            </Container>
          </Col>
        </Row>
      </Container>
      {speaker && <SpeakerModal speaker={speaker} isOpen={isOpen} onClose={handleCloseModal} />}
    </>
  )
}

export default SpeakerList
