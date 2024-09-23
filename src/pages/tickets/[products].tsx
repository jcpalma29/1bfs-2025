import { Layout } from "@/components/Layout";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import { DefaulLayoutData, DefaulLayoutDataProps } from "@/data";
import { GetProductsByCodes } from "@/data/api/Products";
import { ProductModel } from "@/data/types/Product";
import { usePriceFormatter } from "@/hooks/usePriceFormatter";
import { robotoCondensed, robotoCondensedBold } from "@/utils/Fonts";
import _ from "lodash";
import { GetServerSideProps } from "next";
import { useMemo, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";

interface PageProps {
  appData?: DefaulLayoutDataProps;
  productsBooked: ProductModel[];
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (
  context
) => {
  try {
    const appData = await DefaulLayoutData();
    let productsBooked: ProductModel[] = [];
    const { products } = context.query;
    if (products) {
      const items = (products as string).split(",");
      const itemCodes: string[] = [];
      items.map((p) => itemCodes.push(p.split("-")[0]));
      productsBooked = await GetProductsByCodes(itemCodes);
    }
    return { props: { appData, productsBooked } };
  } catch (error) {
    return { props: { productsBooked: [] } };
  }
};

const BookingPage = ({ appData, productsBooked }: PageProps) => {
  const [total] = useState<number>(_.sumBy(productsBooked, "price"));

  const renderCartItems = useMemo(() => {
    return productsBooked.map((product, idx) => {
      return (
        <Col key={idx}>
          <h5 className={`${robotoCondensedBold.className}`}>{product.name}</h5>
          <p className={`${robotoCondensed.className} fs-12px`}>
            {product?.description}
          </p>
          <div className="d-flex flex-row justify-content-between">
            <div>Action</div>
            <div>Item Price</div>
          </div>
        </Col>
      );
    });
  }, [productsBooked]);

  return (
    <main className="bg-linear">
      <Layout appData={appData}>
        <Container fluid="xl" className="mb-5 pb-5">
          <Row>
            <Col>
              <NavHeader />
            </Col>
          </Row>
          <Row className="my-5">
            <Col md={4}>
              <Container className="cart py-3">
                <Row>
                  <Col className="d-flex flex-row justify-content-between align-content-baseline cart-total">
                    <h3 className={`${robotoCondensedBold.className}`}>
                      TOTAL
                    </h3>
                    <div className="d-flex flex-row align-items-center">
                      <span className="me-1">AED</span>
                      <h3>{usePriceFormatter(total.toString())}</h3>
                    </div>
                  </Col>
                </Row>
                <Row className="d-flex flex-column gy-4 pt-3">
                  {renderCartItems}
                </Row>
              </Container>
            </Col>
            <Col></Col>
          </Row>
        </Container>
      </Layout>
    </main>
  );
};

export default BookingPage;
