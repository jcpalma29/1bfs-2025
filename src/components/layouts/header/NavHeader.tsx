import Image from "next/image";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Container, Navbar } from "react-bootstrap";

export interface NavHeaderItemsProps {
  title: string;
  to: string;
  type: string;
}

interface NavHeaderProps {
  items?: NavHeaderItemsProps[];
}
export const NavHeader = ({ items }: NavHeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 2); // Adjust the scroll position as needed
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // const handleRedirect = useCallback(
  //   (value?: string) => {
  //     switch (value) {
  //       case "home":
  //         router.push("/");
  //         break;
  //       case "booking":
  //         router.push("/booking");
  //     }
  //   },
  //   [router]
  // );

  return (
    <Navbar className=" container-fluid header-container">
      <Container>
        <Navbar.Brand href="/">
          <img
            src="/static/icons/logo.svg"
            width="25"
            height="25"
            className="logo-header"
          />
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};
