import { Col, Container, Row } from "react-bootstrap";
import WizardSteps from "./WizardSteps";
import { Country } from "@/data/types/Country";
import { SetStateAction, useMemo, useState } from "react";
import FormOTP from "./FormOTP";
import { CartItem, FormStep } from "@/data/types/Booking";
import FormEntry from "./FormEntry";
import { RootState } from "@/setup/redux/RootReducer";
import { useSelector } from "react-redux";
import UserDetail from "./UserDetail";
interface SectionProps {
  countries: Country[];
  productItems: number;
  setCurrentStep: (value: SetStateAction<FormStep>) => void;
  currentStep: FormStep;
  cartItem: CartItem[];
}

const Wizard = ({
  countries,
  productItems,
  setCurrentStep,
  currentStep,
  cartItem,
}: SectionProps) => {
  const [authToken, setAuthToken] = useState<string | undefined>();
  const auth = useSelector((state: RootState) => state.auth.auth);

  const stepForm = useMemo(() => {
    if (auth) {
      switch (currentStep) {
        case FormStep.REGISTER: {
          return (
            <UserDetail
              auth={auth}
              setCurrentStep={setCurrentStep}
              productItems={productItems}
              setAuthToken={setAuthToken}
            />
          );
        }
        case FormStep.CONFIRM: {
          return (
            <FormOTP
              authToken={authToken}
              cartItem={cartItem}
              setCurrentStep={setCurrentStep}
            />
          );
        }
        case FormStep.PAYMENT: {
          return <></>;
        }
      }
    } else {
      switch (currentStep) {
        case FormStep.REGISTER: {
          return (
            <FormEntry
              countries={countries}
              setCurrentStep={setCurrentStep}
              productItems={productItems}
              setAuthToken={setAuthToken}
            />
          );
        }
        case FormStep.CONFIRM: {
          return (
            <FormOTP
              authToken={authToken}
              cartItem={cartItem}
              setCurrentStep={setCurrentStep}
            />
          );
        }
        case FormStep.PAYMENT: {
          return <></>;
        }
      }
    }
  }, [
    auth,
    countries,
    currentStep,
    productItems,
    setCurrentStep,
    authToken,
    cartItem,
  ]);

  return (
    <Container fluid="xl" className="px-0">
      <Row className="gy-3">
        <Col xs={12}>
          <WizardSteps currentStep={currentStep} />
        </Col>
        <Col>{stepForm}</Col>
      </Row>
    </Container>
  );
};

export default Wizard;
