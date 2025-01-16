import {monumentExtendedRegular, robotoCondensedBold} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'
import {PUBLIC_FILE_URL} from '@/config/env'
// import {useCallback} from 'react'

const TopReasonsSection = () => {
  // const handleGotoTickets = useCallback(() => {
  //   const yOffset = -100
  //   const element = document.getElementById('tickets')
  //   if (element) {
  //     const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
  //     window.scrollTo({top: y, behavior: 'smooth'})
  //   }
  // }, [])

  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row className='text-center'>
              <Col>
                <h1
                  className={`${monumentExtendedRegular.className} mt-5 text-black follower-top-heading`}
                >
                  TOP REASONS
                </h1>
              </Col>
            </Row>
            <Row className='text-center'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} mb-5`}>
                  TO BE AT THE 1B FOLLOWERS SUMMIT
                </h1>
              </Col>
            </Row>
            <Row className='text-center mt-5'>
              {/* COLUMN 1 */}
              <Col sm={3} className='d-flex flex-column pe-0'>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/ex-net.png?fit=crop&w=800&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/ex-net.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                >
                  <div className='h-100 d-flex flex-column text-center'>
                    <h5
                      className={`text-white top-card-label mt-auto ${robotoCondensedBold.className}`}
                    >
                      EXCLUSIVE <br /> NETWORKING
                    </h5>
                  </div>
                </div>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/un-learn.png?fit=crop&crop=faces&w=600&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/un-learn.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                >
                  <div className='h-100 d-flex flex-column  text-center'>
                    <h5
                      className={`text-white top-card-label mt-auto ${robotoCondensedBold.className}`}
                    >
                      UNMATCHED <br /> LEARNING
                    </h5>
                  </div>
                </div>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/real-world.png?fit=crop&crop=faces&w=600&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/real-world.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    minHeight: '300px',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                >
                  <div className='h-100 d-flex flex-column  text-center'>
                    <h5
                      className={`top-card-label text-white mt-auto ${robotoCondensedBold.className}`}
                    >
                      REAL-WORLD <br /> IMPACT
                    </h5>
                  </div>
                </div>
              </Col>
              {/* COLUMN 2 */}
              <Col sm={3} className='d-flex flex-column pe-0'>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/inv-insights.png?fit=crop&w=600&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/inv-insights.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    minHeight: '300px',
                  }}
                  className=' unlock-img unlock-wide mb-3 br-15px'
                >
                  <div className='h-100 d-flex flex-column  text-center'>
                    <h5
                      className={`text-white top-card-label mt-auto ${robotoCondensedBold.className}`}
                    >
                      INVALUABLE <br /> INSIGHTS
                    </h5>
                  </div>
                </div>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/funding-grwth.png?fit=crop&crop=faces&w=600&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/funding-grwth.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='unlock-img unlock-wide mb-3 br-15px'
                >
                  {/* <div className='h-100 jrny-bg-bottom-card br-15px px-4 py-5 p-sm-5'></div> */}
                  <div className='h-100 d-flex flex-column text-center'>
                    <h5
                      className={`text-white top-card-label mt-auto ${robotoCondensedBold.className}`}
                    >
                      FUNDING AND <br /> GROWTH OPPORTUNITIES
                    </h5>
                  </div>
                </div>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/interactive.png?fit=crop&w=600&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/interactive.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='unlock-img unlock-wide mb-3 br-15px'
                >
                  {/* <div className='h-100 jrny-bg-bottom-card br-15px px-4 py-5 p-sm-5'></div> */}
                  <div className='h-100 d-flex flex-column text-center'>
                    <h5
                      className={`text-white top-card-label mt-auto ${robotoCondensedBold.className}`}
                    >
                      INTERACTIVE <br /> WORKSHOPS
                    </h5>
                  </div>
                </div>
              </Col>
              {/* COLUMN 3 */}
              <Col sm={3} className='d-flex flex-column pe-0'>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/hands-on.png?fit=crop&crop=faces&w=800&h=200)`,
                    // src={`${PUBLIC_FILE_URL}/${speaker.photo?.slug}?fit=clamp&crop=faces&w=240&h=260&auto=format`}
                    // backgroundImage: `url(static/images/1b-followers/hands-on.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='unlock-img unlock-wide mb-3 br-15px'
                >
                  {/* <div className='h-100 jrny-bg-bottom-card br-15px px-4 py-5 p-sm-5'></div> */}
                  <div className='h-100 d-flex flex-column text-center'>
                    <h5
                      className={`text-white top-card-label mt-auto ${robotoCondensedBold.className}`}
                    >
                      HANDS-ON
                      <br /> LEARNING
                    </h5>
                  </div>
                </div>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/card-inspire.png?fit=crop&crop=faces&w=500&h=250)`,
                    // backgroundImage: `url(static/images/1b-followers/community-conn.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='h-100 unlock-img unlock-wide mb-3 br-15px'
                >
                  <div className='h-100 d-flex flex-column  text-center'>
                    <h5
                      className={`text-white top-card-label mt-auto ${robotoCondensedBold.className}`}
                    >
                      COMMUNITY <br /> CONNECTIONS
                    </h5>
                  </div>
                </div>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/comm-innovators.png?fit=crop&w=800&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/comm-innovators.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    minHeight: '300px',
                  }}
                  className=' unlock-img unlock-wide mb-3 br-15px'
                >
                  <div className='h-100 d-flex flex-column text-center'>
                    <h5
                      className={`text-white top-card-label mt-auto ${robotoCondensedBold.className}`}
                    >
                      COMMUNITY OF <br /> INNOVATORS
                    </h5>
                  </div>
                </div>
              </Col>
              {/* COLUMN 4 */}
              <Col sm={3} className='d-flex flex-column'>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/pitches-bottom-bg.png?fit=crop&w=600&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/global-recog.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                    minHeight: '300px',
                  }}
                  className=' unlock-img unlock-wide mb-3 br-15px'
                >
                  <div className='h-100 d-flex flex-column  text-center'>
                    <h5
                      className={`text-white top-card-label mt-auto ${robotoCondensedBold.className}`}
                    >
                      GLOBAL <br /> RECOGNIZATION
                    </h5>
                  </div>
                </div>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/energized.png?fit=crop&w=600&h=300)`,
                    // backgroundImage: `url(static/images/1b-followers/energized.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                  className='unlock-img unlock-wide mb-3 br-15px'
                >
                  {/* <div className='h-100 jrny-bg-bottom-card br-15px px-4 py-5 p-sm-5'></div> */}
                  <div className='h-100 d-flex flex-column text-center'>
                    <h5
                      className={`text-white top-card-label mt-auto ${robotoCondensedBold.className}`}
                    >
                      GET
                      <br /> ENERGIZED
                    </h5>
                  </div>
                </div>
                <div
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/unlock-image3.jpg?fit=crop&w=500&h=400)`,
                    // backgroundImage: `url(static/images/1b-pitches/prevent-card.png)`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'left bottom',
                  }}
                  className='unlock-img unlock-wide mb-3 br-15px'
                >
                  {/* <div className='h-100 jrny-bg-bottom-card br-15px px-4 py-5 p-sm-5'></div> */}
                  <div className='h-100 d-flex flex-column text-center'>
                    <h5
                      className={`text-white top-card-label mt-auto ${robotoCondensedBold.className}`}
                    >
                      EXCLUSIVE SUMMIT <br />
                      EXPERIENCE
                    </h5>
                  </div>
                </div>
              </Col>
            </Row>
            {/* <Row style={{marginBottom: '-150px'}} className='position-relative mt-5 z-1'>
              <Col>
                <div
                  className='h-100 mh-250px br-15px'
                  style={{
                    backgroundImage: `url(${PUBLIC_FILE_URL}/nominate-bottom-bg.jpg?fit=crop&w=600&h=350)`,
                    backgroundPosition: 'right bottom',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  <div className='h-100 bg-bottom-card-follower br-15px px-4 py-5 p-sm-5'>
                    <h3 className={`${monumentExtendedRegular.className} text-white mb-4`}>
                      BOOK YOUR TICKET NOW!
                    </h3>
                    <h3 className={`${robotoCondensed.className} text-white mb-4`}>
                      TO UNCLOCK A WORLD OF ENDLESS POTENTIAL!
                    </h3>

                    <Button
                      type='button'
                      onClick={handleGotoTickets}
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(18, 175, 170, 0.7) 0%, rgba(102, 70, 190, 0.7) 100%)',
                        borderRadius: '25px',
                        borderColor: 'rgba(18, 175, 170, 0.7) ',
                      }}
                      className={`text-white px-4 my-auto h-50px`}
                    >
                      BOOK YOUR TICKET NOW
                    </Button>
                  </div>
                </div>
              </Col>
            </Row> */}
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default TopReasonsSection
