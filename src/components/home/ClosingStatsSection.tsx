import {Col, Container, Row} from 'react-bootstrap'
import moment from 'moment'
import {KTSVG} from '../icon/KSTVG'
import { robotoCondensedBold } from '@/utils/Fonts'

interface Props {
  date: string
  time: string | number | true | string[] | Date
  location: string
}

const ClosingStatsSection = ({date, time, location}: Props) => {
  const _date = moment(date).format('MMM DD, YYYY')

  const _time = time as string

  return (
    <Container
      fluid
      className='closing-stats-container px-0 d-flex flex-grow-1 justify-content-center py-4'
    >
      <Row className='justify-content-center flex-grow-1 align-items-center'>
        <Col>
          <Container>
            <Row className='justify-content-center'>
              <Col xs={4} sm={4} md={4} lg={4} className=''>
                <Row>
                  <Col>
                    <div className='d-flex justify-content-center align-items-start'>
                      <KTSVG className='mt-1' path='/static/icons/calendar-outline.svg' />

                      <h3
                        className={`all-ctr closing-stat-text text-center text-white ms-2 mt-1 ls-3 ${robotoCondensedBold.className}`}
                      >
                        <span className='ctr-creators ls-3'>{_date}</span>
                      </h3>
                    </div>
                  </Col>
                </Row>
              </Col>
              <Col xs={4} md={4} sm={4} lg={3}>
                <Row>
                  <Col>
                    <div className='d-flex justify-content-center align-items-start'>
                      <KTSVG className='mt-1' path='/static/icons/time-outline.svg' />

                      <h3
                        className={`all-ctr closing-stat-text text-center text-white ms-2 mt-1  ls-3 ${robotoCondensedBold.className}`}
                      >
                        <span className='ctr-creators ls-3'>{_time}</span>
                      </h3>
                    </div>
                  </Col>
                </Row>
              </Col>
              <Col xs={4} md={4} sm={4} lg={4}>
                <Row>
                  <Col>
                    <div className='d-flex justify-content-center align-items-start'>
                      <KTSVG className='mt-1' path='/static/icons/location-outline.svg' />

                      <h3
                        className={`all-ctr closing-stat-text text-center text-white ms-1 mt-1 ls-3 ${robotoCondensedBold.className}`}
                      >
                        <span className='ctr-creators ls-3'>{location}</span>
                      </h3>
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default ClosingStatsSection
