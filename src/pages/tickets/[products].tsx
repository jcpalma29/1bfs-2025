import { Layout } from "@/components/Layout";
import { NavHeader } from "@/components/layouts/header/NavHeader";
import { DefaulLayoutData, DefaulLayoutDataProps } from "@/data";
import { GetProductsByCodes } from "@/data/api/Products";
import { ProductModel } from "@/data/types/Product";
import { usePriceFormatter } from "@/hooks/usePriceFormatter";
import { robotoCondensed, robotoCondensedBold } from "@/utils/Fonts";
import _ from "lodash";
import { GetServerSideProps } from "next";
import { useCallback, useMemo, useState } from "react";
import { Button, ButtonGroup, Col, Container, Row } from "react-bootstrap";

interface PageProps {
  appData?: DefaulLayoutDataProps;
  productsBooked: ProductModel[];
}

interface CartItem {
  code: string;
  name: string;
  description?: string;
  qty: number;
  price: number | null | undefined;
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
  const [total, setTotal] = useState<number>(_.sumBy(productsBooked, "price"));
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const maxItem = 5;

  const increment = (cartItem: CartItem) => {
    const _cartItems: CartItem[] = [];
    cartItems.map((item) => {
      if (item.code === cartItem.code && item.qty <= maxItem) {
        item.qty++;
      }
      _cartItems.push(item);
    });

    setCartItems(_cartItems);
    setTotal(_.sumBy(_cartItems, (i: CartItem) => i.qty * (i?.price || 0)));
  };

  const decrement = (cartItem: CartItem) => {
    const _cartItems: CartItem[] = [];
    cartItems.map((item) => {
      if (item.code === cartItem.code && item.qty != 0) {
        item.qty--;
      }
      _cartItems.push(item);
    });

    setCartItems(_cartItems);
    setTotal(_.sumBy(_cartItems, (i: CartItem) => i.qty * (i?.price || 0)));
  };

  const renderPrice = (price: number | null | undefined) => {
    return usePriceFormatter(price ? price?.toString() : "0");
  };

  const renderItemQty = (product: CartItem) => {
    return cartItems.find((i) => i.code === product.code)?.qty;
  };

  const renderItem = useCallback((product: CartItem) => {
    return (
      <>
        <h5 className={`${robotoCondensedBold.className}`}>{product.name}</h5>
        <p className={`${robotoCondensed.className} fs-12px`}>
          {product?.description}
        </p>
        <div className="d-flex flex-row justify-content-between align-items-center">
          <div>
            <ButtonGroup className={`multi-qty`}>
              <Button
                variant="outline-dark fs-4"
                onClick={() => decrement(product)}
              >
                -
              </Button>
              <Button variant="outline-dark border-0 px-3 fs-5" disabled>
                {renderItemQty(product)}
              </Button>
              <Button
                variant="outline-dark fs-4"
                onClick={() => increment(product)}
              >
                +
              </Button>
            </ButtonGroup>
          </div>
          <div className={`fs-3`}>
            {renderPrice((product?.price || 0) * product.qty)}
          </div>
        </div>
      </>
    );
  }, []);

  const renderCartItems = useMemo(() => {
    return productsBooked.map((product, idx) => {
      const cartItem: CartItem = {
        code: product.code,
        name: product.name,
        description: product?.description,
        qty: 1,
        price: product.price,
      };

      const _cartItems = cartItems;
      _cartItems.push(cartItem);
      setCartItems(_cartItems);

      return <Col key={idx}>{renderItem(cartItem)}</Col>;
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
