import {PUBLIC_FILE_URL} from '@/config/env'
import {Speaker} from '@/data/types/Speaker'
import {monumentExtendedBold, robotoCondensed} from '@/utils/Fonts'
import React, {useMemo} from 'react'
import {Card, Col, Container, Row} from 'react-bootstrap'

interface SpeakerProps {
  speaker?: Speaker
  idx?: number
}
const SpeakerCard = ({speaker}: SpeakerProps) => {
  const imageUrl = useMemo(() => {
    if (speaker?.photo) {
      return `${PUBLIC_FILE_URL}/${speaker?.photo.slug}`
    }
  }, [speaker?.photo])

  const followersTag = useMemo(() => {
    if (speaker?.tags) {
      const followers = speaker?.tags
        .split(',')
        .find((_item) => _item.startsWith('FOLLOWERS'))
        ?.split(':')[1]
      return followers
    }
  }, [speaker?.tags])

  return (
    <Card
      style={{
        minWidth: '280px',
        minHeight: '250px',
        position: 'relative',
        display: 'inline-table',
        backgroundColor: '#bcbbc0',
        borderColor: 'transparent',
        overflow: 'visible',
      }}
    >
      <Container className='mb-0 px-0'>
        <Row>
          <Col>
            <Container className='px-0 p-0 d-flex speaker-img-container'>
              <Row className='px-0 d-flex flex-grow-1'>
                <Col className='d-flex flex-1 justify-content-end align-items-end'>
                  <Card.Img
                    className='on-hover-bounce'
                    variant='top'
                    src={imageUrl}
                    height={280}
                    alt={`${speaker?.firstName} ${speaker?.lastName}`}
                  />
                  {followersTag ? (
                    <div className='z-2 px-4 py-0 follower-text justify-content-end flex-grow-1'>
                      <h4
                        className={`py-0 mt-3 mb-0 text-white follower-title ${monumentExtendedBold.className}`}
                      >
                        {followersTag}
                      </h4>
                      <p
                        className={`py-0 pt-0 mt-1 text-white follower-p ${robotoCondensed.className}`}
                      >
                        Followers
                      </p>
                    </div>
                  ) : null}
                </Col>
              </Row>
            </Container>
            <Card.Body className=' p-3 speaker-txt-container'>
              <Card.Title className={`${robotoCondensed.className} mb-0 fs-4 `}>
                {`${speaker?.firstName} ${speaker?.lastName}`}
              </Card.Title>
              <Card.Text className={`${robotoCondensed.className} fs-15px`}>
                {speaker?.designation}
              </Card.Text>
            </Card.Body>
          </Col>
        </Row>
      </Container>
    </Card>
  )
}

export default SpeakerCard
