import {monumentExtendedRegular} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'
import {KTSVG} from '../icon/KSTVG'

const OurPartnersSection = () => {
  return (
    <Container
      fluid
      className='partner-animation px-0'
      style={{
        background: '#17292D',
      }}
    >
      <Row>
        <Col className='text-center'>
          <h1
            className={`${monumentExtendedRegular.className} mb-5 partner-header text-white mt-5`}
          >
            OUR PARTNERS
          </h1>
        </Col>
      </Row>
      <Container className='my-5'>
        <Row className='d-flex justify-content-center'>
          <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/Yango.svg' />
          </Col>
          <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/Tiktok-Big.svg' />
          </Col>
          <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/X-big.svg' />
          </Col>
          <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/Meta.svg' />
          </Col>
          <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/instagram-line.svg' />
          </Col>
          <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/snapchat-line.svg' />
          </Col>
        </Row>
      </Container>
      <Row className='d-flex justify-content-center py-5'>
        <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/redbull-1.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/2nd-btm.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/alfan.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/studio.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/roster.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/abtalks.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center mb-3' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/science.svg' />
        </Col>
      </Row>
    </Container>
  )
}

export default OurPartnersSection
