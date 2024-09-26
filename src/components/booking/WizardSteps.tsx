import { robotoCondensedBold } from "@/utils/Fonts";
import { Container, Row } from "react-bootstrap";
import { KTSVG } from "../icon/KSTVG";
import { FormStep } from "@/data/types/Booking";

interface ComponentProps {
  currentStep: FormStep;
}

const WizardSteps = ({ currentStep }: ComponentProps) => {
  return (
    <Container fluid className="px-0 my-3">
      <Row className="justify-content-center">
        <div
          className={`steps text-center p-1 justify-content-center d-flex flex-column ${
            (FormStep.REGISTER === currentStep ||
              FormStep.CONFIRM === currentStep) &&
            "active"
          }`}
        >
          <div className="mb-1">
            <KTSVG
              path="/static/icons/account.svg"
              svgClassName={`${
                (FormStep.REGISTER === currentStep ||
                  FormStep.CONFIRM === currentStep) &&
                "wizard-icon-active"
              }`}
            />
          </div>
          <span className={`${robotoCondensedBold.className}`}>
            LOGIN / REGISTER
          </span>
        </div>
        <div
          className={`text-center arrow p-2 ${
            FormStep.CONFIRM === currentStep && "active"
          }`}
        />
        <div
          className={`steps text-center p-1 justify-content-center d-flex flex-column ${
            FormStep.CONFIRM === currentStep && "active"
          }`}
        >
          <div className="mb-1">
            <KTSVG
              path="/static/icons/shield-check.svg"
              svgClassName={`${
                FormStep.CONFIRM === currentStep && "wizard-icon-active"
              }`}
            />
          </div>
          <span className={`${robotoCondensedBold.className}`}>CONFIRM</span>
        </div>
        <div className="text-center arrow p-2" />
        <div
          className={`steps text-center p-1 justify-content-center d-flex flex-column ${
            FormStep.PAYMENT === currentStep ? "active" : ""
          }`}
        >
          <div className="mb-1">
            <KTSVG path="/static/icons/money.svg" />
          </div>
          <span className={`${robotoCondensedBold.className}`}>PAY</span>
        </div>
      </Row>
    </Container>
  );
};

export default WizardSteps;
