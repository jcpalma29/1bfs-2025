import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import Image from 'next/image'
import {useMemo} from 'react'
import {Col, Container, Row} from 'react-bootstrap'

export const CARDS_DATA: any[] = [
  {
    title: ' 1. Submit your Nomination',
    sub: 'Last date for submissions 30 Nov 2024',
    body: `Submit your content, sharing a detailed description
     and supporting materials.`,
    hashTag: '#Share your project and its impact with us',
    bgColor: 'step-card-bg1.png',
    labelColor: '#4fbe8d',
    image: 'journey-step1-card-img.png',
  },
  {
    title: '2. Shortlisting by Committee',
    sub: 'Between 1 Dec - 15 Dec 2024',
    body: `Our team will select the top 10 projects that stand out For their Vision and
                    positive impact`,
    hashTag: '#Be Recognize by Experts',
    bgColor: 'step-card-bg2.png',
    labelColor: '#51ceb2',
    image: 'journey-step2-card-img.png',
  },
  {
    title: '3. Public Voting for Finalist',
    sub: 'Between 16 Dec - 31 Dec 2024',
    body: ` Finalist stories will be showcased for public voting
                    helping to bring your project into the spotlight.`,
    hashTag: '#Engage & Build Your Audience',
    bgColor: 'step-card-bg3.png',
    labelColor: '#6f4dc7',
    image: 'journey-step3-card-img.png',
  },
  {
    title: '4. Top 5 Projects Announcement',
    sub: 'Announce on 1st Jan 2025',
    body: `The five highest-voted projects will be announced
                    online, gaining recognition on a global scale.`,
    hashTag: '#Global Recognization',
    bgColor: 'step-card-bg4.png',
    labelColor: '#6f4dc7',
    image: 'journey-step4-card-img.png',
  },
  {
    title: '5. Final Deliberation: 1B Award Winner',
    sub: 'Announce on 13 Jan 2025',
    body: `The judges will select the ultimate winner in a closed
                    session, to be celebrated at the summit.`,
    hashTag: '#1B Award Winner',
    bgColor: 'step-card-bg5.png',
    labelColor: '#6f4dc7',
    image: 'journey-step5-card-img.png',
  },
]

const JorneyScrollingSection = () => {
  const renderCards = useMemo(() => {
    return CARDS_DATA.map((item, index) => {
      return (
        <Row
          style={{
            borderRadius: '15px',
            position: 'relative',
            overflow: 'hidden',
            backgroundRepeat: 'round',
            backgroundImage: `url(${PUBLIC_FILE_URL}/${item.bgColor})`,
            // backgroundImage: `url(/static/images/1b-awards/${item.bgColor})`,
            minHeight: '270px',
          }}
          key={`card-step-${index}`}
          className='py-4 ps-3 pe-0 mb-3 '
        >
          <Col sm={8} md={8} lg={8} xl={8} xs={6} className=''>
            <div style={{zIndex: 1}} className='mt-3 position-absolute'>
              <h4
                style={{marginLeft: '11px'}}
                className={`${monumentExtendedRegular.className} text-white mb-2`}
              >
                {item.title}
              </h4>
              <div className='d-flex flex-column px-5'>
                <span
                  style={{color: `${item.labelColor}`}}
                  className={`${robotoCondensed.className} fs-20px  mb-4`}
                >
                  {item.sub}
                </span>
                <span
                  style={{color: '#a3a8af'}}
                  className={`${robotoCondensed.className} fs-20px mb-4`}
                >
                  {item.body}
                </span>
                <span
                  style={{color: `${item.labelColor}`}}
                  className={`${robotoCondensed.className} fs-20px mb-4`}
                >
                  <i> {item.hashTag}</i>
                </span>
              </div>
            </div>
          </Col>
          <Col className='px-0 position-relative ' sm={4} md={4} lg={4} xl={4} xs={6}>
            <div style={{float: 'right'}} className=''>
              <Image
                style={{
                  borderRadius: '15px',
                  width: '300px',
                  position: 'absolute',
                  transform: 'rotate(-5deg)',
                  right: '0px',
                  height: '260px',
                  bottom: '-95px',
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
          </Col>
        </Row>
      )
    })
  }, [])

  const renderCardsMobile = useMemo(() => {
    return CARDS_DATA.map((item, index) => {
      return (
        <Row
          style={{
            borderRadius: '15px',
            position: 'relative',
            overflow: 'hidden',
            backgroundRepeat: 'round',
            backgroundImage: `url(/static/images/1b-awards/${item.bgColor})`,
            // minHeight: `${index === 0 || index === 2 ? '500px' : '350px'}`,
            minHeight: '500px',
          }}
          key={`card-step-${index}`}
          className='py-4 ps-3 pe-0 mb-3 '
        >
          <Col sm={8} md={8} lg={8} xl={8} xs={6} className=''>
            <div style={{zIndex: 1}} className='mt-3 position-absolute'>
              <h4
                style={{marginLeft: '11px'}}
                className={`${monumentExtendedRegular.className} text-white mb-2`}
              >
                {item.title}
              </h4>
              <div className='d-flex flex-column px-5'>
                <span
                  style={{color: `${item.labelColor}`}}
                  className={`${robotoCondensed.className} fs-20px  mb-4`}
                >
                  {item.sub}
                </span>
                <span
                  style={{color: '#a3a8af'}}
                  className={`${robotoCondensed.className} fs-20px mb-4`}
                >
                  {item.body}
                </span>
                <span
                  style={{color: `${item.labelColor}`}}
                  className={`${robotoCondensed.className} fs-20px mb-4`}
                >
                  <i> {item.hashTag}</i>
                </span>
              </div>
            </div>
          </Col>
          <Col className='px-0 position-relative ' sm={4} md={4} lg={4} xl={4} xs={6}>
            <div style={{float: 'right'}} className=''>
              <Image
                style={{
                  borderRadius: '15px',
                  width: '300px',
                  position: 'absolute',
                  transform: 'rotate(-5deg)',
                  right: '0px',
                  height: '200px',
                  bottom: '-50px',
                }}
                src={`${PUBLIC_FILE_URL}/${item.image}`}
                height={250}
                width={200}
                className='img-fluid card-img-top'
                alt={`Inspire`}
                loading='lazy'
              />
            </div>
          </Col>
        </Row>
      )
    })
  }, [])

  return (
    <Container>
      <Row className=''>
        {/* <Col xl={2} xs={12} className='position-relative'>
          <div          
            className='sticky-top mt-2'           
          >
            <ul className='timeline'>
              <li>
                <div className='direction-r'>
                  <div className='flag-wrapper'>
                    <span className='flag'>1</span>
                  </div>
                </div>
              </li>

              <li>
                <div className='direction-r'>
                  <div className='flag-wrapper'>
                    <span className='flag'>2</span>
                  </div>
                </div>
              </li>

              <li>
                <div className='direction-r'>
                  <div className='flag-wrapper'>
                    <span className='flag'>3</span>
                  </div>
                </div>
              </li>

              <li>
                <div className='direction-r'>
                  <div className='flag-wrapper'>
                    <span className='flag'>4</span>
                  </div>
                </div>
              </li>

              <li>
                <div className='direction-r'>
                  <div className='flag-wrapper'>
                    <span className='flag'>5</span>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </Col> */}
        <Col xl={12} xs={12} className='px-4 d-none d-sm-block d-md-block d-lg-block d-xl-block'>
          {renderCards}
        </Col>
        <Col xl={12} xs={12} className='px-4 d-block d-sm-none d-md-none d-lg-none d-xl-none'>
          {renderCardsMobile}
        </Col>
      </Row>
    </Container>
  )
}

export default JorneyScrollingSection
