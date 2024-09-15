import { KTSVG } from "@/components/icon/KSTVG";
import logo from "@/../public/static/icons/logo.svg";
import React from "react";
import { Col, Container, Nav, Navbar, Row, Stack } from "react-bootstrap";
import Link from "next/link";
import {
  monumentExtendedBold,
  monumentExtendedRegular,
  robotoCondensed,
} from "@/utils/Fonts";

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
          <Navbar expand="xl" className="py-3 justify-content-between">
            <Navbar.Brand>
              <Link href="/">
                <KTSVG path={logo} />
              </Link>
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Stack direction="horizontal" gap={3}>
                  <Nav.Link
                    href="https://1bfs.typeform.com/to/HR2dQTLJ?typeform-source=www.1billionsummit.com"
                    target="_blank"
                    className={`${monumentExtendedRegular.className}`}
                  >
                    Sponsors
                  </Nav.Link>
                  <Nav.Link
                    href="https://1bfs.typeform.com/to/Rt3JVYMk"
                    target="_blank"
                    className={`${monumentExtendedRegular.className}`}
                  >
                    Exhibitors
                  </Nav.Link>
                  <Nav.Link
                    href="https://1bfs.typeform.com/to/TDEan8GU"
                    target="_blank"
                    className={`${monumentExtendedRegular.className}`}
                  >
                    Speakers
                  </Nav.Link>
                  <Nav.Link
                    href="https://1bfs.typeform.com/to/UWSHJ7ZL?typeform-source=www.1billionsummit.com"
                    target="_blank"
                    className={`${monumentExtendedRegular.className}`}
                  >
                    1B Pitches
                  </Nav.Link>
                </Stack>
              </Nav>
            </Navbar.Collapse>
          </Navbar>
        </Col>
      </Row>
    </Container>
  );
};
