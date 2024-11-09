import { useMemo } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import Image from 'next/image'
import { robotoCondensed } from '@/utils/Fonts'
import { PUBLIC_FILE_URL } from '@/config/env'

const ClosingCardsSection = () => {
  const cardsData = useMemo(
    () => [
      {
        imageUrl: `${PUBLIC_FILE_URL}/card-cairokee.png?fit=clamp&crop=faces&w=390&h=260&auto=format`,
        title: 'CAIROKEE',
        description:
          "Don't miss Cairokee live at the Closing Ceremony! End the summit on a high note with this legendary band's electrifying performance.",
      },
      {
        imageUrl: `${PUBLIC_FILE_URL}/card-awards.png?fit=clamp&crop=faces&w=390&h=260&auto=format`,
        title: 'AWARDS 2025',
        description:
          'Join us at the Closing Ceremony to celebrate excellence as the world’s largest content creator award honors top creators, innovators, and changemakers.',
      },
      {
        imageUrl: `${PUBLIC_FILE_URL}/card-pitches.png?fit=clamp&crop=faces&w=390&h=260&auto=format`,
        title: 'PITCHES',
        description:
          'Discover which groundbreaking projects secured investment in the 1B Pitches! Join us as we reveal the winning ideas shaping the future of the creator economy.',
      },
    ],
    []
  )

  return (
    <Container className="my-5">
      <Row className="justify-content-center"> 
        {cardsData.map((card, index) => (
          <Col key={index}  md={4} xs={12} className="mb-2 d-flex justify-content-center"> 
            <div className="closing-card pt-3">
              <Image
                alt={card.title}
                src={card.imageUrl}
                width={400}
                height={300}
                className="img-fluid rounded"
              />
              <div className={`closing-card-description ${robotoCondensed.className}`}>
                <h5>{card.description}</h5>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default ClosingCardsSection
