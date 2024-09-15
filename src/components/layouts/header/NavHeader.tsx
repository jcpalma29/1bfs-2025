import { KTSVG } from "@/components/icon/KSTVG";
import logo from "@/../public/static/icons/logo.svg";
import logoBlue from "@/../public/static/icons/logo-blue.svg";
import React, { useState } from "react";
import {
  Col,
  Container,
  Nav,
  Navbar,
  Offcanvas,
  Row,
  Stack,
} from "react-bootstrap";
import Link from "next/link";
import { monumentExtendedBold, monumentExtendedRegular } from "@/utils/Fonts";

export interface NavHeaderItemsProps {
  title: string;
  to: string;
  type: string;
}

interface NavHeaderProps {
  items?: NavHeaderItemsProps[];
}
export const NavHeader = ({}: NavHeaderProps) => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Offcanvas placement="end" show={show} onHide={handleClose}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            <KTSVG path={logoBlue} />
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Stack direction="vertical" gap={5} className="col-md-5 mt-5 mx-auto">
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
        </Offcanvas.Body>
      </Offcanvas>
      <Container fluid="xl">
        <Row>
          <Col>
            <Navbar expand="lg" className="py-3 justify-content-between">
              <Navbar.Brand>
                <Link href="/">
                  <KTSVG path={logo} />
                </Link>
              </Navbar.Brand>
              <Navbar.Toggle
                aria-controls="basic-navbar-nav"
                onClick={handleShow}
                className="border-0"
              />
              <Navbar className="hide-data-toggle">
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
              </Navbar>
            </Navbar>
          </Col>
        </Row>
      </Container>
    </>
  );
};
