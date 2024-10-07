import React, {useMemo} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import {TicketListModel} from '../models/TicketModel'
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {Badge} from '../badge/Badge'
import Barcode from 'react-barcode'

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
        <Col className='position-relative px-0'>
          {isSharedTab || isCancelModal ? (
            <Container className='d-flex   mb-0 justify-content-end status-container p-0'>
              <Row className=' '>
                <Col className='d-flex status-text '>
                  <Badge
                    uppercase
                    className='text-center badge-status'
                    variant={ticket.status === 'sent' ? 'info' : 'success'}
                  >
                    {status}
                  </Badge>
                </Col>
              </Row>
            </Container>
          ) : null}
          <Container style={{position: 'relative'}} className={'h-180px card-ticket-bg p-0'}>
            <Row className='h-110px px-3 pt-4 justify-content-between'>
              <Col className=' align-items-between w-100 '>
                {ticket?.productName || ticket?.product?.name ? (
                  <div className='w-100'>
                    <h5
                      className={`text-black mt-2 mb-3 mt-1  float-start ${robotoCondensedBold.className}`}
                    >
                      {ticket?.productName || ticket?.product?.name}
                    </h5>
                  </div>
                ) : null}
              </Col>
            </Row>
            <Row className='px-3 h-45px'>
              <Col className=''>
                {isSharedTab ? (
                  <div className='w-100'>
                    <h3 className={`text-black  mb-1 lh-1  fs-5 ${robotoCondensed.className}`}>
                      {ticket?.childCustomerName}
                    </h3>
                    <h3
                      style={{wordBreak: 'break-all'}}
                      className={`text-black mb-1 lh-3 fs-12px ${robotoCondensed.className}`}
                    >
                      {ticket?.childCustomerEmail || ticket.childCustomer?.email}
                    </h3>
                  </div>
                ) : null}
              </Col>
            </Row>

            <Row className={`mx-auto py-0`}>
              <Col
                className={`card-slug card-bg-${
                  ticket.productName === 'ALL ACCESS'
                    ? 'premium'
                    : ticket.productName
                    ? ticket.productName.toLowerCase().replace(/\s+/g, '-')
                    : ticket.product?.name?.toLowerCase().replace(/\s+/g, '-')
                } align-items-center justify-content-center align-content-center d-flex`}
              >
                <h5 className={`text-white mb-0 mt-3 pt-1 ${robotoCondensedBold.className}`}>
                  {ticket?.productCategoryName || ticket?.product?.productCategory?.name}
                </h5>
              </Col>
            </Row>
          </Container>

          <Row className='py-1 px-3'>
            <Col className='p-0 pt-2 barcode-container d-flex justify-content-center flex-column align-items-center '>
              <Barcode
                value={ticket.batchId.toString()}
                background='transparent'
                height={25}
                margin={0}
                width={1.7}
                marginBottom={10}
                displayValue={false}
              />
              <h6 className={`text-black mb-0  d-none ls-8 fs-12px ${robotoCondensed.className}`}>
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
