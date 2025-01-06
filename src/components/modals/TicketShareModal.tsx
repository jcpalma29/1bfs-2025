import {TableActionModalProps} from '@/hooks/useTableActionModal'
import {ChangeEvent, useCallback, useMemo, useState} from 'react'
import {useOnChange} from '@/hooks/useOnChange'
import {TextInput} from '../textInput/TextInput'
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import clsx from 'clsx'
import {Button, Col, Container, Offcanvas, Row, Spinner} from 'react-bootstrap'
import {TicketListModel} from '../models/TicketModel'
import TicketDetailCard from '../cards/TicketDetailCard'
import {AlertContainer} from '../alerts/AlertContainer'
import {User} from '@/data/types/User'
import {useSelector} from 'react-redux'
import {RootState} from '@/setup/redux/RootReducer'

export interface TicketShareModalProps extends TableActionModalProps {
  onSubmit: (firstName: string, lastName: string, email: string) => void
  ticket: TicketListModel
  loading: boolean
}

export const TicketShareModal = ({
  isOpen,
  onClose,
  onSubmit,
  ticket,
  loading = false,
}: TicketShareModalProps) => {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState<string | null>(null)
  const user: User = useSelector((state: RootState) => state.auth?.auth?.user)

  const handleSubmit = useCallback(() => {
    if (firstName && lastName && email) {
      onSubmit(firstName, lastName, email)
    }
  }, [onSubmit, firstName, lastName, email])

  const handleFirstName = useCallback((value: string) => {
    setFirstName(value)
  }, [])
  const handleLastName = useCallback((value: string) => {
    setLastName(value)
  }, [])

  const handleEmailValidation = useCallback(
    (value: string) => {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailPattern.test(value) || value === user?.email) {
        setEmailError('Please enter a valid email address')
      } else {
        setEmailError(null)
      }
    },
    [user?.email]
  )

  const handleEmail = useCallback(
    (value: string) => {
      setEmail(value)
      handleEmailValidation(value)
    },
    [handleEmailValidation]
  )

  useOnChange(isOpen, () => {
    if (!isOpen) {
      setFirstName('')
      setLastName('')
      setEmail('')
    }
  })
  const isValid = useMemo(() => {
    return Boolean(firstName) && Boolean(lastName) && Boolean(email) && !emailError
  }, [email, emailError, firstName, lastName])

  return (
    <Offcanvas className={'py-0'} show={isOpen} placement='bottom' onHide={onClose}>
      <Offcanvas.Header closeButton className='py-0'>
        <Container className='mt-sm-5 mt-md-3 mt-3'>
          <Row className='p-0'>
            <Col lg={8} xl={8} md={10} sm={10} xs={12} className='mx-auto'>
              <h1 className={`mb-0 pt-1 ${robotoCondensedBold.className}`}>SHARE TICKET</h1>
            </Col>
          </Row>
        </Container>
      </Offcanvas.Header>
      <Offcanvas.Body className='mt-0 '>
        <Container className='p-0 '>
          <Row className='p-0'>
            <Col lg={8} md={10} sm={10} xs={10} xl={8} className='mx-auto'>
              <Container className='gx-0'>
                <Row className=' align-items-start justify-content-center d-flex'>
                  <Col
                    xl={4}
                    lg={4}
                    md={4}
                    sm={10}
                    xs={12}
                    className={` mt-3  mt-1 px-0 card-ticket align-items-center shadow`}
                  >
                    <TicketDetailCard ticket={ticket} />
                  </Col>
                  <Col>
                    <Row>
                      <div className='mx-lg-3 mx-xl-3 mx-md-3 mt-5 mt-lg-3 mt-md-3 '>
                        <div className='pt-0  '>
                          <TextInput
                            isRequired
                            noMargin
                            placeholder='Enter First Name'
                            label='First Name'
                            labelClassName={`${robotoCondensedBold.className}`}
                            inputClassName={`border border-primary ${robotoCondensed.className} h-50px `}
                            errorClassName={`${robotoCondensed.className}`}
                            onChange={(e: ChangeEvent<HTMLInputElement>) =>
                              handleFirstName(e.target.value)
                            }
                            value={firstName}
                          />
                        </div>
                        <div className='pt-3 '>
                          <TextInput
                            isRequired
                            placeholder='Enter Last Name'
                            label='Last Name'
                            noMargin
                            labelClassName={`${robotoCondensedBold.className}`}
                            inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                            errorClassName={`${robotoCondensed.className}`}
                            onChange={(e: ChangeEvent<HTMLInputElement>) =>
                              handleLastName(e.target.value)
                            }
                            value={lastName}
                          />
                        </div>
                        <div className='pt-3 '>
                          <TextInput
                            isRequired
                            placeholder='Enter a valid Email'
                            label='Email'
                            noMargin
                            labelClassName={`${robotoCondensedBold.className}`}
                            inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                            errorClassName={`${robotoCondensed.className}`}
                            onChange={(e: ChangeEvent<HTMLInputElement>) =>
                              handleEmail(e.target.value)
                            }
                            value={email}
                          />
                        </div>

                        <div className='d-flex justify-content-end align-items-center mt-2 '>
                          <Button
                            disabled={loading}
                            className={
                              (clsx(
                                `border-0 text-white text-uppercase px-3  ms-1 rounded-pill cancel-btn ${robotoCondensed.className}`
                              ),
                              'cancel-btn')
                            }
                            variant='default'
                            onClick={onClose}
                            size='lg'
                          >
                            <span className={`${robotoCondensed.className}`}>Cancel</span>
                          </Button>
                          <Button
                            disabled={!isValid || loading}
                            className={clsx(
                              'border-0 text-white px-4 py-2 ms-1 rounded-pill',
                              'booking-btn',
                              robotoCondensed.className
                            )}
                            variant='primary'
                            size='lg'
                            onClick={handleSubmit}
                          >
                            {loading && (
                              <Spinner
                                className='me-2'
                                animation='grow'
                                size='sm'
                                variant='secondary'
                              />
                            )}
                            <span className={`${robotoCondensed.className}`}>Share</span>
                          </Button>
                        </div>
                      </div>
                    </Row>
                  </Col>
                </Row>
              </Container>
            </Col>
          </Row>
          <AlertContainer />
        </Container>
      </Offcanvas.Body>
    </Offcanvas>
  )
}
