import {DefaulLayoutDataProps} from '@/data'
import {monumentExtendedRegular} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'

interface PageProps {
  appData?: DefaulLayoutDataProps
}

const SeekingSection = ({appData}: PageProps) => {
  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} mb-4`}>
                  HAVE CONTENT THAT MAKES A DIFFERENCE?
                </h1>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default SeekingSection
