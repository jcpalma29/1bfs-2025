import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'

const ExperienceSection = () => {
  return (
    <Container style={{background: '#F9F8F8'}} fluid className='px-0'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row className='text-center'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} text-black mt-5`}>
                  EXPERIENCE THE THRILL OF
                </h1>
              </Col>
            </Row>
            <Row className='text-center'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} mb-3 exp-gradient-pitches`}>
                  LIVE PITCHES & CELEBRATE EXCELLENCE
                </h1>
              </Col>
            </Row>

            <Row className='text-center'>
              <Col>
                <h4 className={`${robotoCondensed.className} mb-5`}>
                  Book your summit ticket to experience these unforgettable moments and connect with
                  the best in the creator world.
                </h4>
              </Col>
            </Row>
            <Row className=''>
              <Col
                style={{
                  background: '#ffff',
                  borderRadius: '10px',
                  overflow: 'hidden',
                }}
                sm={12}
                className='d-flex flex-column position-relative p-4 pb-md-5 experience-card mb-4'
              >
                <span className={`${robotoCondensedBold.className} exp-gradient-pitches fs-20px`}>
                  1B PITCHES
                </span>
                <span className={`${robotoCondensedBold.className} mb-2 text-black fs-20px`}>
                  WITNESS VISIONARIES IN ACTION
                </span>
                <span className={`${robotoCondensed.className} text-black col-md-6 col-sm-5`}>
                  Watch aspiring creators and entrepreneurs pitch their big ideas to top investors.
                  1B Pitches gives you a front-row seat to inspiring innovations and potential
                  success stories.
                </span>
                <Image
                  src={`${PUBLIC_FILE_URL}/witness-img3.png?fit=crop&w=250&h=250`}
                  // src={'/static/images/1b-followers/witness-img3.png'}
                  height={300}
                  width={250}
                  className=' position-absolute br-15px experience-img-1'
                  alt={`Inspire`}
                  loading='lazy'
                />
                <Image
                  src={`${PUBLIC_FILE_URL}/witness-img2.png?fit=crop&crop=faces&w=300&h=250`}
                  // src={'/static/images/1b-followers/witness-img2.png'}
                  height={250}
                  width={250}
                  className=' position-absolute br-15px experience-img-2'
                  alt={`Inspire`}
                  loading='lazy'
                />
                <Image
                  // src={`${PUBLIC_FILE_URL}/wit-img1.png?fit=crop&w=250&h=250`}
                  src={`${PUBLIC_FILE_URL}/wit-img1.png?fit=crop&crop=faces&w=250&h=250&auto=format`}
                  // src={'/static/images/1b-followers/wit-img1.png'}
                  height={250}
                  width={250}
                  className=' position-absolute br-15px experience-img-3'
                  alt={`Inspire`}
                  loading='lazy'
                />
              </Col>
            </Row>
            <Row>
              <Col
                style={{
                  background: '#ffff',
                  borderRadius: '10px',
                  overflow: 'hidden',
                }}
                sm={12}
                className='d-flex flex-column position-relative p-4 pb-md-5 experience-card'
              >
                <span className={`${robotoCondensedBold.className} exp-gradient-award fs-20px`}>
                  1B AWARDS
                </span>
                <span className={`${robotoCondensedBold.className} mb-2 text-black fs-20px`}>
                  CELEBRATE CONTENT EXCELLENCE
                </span>
                <span className={`${robotoCondensed.className} text-black col-md-6 col-sm-5`}>
                  Join us at the summit’s grand finale to honor the creators redefining digital
                  storytelling. The 1B Awards is a prestigious celebration of creativity, influence,
                  and impact.
                </span>
                <Image
                  src={`${PUBLIC_FILE_URL}/celeb-img3.png?fit=crop&w=250&h=250`}
                  // src={'/static/images/1b-followers/celeb-img3.png'}
                  height={300}
                  width={250}
                  className='position-absolute br-15px experience-img-1'
                  alt={`Inspire`}
                  loading='lazy'
                />
                <Image
                  src={`${PUBLIC_FILE_URL}/celeb-img2.png?fit=crop&w=250&h=250`}
                  // src={'/static/images/1b-followers/celeb-img2.png'}
                  height={250}
                  width={250}
                  className='position-absolute br-15px experience-img-2'
                  alt={`Inspire`}
                  loading='lazy'
                />
                {/* imageUrl: `${PUBLIC_FILE_URL}
                /card-pitches.png?fit=cover&crop=faces&w=400&h=300&auto=format`, */}
                <Image
                  src={`${PUBLIC_FILE_URL}/celeb-img1.png?fit=crop&crop=faces&w=250&h=300&auto=format`}
                  // src={'/static/images/1b-followers/celeb-img1.png'}
                  height={250}
                  width={250}
                  className='position-absolute br-15px experience-img-3'
                  alt={`Inspire`}
                  loading='lazy'
                />
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default ExperienceSection
