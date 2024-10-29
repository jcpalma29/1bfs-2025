import {Button, Col, Container, Row, Spinner} from 'react-bootstrap'
import {useCallback, useState} from 'react'
import {CartItem} from '@/data/types/Booking'
import {EVENT_CODE, PUBLIC_FILE_URL} from '@/config/env'
import {AuthModel} from '../models/AuthModel'
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {useAlerts} from '../alerts/useAlerts'
import {actions} from '@/redux/AuthRedux'
import {AxiosError} from 'axios'
import {CreateBooking} from '@/redux/axiosCrud'
import {BookingModelCreateParams} from './FormOTP'
import {useAppDispatch} from '@/setup/redux/Store'
import {useRouter} from 'next/router'
import Image from 'next/image'

interface ComponentProps {
  // setCurrentStep: (value: SetStateAction<FormStep>) => void
  productItems: number
  // setAuthToken: (token: string) => void
  auth: AuthModel
  cartItem: CartItem[]
  voucherCode?: string
}

const UserDetail = ({
  // setCurrentStep,
  productItems,
  // setAuthToken,
  auth,
  cartItem,
  voucherCode,
}: ComponentProps) => {
  const {pushError} = useAlerts()
  const dispatch = useAppDispatch()
  const {token, user} = auth
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingSignOut] = useState(false)
  const router = useRouter()

  const onPressContinue = async () => {
    try {
      setIsLoading(true)
      await handleBookTicket(token)
      // const {data, status} = await AuthLogin(user.email)
      // if (status === 202) {
      //   // setCurrentStep(FormStep.CONFIRM)
      //   await handleBookTicket(data.token)
      //   setAuthToken(token)
      // } else {
      //   dispatch(actions.login(data.token))
      // }
      setIsLoading(false)
    } catch (e: any) {
      const responseError: AxiosError<unknown> = e
      if (responseError.response?.status) {
        pushError(e)
      }
      setIsLoading(false)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = useCallback(() => {
    dispatch(actions.logout())
    router.reload()
  }, [dispatch, router])

  const handleBookTicket = useCallback(
    (verifiedUserToken: string) => {
      const bookTicket = async () => {
        try {
          const eventCode = EVENT_CODE
          const payload: BookingModelCreateParams = {
            eventCode: eventCode,
            products: cartItem
              .filter((p) => p.qty !== 0)
              .map((item: CartItem) => ({
                code: item.code,
                qty: item.qty,
              })),
            voucherCode: voucherCode || '',
          }
          const response = await CreateBooking(payload, verifiedUserToken)
          if (response.data.sessionUrl) {
            setIsLoading(false)
            window.location.href = response.data.sessionUrl
          } else {
            router.replace('/successful')

            setIsLoading(false)
          }
          // formik.resetForm()
        } catch (error: any) {
          setIsLoading(false)
          const responseError: AxiosError<unknown> = error
          pushError(responseError)
        }
      }

      bookTicket()
    },
    [cartItem, voucherCode, pushError, router]
  )

  return (
    <Container fluid className='pb-3'>
      <Row className='gy-4 pt-4'>
        <Col xs={12} sm={8} className='mx-auto text-center'>
          {user?.photo ? (
            <Image
              alt={user.firstName}
              src={`${PUBLIC_FILE_URL}/${user?.photo?.slug}?w=130&h=130&auto=format`}
              className='img-fluid  user-profile-pic'
              width={130}
              height={130}
              loading='lazy'
            />
          ) : (
            <Col className='user-profile-pic d-inline-grid'>
              <h1>{user?.avatarCode}</h1>
            </Col>
          )}
        </Col>
        <Col xs={12} sm={8} className='mx-auto text-center'>
          <h4 className={`${robotoCondensedBold.className}`}>
            {`${user?.firstName} ${user?.lastName}`}
          </h4>
        </Col>
      </Row>
      <Row className='py-5'>
        <Col xs={12} sm={8} className='mx-auto text-center'>
          <Button
            size='lg'
            className='nav-booking mw-220px px-5'
            disabled={productItems === 0 || isLoading || isLoadingSignOut}
            onClick={onPressContinue}
          >
            {isLoading && <Spinner className='me-2' animation='grow' size='sm' variant='primary' />}
            <span className={`${robotoCondensedBold.className} fs-5`}>CONTINUE</span>
          </Button>
        </Col>
      </Row>
      <Row>
        <Col className='text-center'>
          <h4 className={`${robotoCondensed.className}`}>
            NOT YOU?
            <span
              className={`ms-2 cursor-pointer justirfy-content-center ${robotoCondensedBold.className}`}
              onClick={handleLogout}
            >
              SIGN OUT
            </span>
          </h4>
        </Col>
      </Row>
    </Container>
  )
}

export default UserDetail
