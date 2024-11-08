/* eslint-disable react/no-unescaped-entities */
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {Container, Row, Col} from 'react-bootstrap'

const ClosingDiscountSection = () => {
  return (
    <Container fluid className='my-5 dclosing-discount-container'>
      <Row className='align-items-center p-0'>
        <Col md={5} className='dclosing-gradient-background d-flex align-items-end'>
          <div className='dclosing-left-text text-white'>
            <Row>
              <Col>
                <div className='d-flex align-items-start'>
                  <h3>*</h3> <h3 className='mb-2 ms-3'>Special Discounts</h3>
                </div>
              </Col>
            </Row>
            <h4 className='ms-4'>for Our 1 Billion Followers Summit</h4>
            <h4 className='ms-4'>Ticket Holders!</h4>
          </div>
        </Col>

        <Col md={7} className={`p-4 dclosing-text ${robotoCondensed.className}`}>
          <h6 className={`mb-3 ${robotoCondensedBold.className}`}>
            If you've already secured your spot at the summit, we’ve got some exciting news for you!
            Here’s how you can enjoy exclusive savings for the Closing Ceremony:
          </h6>

          <div className='dclosing-discount-item'>
            <strong>VIP Ticket Holders:</strong> You're in! Enjoy complimentary access to the
            closing ceremony as part of your VIP experience.
          </div>

          <div className='dclosing-discount-item'>
            <strong>All Access Pass Holders:</strong> Unlock 20% off your closing ceremony ticket
            and continue the adventure with us.
          </div>

          <div className='dclosing-discount-item'>
            <strong>Track Ticket Holders:</strong> Join the celebration with 10% off your closing
            ceremony ticket. Make the most of your summit experience and be part of the grand
            finale!
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default ClosingDiscountSection
