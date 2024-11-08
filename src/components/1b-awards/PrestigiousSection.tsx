import {DefaulLayoutDataProps} from '@/data'
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'

interface PageProps {
  appData?: DefaulLayoutDataProps
}
const PrestigiousSection = ({appData}: PageProps) => {
  return (
    <Container fluid className='px-0 bg-track-color'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row>
              <Col class='col-5'>
                <h2 className={`${monumentExtendedRegular.className} mb-4`}>1B AWARDS</h2>
                <h1 className={`${monumentExtendedRegular.className} mb-4 text-white`}>
                  The most prestigious and valuable award in the world
                </h1>
                <h3 className={`${robotoCondensed.className} mb-4`}>FOR CONTENT CREATORS</h3>
                <h6 className={`${robotoCondensed.className} mb-4`}>
                  With a prize of US $1 million, the 1B Award stands as the world’s most prestigious
                  and valuable award in the world of content creation. It honors creators whose
                  scientific, cultural, humanitarian, educational, edutainment, etc. work drives
                  positive change and progress within communities. This is the ultimate recognition
                  for those shaping a better future through the power of content.
                </h6>
              </Col>
              <Col class='col-7'>
                <h1 className={`${monumentExtendedRegular.className} mb-4`}>Capsule images</h1>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default PrestigiousSection
