import { Col, Container, Row } from "react-bootstrap";
import FormRegister from "./FormRegister";
import WizardSteps from "./WizardSteps";
import { Country } from "@/data/types/Country";

interface SectionProps {
  countries: Country[];
}

const Wizard = ({ countries }: SectionProps) => {
  return (
    <Container fluid="xl" className="px-0">
      <Row className="gy-3">
        <Col xs={12}>
          <WizardSteps />
        </Col>
        <Col>
          <FormRegister countries={countries} />
        </Col>
      </Row>
    </Container>
  );
};

export default Wizard;
