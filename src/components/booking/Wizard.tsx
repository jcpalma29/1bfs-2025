import { Col, Container, Row } from "react-bootstrap";
import FormRegister from "./FormRegister";
import WizardSteps from "./WizardSteps";
import { Country } from "@/data/types/Country";
import { useState } from "react";

interface SectionProps {
  countries: Country[];
}

const Wizard = ({ countries }: SectionProps) => {
    const [currentStep, setCurrentStep] = useState(FormStep.REGISTER);
  return (
    <Container fluid className="px-0">
      <Row className="gy-3">
        <Col xs={12}>
          <WizardSteps currentStep={currentStep} />
        </Col>
        <Col>
          <FormRegister
            countries={countries}
            setCurrentStep={setCurrentStep}
            currentStep={currentStep}
          />
        </Col>
      </Row>
    </Container>
  );
};

export enum FormStep {
  REGISTER = "REGISTER",
  CONFIRM = "CONFIRM",
  PAYMENT = "PAYMENT",
}

export const StepOrder = [FormStep.REGISTER, FormStep.CONFIRM, FormStep.PAYMENT];


export default Wizard;
