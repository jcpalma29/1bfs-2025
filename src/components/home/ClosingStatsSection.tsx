import {Col, Container, Row} from 'react-bootstrap'
import moment from 'moment'
import {KTSVG} from '../icon/KSTVG'
import {robotoCondensedBold} from '@/utils/Fonts'

interface Props {
  date: string
  time: string | number | true | string[] | Date
  location: string
}

const ClosingStatsSection = ({date, time, location}: Props) => {
  const _date = date ? moment(date).format('MMM DD, YYYY') : ''
  const _time = time as string
  return (
    <Container
      fluid
      className='closing-stats-container px-0 d-flex flex-grow-1 justify-content-center py-4'
    >
      <Row className='justify-content-center flex-grow-1 align-items-center'>
        <Col>
          <Container fluid='xl'>
            <Row className='justify-content-center'>
              <Col xs={7} sm={6} md={4} className='px-0'>
                <h1 className={`mb-0 text-center text-white ${robotoCondensedBold.className}`}>
                  <KTSVG svgClassName='mb-sm-2 mb-1' path='/static/icons/calendar-outline.svg' />
                  <span className='ms-1 ms-sm-2 text-uppercase'>{_date}</span>
                </h1>
              </Col>
              <Col xs={5} sm={6} md={4} className='px-0'>
                <h1 className={`mb-0 text-center text-white ${robotoCondensedBold.className}`}>
                  <KTSVG svgClassName='mb-sm-2 mb-1' path='/static/icons/time-outline.svg' />
                  <span className='ms-1 ms-sm-2 text-uppercase'>{_time}</span>
                </h1>
              </Col>
              <Col xs={12} sm={12} md={4} className='pt-3 pt-md-0'>
                <h1 className={`mb-0 text-center text-white ${robotoCondensedBold.className}`}>
                  <KTSVG svgClassName='mb-sm-2 mb-1' path='/static/icons/location-outline.svg' />
                  <span className='ms-1 ms-sm-2 text-uppercase'>{location}</span>
                </h1>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default ClosingStatsSection
