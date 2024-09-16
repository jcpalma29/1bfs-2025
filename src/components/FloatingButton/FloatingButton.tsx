import React, { useEffect, useState } from "react";
import Link from "next/link";

import { Button } from "../button/Button";
import { Col, Container, Row } from "react-bootstrap";
import { monumentExtendedRegular } from "@/utils/Fonts";
import styles from "./FloatingButton.module.scss";

const FloatingButton = () => {
  const [showButton, setShowButton] = useState(false);

  
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const windoscrollY = window.scrollY;
      
      const bottom =
      windowHeight + windoscrollY - document.body.offsetHeight >= 370;

      if (bottom == true) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll, true);
  }, [showButton]);

  return showButton ? (
    <Container
      className={`d-block d-sm-none position-fixed bottom-0 mb-5 ${styles.footerBookingButtonContainer}`}
    >
      <Row>
        <Col className="text-end">
          <Link href={"/booking"} className={monumentExtendedRegular.className}>
            <Button
              className={`${styles.footerBookingButton} border-0 text-white px-3 py-2`}
              size="sm"
            >
              BOOK YOUR TICKET
            </Button>
          </Link>
        </Col>
      </Row>
    </Container>
  ) : null;
};

export default FloatingButton;
