import { KTSVG } from "@/components/icon/KSTVG";
import logo from "@/../public/static/icons/logo.svg";
import logoBlue from "@/../public/static/icons/logo-blue.svg";
import React, { useMemo, useState } from "react";
import {
  Button,
  Col,
  Container,
  Nav,
  Navbar,
  Offcanvas,
  Row,
  Stack,
} from "react-bootstrap";
import Link from "next/link";
import { monumentExtendedRegular } from "@/utils/Fonts";
import { usePathname } from "next/navigation";

export interface NavHeaderItemsProps {
  title: string;
  to: string;
  type: string;
}

interface NavHeaderProps {
  items?: NavHeaderItemsProps[];
}
export const NavHeader = ({}: NavHeaderProps) => {
  const currentPathName = usePathname();
  const [show, setShow] = useState(false);
  const pathname = usePathname();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const menuItems = useMemo(() => {
    return (
      <>
        <Nav.Link
          href="/sponsors"
          className={`${monumentExtendedRegular.className}`}
          active={currentPathName === "/sponsors"}
        >
          Sponsors
        </Nav.Link>
        <Nav.Link
          href="/exhibitors"
          className={`${monumentExtendedRegular.className}`}
          active={currentPathName == "/exhibitors"}
        >
          Exhibitors
        </Nav.Link>
        <Nav.Link
          href="/speakers"
          className={`${monumentExtendedRegular.className}`}
          active={currentPathName === "/speakers"}
        >
          Speakers
        </Nav.Link>
        <Nav.Link
          href="/1b-pitches"
          className={`${monumentExtendedRegular.className}`}
          active={currentPathName === "/1b-pitches"}
        >
          1B Pitches
        </Nav.Link>
        {pathname !== "/booking" && (
          <Nav.Link href="/booking">
            <Button
              className={`${
                show ? "home-button-header-mobile" : "home-button-header"
              } border-2 text-white`}
              size="sm"
            >
              <span className={`${monumentExtendedRegular.className}`}>
                BOOK YOUR TICKET
              </span>
            </Button>
          </Nav.Link>
        )}
      </>
    );
  }, [show, pathname, currentPathName]);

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
            {menuItems}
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
                    {menuItems}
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
