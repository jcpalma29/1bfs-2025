import { ProductCategory } from "@/data/types/ProductCategory";
import { usePriceFormatter } from "@/hooks/usePriceFormatter";
import { monumentExtendedRegular, robotoCondensed } from "@/utils/Fonts";
import { useCallback, useMemo, useState } from "react";
import { Button, Col, Container, Form, Row, Stack } from "react-bootstrap";
import { ProductModel } from "../models/ProductModel";
import { DraftJsRenderer } from "@/utils/DraftJsRenderer";
import Link from "next/link";
import { useRouter } from "next/router";

interface Props {
  productCategory: ProductCategory;
}

const ProductCategoryCard = ({ productCategory }: Props) => {
  const [total] = useState<number>(750);
  const router = useRouter();

  const bookNow = (pc: ProductCategory) => {
    router.push(`/tickets/${pc.code}`);
  };

  const renderSingleProduct = useCallback((product?: ProductModel) => {
    return product ? (
      <Container key={product?.code} fluid className="px-0">
        <Row className="product align-content-center">
          <Col>
            <div className="single">
              <h5
                className={`${monumentExtendedRegular.className} text-center mb-3`}
              >
                {product?.name}
              </h5>
              <div className="d-flex flex-row justify-content-center align-items-baseline">
                <h5
                  className={`${robotoCondensed.className} currency fw-bold me-1`}
                >
                  AED
                </h5>
                <h1 className="mb-0">
                  {product?.price
                    ? usePriceFormatter(product?.price.toString())
                    : 0}
                </h1>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    ) : null;
  }, []);

  const renderMultipleProduct = useCallback((products?: ProductModel[]) => {
    return (
      <Container>
        <Row className="product d-flex flex-column flex-grow-1">
          {products &&
            products?.map((product: ProductModel, idx) => {
              return (
                <Col key={idx} className="multiple align-content-center">
                  <Row className="align-items-center h-100 px-3">
                    <Col className="px-0">
                      <h1
                        className={`${monumentExtendedRegular.className} name mb-0`}
                      >
                        {product.name}
                      </h1>
                    </Col>
                    <Col xs={4} className="px-0 me-1">
                      <div className="d-flex flex-row justify-content-end align-items-baseline">
                        <span
                          className={`${robotoCondensed.className} currency fw-bold me-1 mb-0`}
                        >
                          AED
                        </span>
                        <h5 className="mb-0">
                          {product?.price
                            ? usePriceFormatter(product?.price?.toString())
                            : 0}
                        </h5>
                      </div>
                    </Col>
                    <Col xs={1} className="px-0">
                      <div
                        className="form-check checkbox-access p-0 d-flex justify-content-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="checkbox"
                          value={[product.code]}
                          className="custom-checkbox-as-radio align-self-center"
                          id={`product`}
                        />
                      </div>
                    </Col>
                  </Row>
                </Col>
              );
            })}
        </Row>
      </Container>
    );
  }, []);

  const renderItems = useCallback(
    (products?: ProductModel[]): JSX.Element[] | JSX.Element | null => {
      if (products)
        if (products.length > 1)
          return renderMultipleProduct(productCategory?.products);
        else return renderSingleProduct(products[0]);
      return null;
    },
    []
  );

  return (
    <Container className="px-0 category-container d-flex flex-column">
      <Row>
        <Col>
          <div className="category-header-container m-2">
            <div className="category-title-container text-center py-3 mt-4">
              <h1 className={`${monumentExtendedRegular.className} fs-5`}>
                {productCategory?.products &&
                  productCategory?.products.length > 1 && (
                    <>
                      CHOOSE YOUR <br />
                    </>
                  )}
                {productCategory?.name}
              </h1>
            </div>
          </div>
        </Col>
      </Row>
      <Row className="d-flex flex-grow-1 mb-2">
        <Col>
          <Stack dir="vertical" className="category-body mx-2 h-100">
            <Col>{renderItems(productCategory?.products)}</Col>
            <Col className="p-3">
              <DraftJsRenderer>{productCategory?.instructions}</DraftJsRenderer>
            </Col>
            {productCategory?.products &&
              productCategory?.products.length > 1 &&
              total > 0 && (
                <Col>
                  <div className="d-flex flex-row justify-content-center align-items-baseline">
                    <span
                      className={`${robotoCondensed.className} currency fw-bold me-1 mb-0`}
                    >
                      AED
                    </span>
                    <h1 className="mb-0">
                      {usePriceFormatter(total.toString())}
                    </h1>
                  </div>
                </Col>
              )}
            <Col className="text-center py-3 align-content-end">
              <Button
                type="button"
                onClick={() => bookNow(productCategory)}
                className="btn-booking-ticket"
              >
                BOOK YOUR TICKET
              </Button>
            </Col>
          </Stack>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductCategoryCard;
