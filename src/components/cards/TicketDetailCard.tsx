import React, {useMemo} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import {TicketListModel} from '../models/TicketModel'
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {Badge} from '../badge/Badge'

interface TicketDetailProps {
  ticket: TicketListModel
  index?: number
  isSharedTab?: boolean
  isCancelModal?: boolean
  handleShareTicket?: (ticket: TicketListModel) => void
}

const TicketDetailCard = ({ticket, isSharedTab, isCancelModal}: TicketDetailProps) => {
  const status = useMemo(() => {
    if (ticket.status === 'shared') {
      return 'ACCEPTED'
    }

    return ticket.status
  }, [ticket])
  return (
    <Container className={`py-0  flex-grow-1`}>
      <Row>
        <Col className='position-relative'>
          {isSharedTab || isCancelModal ? (
            <Container className='d-flex p-0 mb-0 justify-content-end status-container p-0'>
              <Row className='p-0'>
                <Col className='d-flex status-text p-0'>
                  <Badge
                    uppercase
                    className='text-center badge-status'
                    variant={ticket.status === 'sent' ? 'info' : 'success'}
                  >
                    {status}
                  </Badge>
                  {/* <p
                      className={`text-black text-uppercase text-center mb-0 fs-6 ${robotoCondensedBold.className}`}
                    >
                      {ticket?.status}
                    </p> */}
                </Col>
              </Row>
            </Container>
          ) : null}
          <Container style={{position: 'relative'}} className={'h-140px p-0'}>
            <div className={`py-4`}>
              <Row>
                <Col>
                  {ticket?.productName || ticket?.product?.name ? (
                    <h3
                      className={`text-black mt-2 mb-3 mt-1 fs-4 float-start ${robotoCondensedBold.className}`}
                    >
                      {ticket?.productName || ticket?.product?.name}
                    </h3>
                  ) : null}
                </Col>
              </Row>

              {isSharedTab ? (
                <>
                  <Row className='mt-2'>
                    <Col>
                      <h3 className={`text-black mb-1  fs-5 ${robotoCondensed.className}`}>
                        {ticket?.childCustomerName}
                      </h3>
                    </Col>
                  </Row>

                  <Row>
                    <Col>
                      <h3
                        style={{wordBreak: 'break-all'}}
                        className={`text-black mb-1 fs-6 ${robotoCondensed.className}`}
                      >
                        {ticket?.childCustomerEmail || ticket.childCustomer?.email}
                      </h3>
                    </Col>
                  </Row>
                </>
              ) : null}
            </div>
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
              <h6
                className={`text-danger py-0 mb-3 ls-3 text-center  ${robotoCondensed.className}`}
              >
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
