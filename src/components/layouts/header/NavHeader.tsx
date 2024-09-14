import { KTSVG } from "@/components/icon/KSTVG";
import logo from "@/../public/static/icons/logo.svg";
import React from "react";
import { Col, Container, Navbar, Row } from "react-bootstrap";
import Link from "next/link";

export interface NavHeaderItemsProps {
  title: string;
  to: string;
  type: string;
}

interface NavHeaderProps {
  items?: NavHeaderItemsProps[];
}
export const NavHeader = ({}: NavHeaderProps) => {
  return (
    <Container fluid="xl">
      <Row>
        <Col>
          <Navbar expand="xl" className="py-3">
            <Navbar.Brand>
              <Link href="/">
                <KTSVG path={logo} />
              </Link>
            </Navbar.Brand>
          </Navbar>
        </Col>
      </Row>
    </Container>
  );
};
