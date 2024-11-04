import {Col, Container, Row} from 'react-bootstrap'
import WizardSteps from './WizardSteps'
import {Country} from '@/data/types/Country'
import {SetStateAction, useEffect, useMemo, useState} from 'react'
import FormOTP from './FormOTP'
import {CartItem, FormStep} from '@/data/types/Booking'
import FormEntry from './FormEntry'
import {RootState} from '@/setup/redux/RootReducer'
import UserDetail from './UserDetail'
import {useAppSelector} from '@/setup/redux/Store'
import {AuthModel} from '../models/AuthModel'
// import FormRegister from './FormRegister'
interface SectionProps {
  countries: Country[]
  productItems: number
  setCurrentStep: (value: SetStateAction<FormStep>) => void
  currentStep: FormStep
  cartItem: CartItem[]
  voucher?: string
}

const Wizard = ({
  countries,
  productItems,
  setCurrentStep,
  currentStep,
  cartItem,
  voucher,
}: SectionProps) => {
  const [authToken, setAuthToken] = useState<string | undefined>()
  const auth = useAppSelector((state: RootState) => state.auth.auth)

  const [authState, setAuthState] = useState<AuthModel | undefined>(undefined)
  useEffect(() => {
    if (auth) setAuthState(auth)
  }, [setAuthState, auth])

  const stepForm = useMemo(() => {
    if (authState) {
      switch (currentStep) {
        case FormStep.REGISTER: {
          return (
            <UserDetail
              auth={authState}
              productItems={productItems}
              cartItem={cartItem}
              voucherCode={voucher}
            />
          )
        }
        case FormStep.CONFIRM: {
          return (
            <FormOTP
              authToken={authToken}
              cartItem={cartItem}
              setCurrentStep={setCurrentStep}
              voucherCode={voucher}
            />
          )
        }
        case FormStep.PAYMENT: {
          return <></>
        }
      }
    } else {
      switch (currentStep) {
        case FormStep.REGISTER: {
          return (
            <FormEntry
              // countries={countries}
              setCurrentStep={setCurrentStep}
              productItems={productItems}
              setAuthToken={setAuthToken}
            />
          )
        }
        case FormStep.CONFIRM: {
          return (
            <FormOTP
              authToken={authToken}
              cartItem={cartItem}
              setCurrentStep={setCurrentStep}
              voucherCode={voucher}
            />
          )
        }
        case FormStep.PAYMENT: {
          return <></>
        }
      }
    }
  }, [
    authState,
    countries,
    currentStep,
    productItems,
    setCurrentStep,
    authToken,
    cartItem,
    voucher,
  ])

  return (
    <Container fluid='xl' className='px-0'>
      <Row className='gy-3'>
        <Col xs={12}>
          <WizardSteps currentStep={currentStep} auth={authState} />
        </Col>
        <Col>{stepForm}</Col>
      </Row>
    </Container>
  )
}

export default Wizard
