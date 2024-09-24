import { Col, Container, Row } from "react-bootstrap";
import FormRegister from "./FormRegister";
import WizardSteps from "./WizardSteps";
import { Country } from "@/data/types/Country";
import { SetStateAction, useMemo, useState } from "react";
import { CartItem, FormStep } from "@/pages/tickets/[products]";
import FormOTP from "./FormOTP";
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

  const stepForm = useMemo(() => {
    switch (currentStep) {
      case FormStep.REGISTER: {
        return (
          <FormRegister
            countries={countries}
            setCurrentStep={setCurrentStep}
            currentStep={currentStep}
            productItems={productItems}
            setAuthToken={setAuthToken}
          />
        );
      }
      case FormStep.CONFIRM: {
        return <FormOTP authToken={authToken} cartItem={cartItem} />;
      }
      case FormStep.PAYMENT: {
        return <></>;
      }
    }
  }, [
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
