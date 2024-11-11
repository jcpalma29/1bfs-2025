import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import Image from 'next/image'
import {useMemo} from 'react'
import {Col, Container, Row} from 'react-bootstrap'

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
        <Col sm={4} md={6} lg={6} xl={4} xs={12} key={`${item.title}-${index}`}>
          <div className={` shadow-sm p-4`} style={{borderRadius: '20px'}}>
            <div className='mb-5'>
              <h4
                className={`${robotoCondensedBold.className} text-center mb-3 ${
                  index === 0 ? 'economy-gradient-head' : 'economy-gradient-txt'
                }`}
              >
                {item.title}
              </h4>
              <h5 style={{color: '#a3a8af'}} className={`${robotoCondensed.className} text-center`}>
                {item.description}
              </h5>
            </div>
            <div className='text-center'>
              <Image
                style={{
                  borderRadius: '15px',
                }}
                // src={`/static/images/1b-awards/${item.image}`}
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
