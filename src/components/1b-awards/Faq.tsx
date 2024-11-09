import {monumentExtendedRegular} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'

const FaqSection = () => {
  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row className='text-center'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} mb-2 text-black`}>
                  FREQUENTLY
                </h1>
              </Col>
            </Row>
            <Row className='text-center mb-xl-5 mb-3'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} text-black mb-4`}>
                  ASK QUESTIONS
                </h1>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default FaqSection
