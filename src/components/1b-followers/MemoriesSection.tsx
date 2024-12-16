import {monumentExtendedRegular} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'
import {PUBLIC_FILE_URL} from '@/config/env'

const MemoriesSection = () => {
  return (
    <Container fluid className='px-0 bg-white my-5'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row className=''>
              <Col className='text-center'>
                <h1 className={`${monumentExtendedRegular.className} text-black  me-3`}>
                  <span className='follower-speak-heading'>MEMORIES</span> OF THE PREVIOUS SUMMIT
                </h1>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
      <Row className='position-relative'>
        <Col sm={3} className='d-flex flex-column ps-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-1.png?fit=crop&w=650&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-1.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
        <Col sm={4} className='d-flex flex-column px-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-2.png?fit=crop&w=600&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-2.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
        <Col sm={3} className='d-flex flex-column pe-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-3.png?fit=crop&crop=faces&w=600&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-3.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
        <Col sm={2} className='d-flex flex-column pe-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-4.png?fit=crop&w=600&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-4.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
      </Row>
      <Row className='position-relative'>
        <Col sm={2} className='d-flex flex-column ps-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-5.png?fit=crop&w=600&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-5.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
        <Col sm={4} className='d-flex flex-column px-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-6.png?fit=crop&crop=faces&w=500&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-6.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'top center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
        <Col sm={3} className='d-flex flex-column pe-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-7.png?fit=crop&crop=faces&w=500&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-7.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
        <Col sm={3} className='d-flex flex-column pe-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-8.png?fit=crop&w=800&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-8.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
      </Row>
      <Row className='position-relative'>
        <Col sm={3} className='d-flex flex-column ps-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-9.png?fit=crop&crop=faces&w=600&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-9.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
        <Col sm={4} className='d-flex flex-column px-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-ten.png?fit=crop&w=700&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-ten.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
        <Col sm={3} className='d-flex flex-column pe-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-elev.png?fit=crop&w=800&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-elev.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
        <Col sm={2} className='d-flex flex-column pe-0'>
          <div
            style={{
              backgroundImage: `url(${PUBLIC_FILE_URL}/memo-card-12.png?fit=crop&crop=faces&w=600&h=300)`,
              //   backgroundImage: `url(static/images/1b-followers/memo-card-12.png)`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
            className='h-100 unlock-img unlock-wide mb-3 br-15px'
          ></div>
        </Col>
      </Row>
    </Container>
  )
}

export default MemoriesSection
