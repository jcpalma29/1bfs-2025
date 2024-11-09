/* eslint-disable react/no-unescaped-entities */
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {Container, Row, Col} from 'react-bootstrap'

const ClosingDiscountSection = () => {
  return (
    <Container fluid='xl' className='mb-lg-5 mb-0 dclosing-discount-container rounded'>
      <Row className='align-items-center p-0'>
        <Col
          md={5}
          className='dclosing-gradient-background rounded d-flex h-100 align-items-center  mh-250px'
        >
          <div className='dclosing-left-text text-white'>
            <div className='d-flex align-items-start'>
              <h2>* Special Discounts</h2>
            </div>
            <h4 className='ms-4'>for Our 1 Billion Followers Summit</h4>
            <h4 className='ms-4'>Ticket Holders!</h4>
          </div>
        </Col>

        <Col
          md={12}
          lg={7}
          className={`py-5 px-sm-5 px-4 dclosing-text  ${robotoCondensed.className}`}
        >
          <h3 className={`mb-3 ${robotoCondensedBold.className}`}>
            If you've already secured your spot at the summit, we’ve got some exciting news for you!
            Here’s how you can enjoy exclusive savings for the Closing Ceremony:
          </h3>

          <h5 className='dclosing-discount-item'>
            <strong>VIP Ticket Holders:</strong> You're in! Enjoy complimentary access to the
            closing ceremony as part of your VIP experience.
          </h5>

          <h5 className='dclosing-discount-item'>
            <strong>All Access Pass Holders:</strong> Unlock 20% off your closing ceremony ticket
            and continue the adventure with us.
          </h5>

          <h5 className='dclosing-discount-item'>
            <strong>Track Ticket Holders:</strong> Join the celebration with 10% off your closing
            ceremony ticket. Make the most of your summit experience and be part of the grand
            finale!
          </h5>
        </Col>
      </Row>
    </Container>
  )
}

export default ClosingDiscountSection
