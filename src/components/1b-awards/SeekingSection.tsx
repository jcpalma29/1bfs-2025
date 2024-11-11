import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import Image from 'next/image'
import {useMemo} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import {PUBLIC_FILE_URL} from '@/config/env'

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
const SeekingSection = () => {
  const renderCards = useMemo(() => {
    return CARDS_DATA.map((item, index) => {
      return (
        <Col sm={6} md={4} xs={12} className='mb-3' key={`${item.title}-${index}`}>
          <div className='seeking-cards border p-4' style={{borderRadius: '20px'}}>
            <div>
              <h4
                className={`${robotoCondensedBold.className} text-center mb-0 mh-60px ${
                  index === 0 ? 'economy-gradient-head' : 'economy-gradient-txt'
                }`}
              >
                {item.title}
              </h4>
              <h5
                style={{color: '#a3a8af'}}
                className={`${robotoCondensed.className} text-center mh-150px`}
              >
                {item.description}
              </h5>
            </div>
            <div className='flex-end'>
              <Image
                style={{
                  borderRadius: '15px',
                }}
                src={`${PUBLIC_FILE_URL}/${item.image}`}
                height={250}
                width={200}
                className='img-fluid card-img-top'
                alt={`Inspire`}
                loading='lazy'
              />
            </div>
          </div>
        </Col>
      )
    })
  }, [])

  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row className='text-center'>
              <Col>
                <h1
                  className={`${monumentExtendedRegular.className} mb-2 economy-gradient-heading`}
                >
                  HAVE CONTENT THAT MAKES A DIFFERENCE?
                </h1>
              </Col>
            </Row>
            <Row className='text-center mb-xl-5 mb-3'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} text-black mb-4`}>
                  WE WANT TO SEE IT!
                </h1>
              </Col>
            </Row>
            <Row className='text-center'>
              <Col>
                <h3
                  style={{color: '#a3a8af'}}
                  className={`${monumentExtendedRegular.className} mb-5`}
                >
                  {`WE'RE SEEKING CONTENT CREATORS WHO:`}
                </h3>
              </Col>
            </Row>
            <Row>{renderCards}</Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default SeekingSection
