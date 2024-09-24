import { robotoCondensedBold } from "@/utils/Fonts";
import { Container, Row } from "react-bootstrap";
import { KTSVG } from "../icon/KSTVG";
import account from "../../../public/static/icons/account.svg";
import shieldCheck from "../../../public/static/icons/shield-check.svg";
import money from "../../../public/static/icons/money.svg";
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
              path={account}
              svgClassName={`${
                (FormStep.REGISTER === currentStep ||
                  FormStep.CONFIRM === currentStep) &&
                "active"
              }`}
            />
          </div>
          <span className={`${robotoCondensedBold.className}`}>REGISTER</span>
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
              path={shieldCheck}
              svgClassName={`${FormStep.CONFIRM === currentStep && "active"}`}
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
            <KTSVG path={money} />
          </div>
          <span className={`${robotoCondensedBold.className}`}>PAY</span>
        </div>
      </Row>
    </Container>
  );
};

export default WizardSteps;
