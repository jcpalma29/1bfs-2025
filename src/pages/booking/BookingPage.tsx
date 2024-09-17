import React, {
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DraftJsRenderer } from "@/utils/DraftJsRenderer";
import clsx from "clsx";
import { Button } from "@/components/button/Button";
import { useSelector } from "react-redux";
import { RootState } from "@/setup/redux/Store";
import { useDispatch } from "react-redux";
import { actions } from "@/redux/BookingRedux";
import { ProductModelCreate } from "@/components/models/BookingModel";
import { FormStep } from "./BookingWizard.tsx/BookingWizard";
import { FormikContextType } from "formik";
import { BookingWizardProductInfoValues } from "./BookingWizard.tsx/steps/BookingWizardProductInfo";
import { ProductModel } from "@/components/models/ProductModel";
import { ProductCategoryModel } from "@/components/models/ProductCategoryModel";
import { Col, Container, Row, Spinner } from "react-bootstrap";
import { monumentExtendedBold, monumentExtendedRegular } from "@/utils/Fonts";
import Link from "next/link";

export interface BookingPageProps<T extends BookingWizardProductInfoValues> {
  setCurrentStep: (value: SetStateAction<FormStep>) => void;
  formik: FormikContextType<T>;
  // setIsSubmit: (data: boolean) => void
}

const BookingPage = <T extends BookingWizardProductInfoValues>({
  setCurrentStep,
  formik,
}: BookingPageProps<T>) => {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [price, setPrice] = useState(0);
  const dispatch = useDispatch();
  const productCategories = useSelector(
    (state: RootState) => state.booking.productCategories
  );

  useEffect(() => {
    if (!productCategories) {
      dispatch(actions.getProductCategories());
    } else {
      setSelectedProducts([]);
      if (productCategories.length) {
        const found = productCategories.find(
          (category: ProductCategoryModel) => category.name === "TRACK ACCESS"
        );
        if (found && found.products.length) {
          handleProductSelection(found.products[0].code);
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, productCategories]);

  // useEffect(productCategories, () => {
  //   if (productCategories.length) {
  //     const found = productCategories.find(
  //       (category: ProductCategoryModel) => category.name === "TRACK ACCESS"
  //     );
  //     if (found && found.products.length) {
  //       handleProductSelection(found.products[0].code);
  //     }
  //   }
  // });

  const handleBookTicket = useCallback(
    (isMultipleProducts: boolean, productCategoryCode?: string) => {
      const bookTicket = async () => {
        try {
          let productsPayload: ProductModelCreate[] = [];

          if (isMultipleProducts) {
            const selectedProductsInCategories = productCategories.flatMap(
              (category: ProductCategoryModel) =>
                category.products.filter((product: ProductModel) =>
                  selectedProducts.includes(product.code)
                )
            );

            productsPayload = selectedProductsInCategories.map(
              (product: ProductModel) => ({
                code: product.code,
                qty: 1,
              })
            );
          } else {
            if (productCategoryCode) {
              const category = productCategories.find(
                (category: ProductCategoryModel) =>
                  category.code === productCategoryCode
              );

              if (category && category.products.length === 1) {
                const singleProduct = category.products[0];
                productsPayload.push({
                  code: singleProduct.code,
                  qty: 1,
                });
              }
            }
          }

          formik.setFieldValue("products", productsPayload);

          // setCurrentStep(FormStep.LOGIN);
          setCurrentStep(FormStep.SIGNUP);
        } catch (error) {
          console.error("Error creating booking:", error);
        }
      };

      bookTicket();
    },
    [formik, productCategories, selectedProducts, setCurrentStep]
  );

  const calculateTotalForTrackAccess = (selectedProductCodes: string[]) => {
    if (!productCategories) return 0;

    const trackAccessCategory = productCategories.find(
      (category: ProductCategoryModel) => category.name === "TRACK ACCESS"
    );

    if (!trackAccessCategory) return 0;

    const total = trackAccessCategory.products
      .filter((product: ProductModel) =>
        selectedProductCodes.includes(product.code)
      )
      .reduce((sum: any, product: any) => sum + product.price, 0);

    return total;
  };

  const handleProductSelection = (productCode: string) => {
    setSelectedProducts((prevSelected) => {
      if (prevSelected.includes(productCode)) {
        const updatedSelected = prevSelected.filter(
          (code) => code !== productCode
        );
        const newPrice = calculateTotalForTrackAccess(updatedSelected);
        setPrice(newPrice);
        return updatedSelected;
      } else if (prevSelected.length < 2) {
        const updatedSelected = [...prevSelected, productCode];
        const newPrice = calculateTotalForTrackAccess(updatedSelected);
        setPrice(newPrice);
        return updatedSelected;
      } else {
        return prevSelected;
      }
    });
  };

  const totalAmountTrackAccess = useMemo(() => {
    if (price > 0) {
      return (
        <div>
          <div className="d-flex flex-row justify-content-center align-items-end ">
            <h6 className={`${monumentExtendedRegular.className}`}>AED</h6>
            <h2 className="ps-1 fs-40px mb-0">{price}</h2>
          </div>
        </div>
      );
    }
    return null;
  }, [price]);

  if (!productCategories || productCategories.length === 0) {
    return (
      <Container
        fluid="xl"
        className="justify-content-center align-items-center flex-grow-1 d-flex mh-85vh"
      >
        <Row>
          <Col>
            <Spinner variant="primary" animation="border" />
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <>
      <Container>
        <Row className="text-center">
          <h1
            className={`text-white pb-3 mb-5 ${monumentExtendedBold.className}`}
          >
            CHOOSE YOUR TICKET
          </h1>
        </Row>
        <Row>
          {productCategories &&
            productCategories.length > 0 &&
            productCategories
              .sort((a: any, b: any) => a.order - b.order)
              .map((category: ProductCategoryModel) => (
                <Col key={category.code} className="mb-5">
                  <Container className="CardContainer text-center booking-page-white d-flex flex-column">
                    <Row className="track-access">
                      {category.name === "TRACK ACCESS" ? (
                        <>
                          <h4
                            className={`pt-4 pb-4 ${monumentExtendedRegular.className}`}
                          >
                            CHOOSE YOUR <br />
                            TRACK ACCESS
                          </h4>
                        </>
                      ) : (
                        <>
                          <h4
                            className={`pt-4 pb-4 ${monumentExtendedRegular.className}`}
                          >
                            {category.name}
                          </h4>
                        </>
                      )}
                    </Row>
                    <Container className="ticket-card-copy px-0 flex-grow-1">
                      <Row className="card-inner-details">
                        <Row className="ticket-price">
                          {category.products
                            .sort((a, b) => a.order - b.order)
                            .map((product) => (
                              <div
                                key={`${category.code}${product.code}`}
                                className="ticket-price-detail"
                              >
                                {category.products.length > 1 ? (
                                  <div
                                    key={product.code}
                                    onClick={() =>
                                      handleProductSelection(product.code)
                                    }
                                    style={{
                                      cursor:
                                        selectedProducts.length < 2
                                          ? "pointer"
                                          : "default",
                                    }}
                                  >
                                    <div
                                      className="d-flex flex-row justify-content-between align-items-center"
                                      style={{
                                        borderBottom: "1px solid black",
                                      }}
                                    >
                                      <p
                                        className={`ps-2 pt-8 mb-0 ${monumentExtendedRegular.className}`}
                                      >
                                        {product.name.toUpperCase()}
                                      </p>

                                      <div className="d-flex flex-grow-1 justify-content-end align-items-center py-2">
                                        <h6
                                          className={`me-1 mb-0  ${monumentExtendedRegular.className}`}
                                        >
                                          AED
                                        </h6>
                                        <h3 className="mb-0 me-2">
                                          {product.price}
                                        </h3>
                                      </div>
                                      <div
                                        className="form-check checkbox-access pe-3 ps-1"
                                        onClick={(e) => e.stopPropagation()}
                                      >
                                        <input
                                          type="checkbox"
                                          className="custom-checkbox-as-radio"
                                          id={`product-${product.code}`}
                                          checked={selectedProducts.includes(
                                            product.code
                                          )}
                                          disabled={
                                            selectedProducts.length === 2 &&
                                            !selectedProducts.includes(
                                              product.code
                                            )
                                          }
                                          onChange={() =>
                                            handleProductSelection(product.code)
                                          }
                                        />
                                      </div>
                                    </div>
                                  </div>
                                ) : (
                                  <div key={category?.code}>
                                    {category.products
                                      .sort((a, b) => a.order - b.order)
                                      .map((product) => (
                                        <div key={product.code}>
                                          <h5
                                            className={`pt-2 fs-20px my-3 ${monumentExtendedRegular.className}`}
                                          >
                                            {product.name}
                                          </h5>
                                          <div className="d-flex flex-row justify-content-center">
                                            <h6
                                              className={`pt-3 ${monumentExtendedRegular.className}`}
                                            >
                                              AED
                                            </h6>
                                            <h2 className="ps-1 fs-40px">
                                              {product.price}
                                            </h2>
                                          </div>
                                        </div>
                                      ))}
                                  </div>
                                )}
                              </div>
                            ))}
                        </Row>

                        <Row className="ticket-card-instructions pt-4">
                          <ul className="ticket-details-copy">
                            <DraftJsRenderer>
                              {category.instructions}
                            </DraftJsRenderer>
                          </ul>
                        </Row>
                        <Row className="booked-btn pb-3">
                          {category.products.length === 1 && (
                            <div>
                              <Link href={""}>
                                <Button
                                  id="book-ticket"
                                  size="lg"
                                  className={clsx(
                                    "text-white px-3 mb-1 ms-1 rounded-pill mb-10 border-0",
                                    category.name === "ALL ACCESS"
                                      ? "booking-btn"
                                      : "booking-btn-gold"
                                  )}
                                  onClick={() =>
                                    handleBookTicket(false, category.code)
                                  }
                                  type="button"
                                  variant="text"
                                >
                                  <span
                                    className={`${monumentExtendedRegular.className} p-3 fs-15px`}
                                  >
                                    BOOK YOUR TICKET
                                  </span>
                                </Button>
                              </Link>
                            </div>
                          )}
                          {category.products.length > 1 && (
                            <>
                              <div className="h-50px mb-3">
                                {totalAmountTrackAccess}
                              </div>
                              <div>
                                <Link href={""}>
                                  <Button
                                    id="book-ticket"
                                    size="lg"
                                    style={{
                                      cursor:
                                        selectedProducts.length === 0
                                          ? "default"
                                          : "pointer",
                                    }}
                                    className={clsx(
                                      "text-white px-3 mb-1 ms-1 rounded-pill border-0",
                                      "booking-btn-rainbow"
                                    )}
                                    onClick={() =>
                                      handleBookTicket(true, category.code)
                                    }
                                    type="button"
                                    variant="text"
                                    disabled={selectedProducts.length === 0}
                                  >
                                    <span
                                      className={`${monumentExtendedRegular.className} p-3 fs-15px`}
                                      style={{
                                        cursor:
                                          selectedProducts.length === 0
                                            ? "default"
                                            : "pointer",
                                      }}
                                    >
                                      BOOK YOUR TICKET
                                    </span>
                                  </Button>
                                </Link>
                              </div>
                            </>
                          )}
                        </Row>
                      </Row>
                    </Container>
                  </Container>
                </Col>
              ))}
        </Row>
      </Container>

      {/* <div className={`booking-page ${montserrat.className}`}>
        <div className="booking-title">
          <h1 className="fw-bold">CHOOSE YOUR TICKET</h1>
        </div>
        <div
          className={clsx("ticket-options", {
            "ticket-options-mobile": isMobile,
          })}
        >
          {productCategories &&
            productCategories.length > 0 &&
            productCategories
              .sort((a: any, b: any) => a.order - b.order)
              .map((category: ProductCategoryModel) => (
                <div key={category.code}>
                  {category.name === "TRACK ACCESS" ? (
                    <>
                      <h4 className="fw-bold">
                        CHOOSE YOUR <br />
                        TRACK ACCESS
                      </h4>
                    </>
                  ) : (
                    <>
                      <h4 className="fw-bold pt-1 pb-4">{category.name}</h4>
                    </>
                  )}

                  <div
                    className={clsx("mt-3", "ticket-card", {
                      "pt-1": category.name === "TRACK ACCESS",
                      "pt-6": category.name !== "TRACK ACCESS",
                    })}
                  >
                    <div className="ticket-price">
                      {category.products
                        .sort((a, b) => a.order - b.order)
                        .map((product) => (
                          <>
                            {category.products.length > 1 ? (
                              <>
                                <div key={product.code}>
                                  <div
                                    className="d-flex flex-row justify-content-between align-items-center"
                                    style={{
                                      borderBottom: "1px solid black",
                                    }}
                                  >
                                    <h5 className="fw-bold ps-4 pt-8">
                                      {product.name.toUpperCase()}
                                    </h5>

                                    <div className="d-flex flex-grow-1 justify-content-end align-items-center py-2">
                                      <h6 className="mb-2 me-1">AED</h6>
                                      <h3 className="mb-0 me-2">
                                        {product.price}
                                      </h3>
                                    </div>
                                    <div className="form-check pe-3">
                                      <input
                                        type="checkbox"
                                        className="custom-checkbox-as-radio"
                                        id={`product-${product.code}`}
                                        checked={selectedProducts.includes(
                                          product.code
                                        )}
                                        onChange={() =>
                                          handleProductSelection(product.code)
                                        }
                                      />
                                    </div>
                                  </div>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="ticket-price">
                                  {category.products
                                    .sort((a, b) => a.order - b.order)
                                    .map((product) => (
                                      <div key={product.code}>
                                        <h5 className="fw-bold pt-2">
                                          {product.name}
                                        </h5>
                                        <div className="d-flex flex-row justify-content-center">
                                          <h4 className="pt-3">AED</h4>
                                          <h2 className="ps-1">
                                            {product.price}
                                          </h2>
                                        </div>
                                      </div>
                                    ))}
                                </div>
                              </>
                            )}
                          </>
                        ))}
                    </div>

                    {category.products.length === 1 && (
                      <Button
                        id="book-ticket"
                        size="sm"
                        className={clsx(
                          "text-white px-3 mb-1 ms-1 rounded-pill mb-10",
                          category.name === "ALL ACCESS"
                            ? "booking-btn"
                            : "booking-btn-gold"
                        )}
                        onClick={() => handleBookTicket(false, category.code)}
                        type="button"
                        variant="text"
                      >
                        BOOK YOUR TICKET
                      </Button>
                    )}
                    <ul className="ticket-details">
                      <DraftJsRenderer>{category.instructions}</DraftJsRenderer>
                    </ul>
                    {category.products.length > 1 && (
                      <>
                        {totalAmountTrackAccess}
                        <Button
                          id="book-ticket"
                          size="sm"
                          className={clsx(
                            "text-white fw-bolder px-3 mb-1 ms-1 rounded-pill",
                            "booking-btn-rainbow"
                          )}
                          onClick={() => handleBookTicket(true, category.code)}
                          type="button"
                          variant="text"
                          disabled={selectedProducts.length === 0}
                        >
                          BOOK YOUR TICKET
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))}
        </div>
      </div> */}
    </>
  );
};

export default BookingPage;
