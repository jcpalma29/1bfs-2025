import { robotoCondensedBold } from "@/utils/Fonts";
import { Container, Row } from "react-bootstrap";
import { KTSVG } from "../icon/KSTVG";
import account from "../../../public/static/icons/account.svg";
import shieldCheck from "../../../public/static/icons/shield-check.svg";
import money from "../../../public/static/icons/money.svg";

const WizardSteps = () => {
  return (
    <Container fluid className="px-0 mb-3">
      <Row className="justify-content-center align-content-center">
        <div className="steps text-center p-2 active justify-content-center d-flex flex-column">
          <div className="mb-1">
            <KTSVG path={account} />
          </div>
          <span className={`${robotoCondensedBold.className}`}>
            REGISTRATION
          </span>
        </div>
        <div className="text-center arrow p-2" />
        <div className="steps text-center p-2 justify-content-center d-flex flex-column">
          <div className="mb-1">
            <KTSVG path={shieldCheck} />
          </div>
          <span className={`${robotoCondensedBold.className}`}>CONFIRM</span>
        </div>
        <div className="text-center arrow p-2" />
        <div className="steps text-center p-2 justify-content-center d-flex flex-column">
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
