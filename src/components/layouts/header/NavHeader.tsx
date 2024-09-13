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
    <Navbar className="container-fluid header-container px-5">
      <Container className="px-0 mx-5 ">
        <Navbar.Brand href="/">
          <Image
            src="/static/icons/logo.svg"
            width="25"
            height="25"
            className="logo-header"
            alt="1Billion"
          />
        </Navbar.Brand>
      </Container>
    </Navbar>
  );
};
