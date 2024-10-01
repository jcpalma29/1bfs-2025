import {TableActionModalProps} from '@/hooks/useTableActionModal'
import {ChangeEvent, useCallback, useMemo, useState} from 'react'
import {useOnChange} from '@/hooks/useOnChange'
import {TextInput} from '../textInput/TextInput'
import {monumentExtendedBold, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import clsx from 'clsx'
import {Button, Col, Container, Offcanvas, Row, Stack} from 'react-bootstrap'
import {TicketListModel} from '../models/TicketModel'
import TicketDetailCard from '../cards/TicketDetailCard'
import {RecallTicket} from '@/redux/axiosCrud'
import {useAlerts} from '../alerts/useAlerts'
import {useLoadingState} from '@/hooks/useLoadingState'
import {PUBLIC_FILE_URL} from '@/config/env'
import {Image} from 'react-bootstrap'

export interface TicketCancelModalProps extends TableActionModalProps {
  ticket: TicketListModel
  onRefresh?: () => void
}

export const TicketCancelModal = ({isOpen, onClose, ticket, onRefresh}: TicketCancelModalProps) => {
  const {pushError, push} = useAlerts()
  const {isLoading, isKeyLoading, setIsLoading} = useLoadingState()

  const onCancelTicket = useCallback(async (code: string) => {
    const doneLoading = setIsLoading(code)
    try {
      await RecallTicket(code)
      push({
        message: `Successfully cancelled.`,
        timeout: 5000,
        variant: 'success',
      })
      onClose()
      onRefresh && onRefresh()
    } catch (e: any) {
      pushError(e)
      onClose()
    } finally {
      doneLoading()
    }
  }, [])

  return (
    <Offcanvas className={'py-0'} show={isOpen} placement='bottom' onHide={onClose}>
      <Offcanvas.Header closeButton className='my-0 py-0 m-0'>
        <Container className='mt-sm-5 mt-md-3 mt-3'>
          <Row>
            <Col lg={8} xl={8} md={10} sm={10} xs={12} className='mx-auto'>
              <h1 className={`mb-0 pt-0 ${robotoCondensedBold.className}`}>CANCEL TICKET</h1>
            </Col>
          </Row>
        </Container>
      </Offcanvas.Header>
      <Offcanvas.Body className='mt-3 '>
        <Container className='p-0 '>
          <Row className='p-0'>
            <Col lg={8} xl={8} md={10} sm={10} xs={10} className='mx-auto'>
              <Col className={` mt-0 `}>
                <Stack direction='horizontal' gap={3} className=' mb-0'>
                  {ticket.childCustomer?.photo ? (
                    <Image
                      alt={ticket.childCustomer?.firstName}
                      src={`${PUBLIC_FILE_URL}/${ticket.childCustomer?.photo?.slug}?w=70&h=70`}
                      fluid
                      rounded
                      className='customer-img'
                    />
                  ) : (
                    <div
                      className={`avatar-code align-content-center text-center rounded ${robotoCondensedBold.className}`}
                    >
                      <span>{ticket.childCustomer?.avatarCode}</span>
                    </div>
                  )}
                  <div>
                    {ticket.childCustomer?.firstName && (
                      <h3 className={`${robotoCondensedBold.className} mb-1`}>
                        {ticket.childCustomer?.firstName} {ticket?.childCustomer?.lastName}
                      </h3>
                    )}
                    {ticket.childCustomer?.email && (
                      <p className={`m-0 ${robotoCondensed.className}`}>
                        {ticket.childCustomer?.email}
                      </p>
                    )}
                  </div>
                </Stack>
              </Col>
            </Col>
          </Row>
          <Row className='p-0 mt-3 mt-md-3 '>
            <Col
              lg={8}
              md={10}
              sm={10}
              xs={10}
              xl={8}
              className='mx-auto justify-content-center d-flex '
            >
              <Container className='gx-0'>
                <Row>
                  <Col
                    xl={4}
                    lg={4}
                    md={4}
                    sm={10}
                    xs={12}
                    className={` mt-3 px-0 card-ticket align-items-center shadow`}
                  >
                    <TicketDetailCard ticket={ticket} isCancelModal />
                  </Col>
                  <Col lg={8} xl={6} md={8} sm={10} xs={12} className=''>
                    <Row className='px-lg-3  px-md-3 px-sm-0 px-2 px-xs-0'>
                      <Col className='mt-3 px-0'>
                        <h4 className={`p-0 ${robotoCondensed.className}`}>
                          Are you sure you want to revoke this ticket?
                        </h4>
                      </Col>
                    </Row>

                    <Row className='mt-3  '>
                      <Col className='px-0 mt-1  px-lg-3 px-xl-4 px-md-4 px-sm-0 px-0  justify-content-end d-flex'>
                        <Button
                          size='sm'
                          variant='default'
                          className=' px-4 me-3'
                          onClick={() => onCancelTicket(ticket?.code)}
                        >
                          <span className={`fs-4 ${robotoCondensed.className}`}>YES</span>
                        </Button>

                        <Button
                          size='sm'
                          variant='default'
                          className='cancel-share-btn px-4'
                          onClick={() => onClose()}
                        >
                          <span className={`fs-4 text-white ${robotoCondensed.className}`}>
                            CANCEL
                          </span>
                        </Button>
                      </Col>
                    </Row>
                  </Col>
                </Row>
              </Container>
            </Col>
          </Row>
        </Container>
      </Offcanvas.Body>
    </Offcanvas>
  )
}
