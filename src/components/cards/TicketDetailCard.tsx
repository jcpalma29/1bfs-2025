import React from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import {TicketListModel} from '../models/TicketModel'
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'

interface TicketDetailProps {
  ticket: TicketListModel
  index?: number
  isSharedTab?: boolean
  handleShareTicket?: (ticket: TicketListModel) => void
}

const TicketDetailCard = ({ticket, isSharedTab}: TicketDetailProps) => {
  return (
    <Container className='py-3 flex-grow-1'>
      <Row>
        <Col>
          <Container className={'h-100px'}>
            <Row>
              <Col>
                {ticket?.productName || ticket?.product?.name ? (
                  <h3 className={`text-black mb-0 fs-4 ${robotoCondensedBold.className}`}>
                    {ticket?.productName || ticket?.product?.name}
                  </h3>
                ) : null}
              </Col>
            </Row>
            {/* {isSharedTab ? (
              <Container className=''>
                <Row className='shared-status-container'>
                  <Col className='shared-status'>
                    <p
                      className={`text-black text-uppercase mb-0 fs-5 ${robotoCondensedBold.className}`}
                    >
                      {ticket?.status}
                    </p>
                  </Col>
                </Row>
              </Container>
            ) : null} */}
            {isSharedTab ? (
              <>
                <Row className='my-2'>
                  <Col>
                    {ticket?.childCustomerName || ticket?.childCustomer?.firstName ? (
                      <h3 className={`text-black mb-0 fs-5 ${robotoCondensed.className}`}>
                        {ticket?.childCustomerName ||
                          ticket.childCustomer?.firstName + ' ' + ticket.childCustomer?.lastName}
                      </h3>
                    ) : null}
                  </Col>
                </Row>

                <Row>
                  <Col>
                    {ticket?.childCustomerEmail || ticket?.childCustomer?.email ? (
                      <h3 className={`text-black mb-0 fs-6 ${robotoCondensed.className}`}>
                        {ticket?.childCustomerEmail || ticket.childCustomer?.email}
                      </h3>
                    ) : null}
                  </Col>
                </Row>
              </>
            ) : null}
          </Container>

          <Row className='my-3'>
            <Col
              className={`card-slug card-bg-${
                ticket.productName
                  ? ticket.productName?.toLowerCase()
                  : ticket.product?.name?.toLowerCase()
              } align-items-center justify-content-center d-flex`}
            >
              <h4 className={`text-white mb-0 fs-5 ${robotoCondensedBold.className}`}>
                {ticket?.productCategoryName || ticket?.product?.productCategory?.name}
              </h4>
            </Col>
          </Row>
          <Row>
            <Col>
              <h6 className={`text-danger py-1 ls-3 text-center mb-0 ${robotoCondensed.className}`}>
                {ticket.batchId}
              </h6>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  )
}

export default TicketDetailCard
