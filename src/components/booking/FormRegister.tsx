import {Button, Col, Container, Row, Spinner} from 'react-bootstrap'
import {TextInput} from '../textInput/TextInput'
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
// import {MobileNumberInput} from '../inputs/MobileNumberInput'
// import {useFormikStringInputHelpers} from '@/hooks/useFormikStringInputHelpers'
import {useFormik} from 'formik'
import {MobileNumberParser} from '@/utils/MobileNumberParser'
import * as yup from 'yup'
// import {Country} from '@/data/types/Country'
import {ChangeEvent, SetStateAction, useCallback, useState} from 'react'
import {ImageInputValue} from '../inputs/FileInput/ImageInputValue'
import {useFormikTextInputHelpers} from '@/hooks/useFormikTextInputHelpers'
import {useAlerts} from '../alerts/useAlerts'
import {SignUpCustomer} from '@/redux/axiosCrud'
import {FormStep} from '@/data/types/Booking'
import {Validators} from '@/utils/Validators'

interface ComponentProps {
  // countries: Country[]
  setCurrentStep: (value: SetStateAction<FormStep>) => void
  productItems: number
  setAuthToken: (token: string) => void
  backToLogin: (value: boolean) => void
}

const FormRegister = ({
  // countries,
  setCurrentStep,
  productItems,
  setAuthToken,
  backToLogin,
}: ComponentProps) => {
  const {pushError} = useAlerts()
  const [isLoading, setIsLoading] = useState(false)

  const regformik = useFormik({
    initialValues: INITIAL_VALUES,
    validationSchema,
    onSubmit: async (values) => {
      setIsLoading(true)
      try {
        const payload = getPayload(values)
        const {data} = await SignUpCustomer(payload)
        if (data?.token) {
          setAuthToken(data.token)
          setCurrentStep(FormStep.CONFIRM)
        }
      } catch (e: any) {
        pushError(e)
      } finally {
        setIsLoading(false)
      }
    },
    validateOnMount: true,
  })
  // const stringInputHelpers = useFormikStringInputHelpers(regformik)
  const textInputHelpers = useFormikTextInputHelpers(regformik)

  // const countryList = useMemo(() => {
  //   if (countries) {
  //     return countries.map<SelectInputItem>((country) => ({
  //       label: country.name,
  //       value: country.code,
  //     }))
  //   } else {
  //     return [
  //       {
  //         label: '',
  //         value: '',
  //       },
  //     ]
  //   }
  // }, [countries])

  // const handleAvatarChange = useCallback(
  //   (value: ImageInputValue | null) => {
  //     regformik.setFieldValue('avatar', value)
  //   },
  //   [regformik]
  // )

  const handleClickRegister = useCallback(() => {
    regformik.handleSubmit()
  }, [regformik])

  const handleChangePhoneNumber = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      regformik.setFieldValue('mobile', e.target.value.replace(/\s/g, ''))
    },
    [regformik]
  )

  return (
    <Container fluid className='px-0'>
      <Row className='gy-3'>
        <Col>
          <Container fluid className='registration-form pb-3 px-0'>
            <Row>
              <Col xs={12}>
                <h1 className={`${robotoCondensedBold.className} mb-4`}>ENTER GUEST DETAILS</h1>
              </Col>
            </Row>
            <Row className='gy-3 mb-3'>
              <Col xs={12} sm={6}>
                <TextInput
                  isRequired
                  noMargin
                  placeholder='Enter First Name'
                  label='First Name'
                  labelClassName={`${robotoCondensedBold.className}`}
                  inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                  errorClassName={`${robotoCondensed.className}`}
                  {...textInputHelpers.getProps('firstName')}
                />
              </Col>
              <Col xs={12} sm={6}>
                <TextInput
                  isRequired
                  placeholder='Enter Last Name'
                  label='Last Name'
                  noMargin
                  labelClassName={`${robotoCondensedBold.className}`}
                  inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                  errorClassName={`${robotoCondensed.className}`}
                  {...textInputHelpers.getProps('lastName')}
                />
              </Col>
              {/* <Col xs={12} sm={6} className='d-flex'>
                <TextInput
                  isRequired
                  placeholder='Enter a valid Email'
                  label='Email'
                  noMargin
                  labelClassName={`${robotoCondensedBold.className}`}
                  inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                  errorClassName={`${robotoCondensed.className}`}
                  {...textInputHelpers.getProps('email')}
                />
                <TextInput
                  isRequired
                  placeholder='Enter Phone Number'
                  label='Phone Number'
                  noMargin
                  labelClassName={`${robotoCondensedBold.className}`}
                  inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                  errorClassName={`${robotoCondensed.className}`}
                  {...textInputHelpers.getProps('mobile')}
                />
                <Stack gap={3}>
                  <TextInput
                    isRequired
                    placeholder='Enter Last Name'
                    label='Last Name'
                    noMargin
                    labelClassName={`${robotoCondensedBold.className}`}
                    inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                    errorClassName={`${robotoCondensed.className}`}
                    {...textInputHelpers.getProps('lastName')}
                  />
                  <MobileNumberInput
                    isRequired
                    noMargin
                    inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                    helperClassName={`${robotoCondensed.className}`}
                    placeholder='Enter a valid Mobile Number'
                    labelClassName={`${robotoCondensedBold.className}`}
                    label='Mobile'
                    helperMessage='Ex: +971551234567'
                    {...stringInputHelpers.getProps('mobile')}
                    className={`${robotoCondensed.className}`}
                  />
                  <TextInput
                    isRequired
                    placeholder='Enter Phone Number'
                    label='Phone Number'
                    noMargin
                    labelClassName={`${robotoCondensedBold.className}`}
                    inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                    errorClassName={`${robotoCondensed.className}`}
                    {...textInputHelpers.getProps('mobile')}
                  />
                  <SelectInput
                    noMargin
                    placeholder='Select Nationality'
                    inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                    label='Nationality'
                    labelClassName={`${robotoCondensedBold.className}`}
                    items={countryList}
                    {...regformik.getFieldProps('nationality')}
                  />
                  <SelectInput
                    noMargin
                    placeholder='Select Residence'
                    inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                    label='Residence'
                    labelClassName={`${robotoCondensedBold.className}`}
                    items={countryList}
                    {...regformik.getFieldProps('residence')}
                  />
                  <div>
                    <AvatarImageInput
                      label='Profile Photo'
                      labelClassName={`${robotoCondensedBold.className} mb-2`}
                      className={clsx(
                        'border border-primary rounded mb-7',
                        `${robotoCondensed.className}`
                      )}
                      value={regformik.values.avatar}
                      onChange={handleAvatarChange}
                    />
                  </div>
                </Stack>
              </Col> */}
            </Row>
            <Row className='gy-3'>
              <Col xs={12} sm={6}>
                <TextInput
                  isRequired
                  placeholder='Enter a valid Email'
                  label='Email'
                  noMargin
                  labelClassName={`${robotoCondensedBold.className}`}
                  inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                  errorClassName={`${robotoCondensed.className}`}
                  {...textInputHelpers.getProps('email')}
                />
              </Col>
              <Col xs={12} sm={6}>
                <TextInput
                  isRequired
                  placeholder='Phone starting with +Country code'
                  label='Phone Number'
                  noMargin
                  labelClassName={`${robotoCondensedBold.className}`}
                  inputClassName={`border border-primary ${robotoCondensed.className} h-50px`}
                  errorClassName={`${robotoCondensed.className}`}
                  // {...textInputHelpers.getProps('mobile')}
                  value={regformik.values.mobile}
                  onChange={handleChangePhoneNumber}
                  errorMessage={regformik.errors.mobile as string}
                  isTouched={regformik.errors.mobile && regformik.values.mobile ? true : false}
                />
              </Col>
            </Row>
          </Container>
        </Col>
        <Col
          xs={12}
          className='mt-5 mb-5 d-flex justify-content-end justify-content-md-end flex-column-reverse flex-sm-row flex-md-row flex-lg-row'
        >
          {/* <Button
            size='lg'
            variant='default'
            className='me-sm-3 me-md-3 me-lg-3  mt-4 mt-sm-4 mt-md-0 mt-lg-0'
            onClick={() => {
              document.body.scrollTop = 0
              document.documentElement.scrollTop = 0
              backToLogin(false)
            }}
          >
            <span className={`${robotoCondensed.className}`}>CANCEL</span>
          </Button> */}
          <Button
            size='lg'
            className='nav-booking px-5 mw-220px'
            disabled={!regformik.isValid || regformik.isSubmitting || productItems === 0}
            onClick={handleClickRegister}
          >
            {isLoading && <Spinner className='me-2' animation='grow' size='sm' variant='primary' />}
            <span className={`${robotoCondensedBold.className} fs-5`}>REGISTER</span>
          </Button>
        </Col>
        <Col xs={12}>
          <Container fluid className='my-3'>
            <Row>
              <Col>
                <Row className='align-items-center justify-content-center'>
                  <hr className='col-2 text-left border-1 border-dark m-0'></hr>
                  <Col className='col-1 text-center px-0'>
                    <span className={`fs-6 ${robotoCondensed.className}`}>OR</span>
                  </Col>
                  <hr className='col-2 text-right border-1 border-dark m-0'></hr>
                </Row>
              </Col>
            </Row>
          </Container>
        </Col>
        <Col xs={12} className='text-center'>
          <span className={`${robotoCondensed.className} fs-5`}>Already Registered?</span>
        </Col>
        <Col xs={12} className='text-center'>
          <Button
            size='lg'
            className='nav-booking px-5 mw-220px'
            // disabled={!regformik.isValid || regformik.isSubmitting || productItems === 0}
            onClick={() => {
              if (document) {
                document.body.scrollTop = 0
                document.documentElement.scrollTop = 0
              }
              backToLogin(false)
            }}
          >
            {isLoading && <Spinner className='me-2' animation='grow' size='sm' variant='primary' />}
            <span className={`${robotoCondensedBold.className} fs-5`}>LOGIN</span>
          </Button>
        </Col>
      </Row>
    </Container>
  )
}

export const getPayload = (customer: CustomerInformation) => {
  const formData = new FormData()
  const photo = customer.avatar?.toApiValue()

  formData.append('firstName', customer.firstName)
  formData.append('lastName', customer.lastName)
  formData.append('email', customer.email)
  formData.append('mobile', customer.mobile)
  formData.append('nationality', customer.nationality)
  formData.append('residence', customer.residence)

  photo && formData.append('avatar', photo, 'photo.png')
  return formData
}

interface CustomerInformation {
  firstName: string
  lastName: string
  email: string
  mobile: string
  avatar: ImageInputValue | null
  nationality: string
  residence: string
}

const INITIAL_VALUES: CustomerInformation = {
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  avatar: null,
  residence: '',
  nationality: '',
}

const validationSchema = yup.object().shape({
  email: yup.string().required('Please enter an email').email('Please enter a valid email'),
  firstName: yup.string().required('Please enter first name'),
  lastName: yup.string().required('Please enter last name'),
  mobile: yup
    .string()
    .test(
      'is-mobile-number',
      'Enter phone number starting with + followed by country code e.g. +971',
      (value) => {
        if (value && value.indexOf(' ') >= 0) {
          return false
        }
        if (value) {
          const mobileNumber = new MobileNumberParser(value)
          return mobileNumber.isValidMobileNumber()
        }

        if (value) {
          return Validators.INTERNATIONAL_MOBILE_NUMBER_REGEX.test(value)
        }

        return true
      }
    )
    .required('Enter phone number starting with + followed by country code e.g. +971'),
})

export default FormRegister
