import { robotoCondensedBold } from "@/utils/Fonts";
import { Container, Row } from "react-bootstrap";
import { KTSVG } from "../icon/KSTVG";
import account from "../../../public/static/icons/account.svg";
import shieldCheck from "../../../public/static/icons/shield-check.svg";
import money from "../../../public/static/icons/money.svg";

const WizardSteps = () => {
  return (
    <Container fluid className="px-0 my-3">
      <Row className="justify-content-center">
        <div className="steps text-center active px-0 justify-content-center d-flex flex-column">
          <div className="mb-1">
            <KTSVG path={account} />
          </div>
          <span className={`${robotoCondensedBold.className}`}>REGISTER</span>
        </div>
        <div className="text-center arrow p-1" />
        <div className="steps text-center px-0 justify-content-center d-flex flex-column">
          <div className="mb-1">
            <KTSVG path={shieldCheck} />
          </div>
          <span className={`${robotoCondensedBold.className}`}>CONFIRM</span>
        </div>
        <div className="text-center arrow p-1" />
        <div className="steps text-center px-0 justify-content-center d-flex flex-column">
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
