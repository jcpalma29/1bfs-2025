import {Button, Col, Spinner} from 'react-bootstrap'
import {SetStateAction, useCallback, useRef, useState} from 'react'
import {DigitInput} from '../inputs/DigitInput'
import {FormikContextType, useFormik} from 'formik'
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import * as yup from 'yup'
import {useAlerts} from '../alerts/useAlerts'
import {CreateBooking, validateMfa, VerifyCustomerBookingAuthToken} from '@/redux/axiosCrud'
import {actions} from '@/redux/AuthRedux'
import {EVENT_CODE} from '@/config/env'
import {CartItem, FormStep} from '@/data/types/Booking'
import {useAppDispatch} from '@/setup/redux/Store'
import {AxiosError} from 'axios'
import {useRouter} from 'next/router'

interface SectionProps {
  authToken?: string
  cartItem: CartItem[]
  setCurrentStep: (value: SetStateAction<FormStep>) => void
  voucherCode?: string
}

const FormOTP = ({authToken, cartItem, setCurrentStep, voucherCode}: SectionProps) => {
  const {pushError} = useAlerts()
  const dispatch = useAppDispatch()
  const otpInputRef = useRef<HTMLInputElement | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const formik = useFormik({
    initialValues: otpInitialValues,
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true)
      try {
        if (values.otpValue && authToken) {
          const {data, verifiedUser} = await sendRequestByOTP(values.otpValue, formik, authToken)

          if (data && verifiedUser) {
            handleBookTicket(verifiedUser.token)
          } else if (!data) {
            formik.setFieldValue('otpValue', '')
            formik.setStatus('Invalid OTP')
            setIsLoading(false)
          }
        }
      } catch (e: any) {
        pushError(e)
        setIsLoading(false)
      }
    },
    validateOnMount: true,
  })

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
          formik.resetForm()
        } catch (error: any) {
          setIsLoading(false)
          const responseError: AxiosError<unknown> = error
          pushError(responseError)
        }
      }

      bookTicket()
    },
    [cartItem, formik, voucherCode, pushError, router]
  )

  const sendRequestByOTP = useCallback(
    async (otp: string, formik: FormikContextType<FormikProps>, authToken: string) => {
      if (otp && authToken) {
        setIsLoading(true)
        try {
          const {data} = await validateMfa(otp, authToken)
          dispatch(actions.login(data.token))
          const verifiedUser = await VerifyCustomerBookingAuthToken(data.token)
          if (verifiedUser) {
            dispatch(actions.fulfillUser(verifiedUser.user, verifiedUser.token))
          }
          return {data, verifiedUser}
        } catch (e) {
          formik.setFieldValue('otpValue', '')
          formik.setStatus('Invalid OTP')
          setIsLoading(false)
          return {data: undefined}
        }
      }
      return {data: undefined}
    },
    [dispatch]
  )

  const handleOtpChange = useCallback(
    (value: string) => {
      formik.setFieldValue('otpValue', value)
    },
    [formik]
  )

  return (
    <form
      className='form w-100'
      onSubmit={(e) => {
        e.preventDefault()
        formik.handleSubmit(e)
      }}
      noValidate
    >
      <div className='text-center'>
        <div className='text-center mt-5 mb-4'>
          <h1 className={`text-dark mb-3 ${robotoCondensedBold.className}`}>
            ENTER ONE-TIME PASSCODE
          </h1>
          <div className={`text-gray-400 fs-3 ${robotoCondensed.className}`}>
            Check your email for the OTP
          </div>
        </div>
        <DigitInput
          ref={otpInputRef}
          className='mb-5 mx-auto mw-500px'
          value={formik.values.otpValue}
          onChange={handleOtpChange}
          length={6}
          shouldAutoFocus
        />
        <Col
          xs={12}
          className='pt-4 d-flex justify-content-center flex-column-reverse flex-sm-row flex-md-row flex-lg-row'
        >
          <Button
            size='lg'
            variant='default'
            className='me-sm-3 me-md-3 me-lg-3  mt-4 mt-sm-4 mt-md-0 mt-lg-0'
            onClick={() => {
              document.body.scrollTop = 0
              document.documentElement.scrollTop = 0
              setCurrentStep(FormStep.REGISTER)
            }}
          >
            <span className={`${robotoCondensed.className}`}>CANCEL</span>
          </Button>
          <Button
            size='lg'
            className='nav-booking mw-220px px-5'
            type='submit'
            disabled={
              !formik.isValid ||
              formik.isSubmitting ||
              formik.values.otpValue.length < 6 ||
              isLoading
            }
          >
            {isLoading && <Spinner className='me-2' animation='grow' size='sm' variant='primary' />}
            <span className={`${robotoCondensedBold.className} fs-5`}>VERIFY</span>
          </Button>
        </Col>
      </div>
    </form>
  )
}

const validationSchema = yup.object().shape({
  otpValue: yup.string().required('Please enter OTP'),
})

export interface FormikProps {
  otpValue: string
}
export const otpInitialValues: FormikProps = {
  otpValue: '',
}

export interface BookingModelCreateParams {
  eventCode: string
  products: ProductModel[]
  voucherCode?: string
}

interface ProductModel {
  code: string
  qty: number
}

export default FormOTP
