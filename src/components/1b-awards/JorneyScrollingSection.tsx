import {getFileUrl} from '@/utils/FileUrl'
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
    bgGradient: 'nomination-step-1',
    labelColor: '#4fbe8d',
    image: '/static/images/site/event-workshop.jpg',
  },
  {
    title: '2. Shortlisting by Committee',
    sub: 'Between 1 Dec - 21 Dec 2024',
    body: `Our team will select the top 10 projects that stand out For their Vision and
                    positive impact`,
    hashTag: '#Be Recognize by Experts',
    bgGradient: 'nomination-step-2',
    labelColor: '#51ceb2',
    image: '/static/images/site/event-panel-stage.jpg',
  },
  {
    title: '3. Public Voting for Finalist',
    sub: 'Between 22 Dec - 28 Dec 2024',
    body: ` Finalist stories will be showcased for public voting
                    helping to bring your project into the spotlight.`,
    hashTag: '#Engage & Build Your Audience',
    bgGradient: 'nomination-step-3',
    labelColor: '#6f4dc7',
    image: '/static/images/site/creators-market-entrance.jpg',
  },
  {
    title: '4. Top 5 Projects Announcement',
    sub: 'Announce on 1st Jan 2025',
    body: `The five highest-voted projects will be announced
                    online, gaining recognition on a global scale.`,
    hashTag: '#Global Recognization',
    bgGradient: 'nomination-step-4',
    labelColor: '#6f4dc7',
    image: '/static/images/site/event-ambassadors.jpg',
  },
  {
    title: '5. Final Deliberation: 1B Award Winner',
    sub: 'Announce on 13 Jan 2025',
    body: `The judges will select the ultimate winner in a closed
                    session, to be celebrated at the summit.`,
    hashTag: '#1B Award Winner',
    bgGradient: 'nomination-step-5',
    labelColor: '#6f4dc7',
    image: '/static/images/site/event-award-stage.jpg',
  },
]

const JorneyScrollingSection = () => {
  const renderCard = useMemo(() => {
    return CARDS_DATA.map((item, index) => {
      return (
        <Row key={index} className='mb-4'>
          <Col
            className={`overflow-hidden position-relative ${item.bgGradient} br-15px nomination`}
          >
            <div className='z-5 position-relative px-2 px-sm-4 py-4 py-md-5'>
              <h4 className={`${monumentExtendedRegular.className} text-white mb-3`}>
                {item.title}
              </h4>
              <h5
                style={{color: `${item.labelColor}`}}
                className={`${robotoCondensed.className} ms-0 ms-sm-4`}
              >
                {item.sub}
              </h5>
              <h5
                className={`text-color-gray ${robotoCondensed.className} my-3 my-sm-5 ms-0 ms-sm-4 col-md-8 col-sm-6 col-12`}
              >
                {item.body}
              </h5>
              <h5
                style={{color: `${item.labelColor}`}}
                className={`${robotoCondensed.className} mb-4 ms-0 ms-sm-4 col-md-8 col-sm-6 col-5 nomination-hashtag`}
              >
                <i> {item.hashTag}</i>
              </h5>
            </div>
            <Image
              src={getFileUrl(item.image, 'fit=crop&w=250&h=250')}
              height={250}
              width={250}
              className='img-fluid z-1 position-absolute br-15px nomination-img'
              alt={`Inspire`}
              loading='lazy'
            />
          </Col>
        </Row>
      )
    })
  }, [])

  return (
    <Container fluid='xl' className='p-4'>
      <Row>
        {/* <Col xl={2} className=''>
          <div className='mt-2'>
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
        <Col>
          <Container fluid>{renderCard}</Container>
        </Col>
      </Row>
    </Container>
  )
}

export default JorneyScrollingSection
