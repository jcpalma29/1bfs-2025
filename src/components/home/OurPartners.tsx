import { PUBLIC_FILE_URL } from "@/config/env";
import { Partner } from "@/data/types/Partner";
import { monumentExtendedRegular } from "@/utils/Fonts";
import Link from "next/link";
import { useMemo } from "react";
import { Image } from "react-bootstrap";
import { Col, Container, Row } from "react-bootstrap";

interface SectionProps {
  partners?: Partner[];
}
const OurPartners = ({ partners }: SectionProps) => {
  const renderPartners = useMemo(() => {
    return partners?.map((data) => (
      <Col
        key={data.code}
        className="align-content-center align-self-center text-center"
        sm={2}
        xs={3}
      >
        {data?.link ? (
          <Link href={data?.link} target="_blank">
            <Image
              alt={data?.name}
              src={`${PUBLIC_FILE_URL}/${data?.photo?.slug}?w=150&h=150`}
              fluid
            />
          </Link>
        ) : (
          <Image
            alt={data?.name}
            src={`${PUBLIC_FILE_URL}/${data?.photo?.slug}?w=150&h=150`}
            fluid
          />
        )}
      </Col>
    ));
  }, [partners]);

  return (
    <Container fluid className="px-0">
      <Row>
        <Col>
          <Container fluid="xl" className="p-4 my-5">
            <Row>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} mb-5`}>
                  OUR PARTNERS
                </h1>
              </Col>
            </Row>
            <Row className="d-flex">{renderPartners}</Row>
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export default OurPartners;
