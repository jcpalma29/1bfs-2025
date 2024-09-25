import { KTSVG } from "@/components/icon/KSTVG";
import logo from "@/../public/static/icons/logo.svg";
import logoBlue from "@/../public/static/icons/logo-blue.svg";
import React, { useCallback, useMemo } from "react";
import { Button, Container, Nav, Navbar, Offcanvas } from "react-bootstrap";
import Link from "next/link";
import { robotoCondensed } from "@/utils/Fonts";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { RootState } from "@/setup/redux/RootReducer";
import { useSelector } from "react-redux";
import { actions } from "@/redux/AuthRedux";

export const NavHeader = () => {
  const currentPathName = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const auth = useSelector((state: RootState) => state.auth.auth);

  const handleLogout = useCallback(() => {
    dispatch(actions.logout());
    router.push("/login");
  }, [dispatch, router]);

  const menuItems = useMemo(() => {
    return (
      <Nav className="align-items-center">
        <Nav.Link
          href="/sponsors"
          className={`${robotoCondensed.className}`}
          active={currentPathName === "/sponsors"}
        >
          Sponsors
        </Nav.Link>
        <Nav.Link
          href="/exhibitors"
          className={`${robotoCondensed.className}`}
          active={currentPathName == "/exhibitors"}
        >
          Exhibitors
        </Nav.Link>
        <Nav.Link
          href="/speakers"
          className={`${robotoCondensed.className}`}
          active={currentPathName === "/speakers"}
        >
          Apply as a Speaker
        </Nav.Link>
        <Nav.Link
          href="/1b-pitches"
          className={`${robotoCondensed.className}`}
          active={currentPathName === "/1b-pitches"}
        >
          1B Pitches
        </Nav.Link>
        <Nav.Link
          href="/faq"
          className={`${robotoCondensed.className}`}
          active={currentPathName === "/faq"}
        >
          FAQ
        </Nav.Link>
        {!auth?.token ? (
          <Nav.Link
            href="/login"
            className={`${robotoCondensed.className}`}
            active={currentPathName === "/login"}
          >
            Login
          </Nav.Link>
        ) : (
          <Nav.Link
            href="#"
            className={`${robotoCondensed.className}`}
            onClick={handleLogout}
          >
            Logout
          </Nav.Link>
        )}
        {currentPathName !== "/booking" && (
          <Nav.Link href="/booking">
            <Button className="nav-booking" size="sm">
              <span className={`${robotoCondensed.className}`}>
                BOOK YOUR TICKET
              </span>
            </Button>
          </Nav.Link>
        )}
      </Nav>
    );
  }, [auth?.token, currentPathName, handleLogout]);

  return (
    <Navbar expand="lg" className="py-3 justify-content-between">
      <Container fluid="lg">
        <Navbar.Brand>
          <Link href="/">
            <KTSVG path={logo} />
          </Link>
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="offcanvas-navbar-expand"
          className="border-0"
        />
        <Navbar.Offcanvas
          placement="end"
          aria-labelledby="offcanvas-navbar-expand"
          id="offcanvas-navbar-expand"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>
              <KTSVG path={logoBlue} />
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body className="align-self-end">
            {menuItems}
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
};
