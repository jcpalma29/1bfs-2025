import { Layout } from "@/components/Layout";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import { Col, Container, Row } from "react-bootstrap";
import { DefaulLayoutData, DefaulLayoutDataProps } from "@/data";
import { ProductCategory } from "@/data/types/ProductCategory";
import { GetProductsGroupByCategory } from "@/data/api/Products";
import { monumentExtendedBold } from "@/utils/Fonts";
import ProductCategoryCard from "@/components/cards/ProductCategoryCard";
import { useMemo } from "react";

interface PageProps {
  appData?: DefaulLayoutDataProps;
  productCategories?: ProductCategory[];
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData();
    const productCategories = await GetProductsGroupByCategory();
    return { props: { appData, productCategories } };
  } catch (er) {
    return {};
  }
};

const Tickets = ({ appData, productCategories }: PageProps) => {
  const handleClickEvent = (data: string | undefined) => {
    console.log("booking:", data);
  };

  const renderProductCategory = useMemo(() => {
    return productCategories?.map((data, idx) => (
      <Col key={idx} lg={4} sm={6} xs={12} className="align-content-stretch">
        <ProductCategoryCard
          productCategory={data}
          onClickBooking={handleClickEvent}
        />
      </Col>
    ));
  }, []);
  return (
    <main className="bg-linear">
      <Layout appData={appData}>
        <Container fluid="xl" className="mb-5 pb-5">
          <Row>
            <Col>
              <NavHeader />
            </Col>
          </Row>
          <Row>
            <Col>
              <h1
                className={`text-white text-center ls-3 p-3 my-5 ${monumentExtendedBold.className}`}
              >
                CHOOSE YOUR TICKET
              </h1>
            </Col>
          </Row>
          <Row>
            <Col>
              <Container fluid="xl">
                <Row className="align-content-stretch gx-3 gy-3">
                  {renderProductCategory}
                </Row>
              </Container>
            </Col>
          </Row>
        </Container>
      </Layout>
    </main>
  );
};

export default Tickets;
