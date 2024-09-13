import Image from "next/image";
import React, { useEffect, useState } from "react";
import Link from "next/link";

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
    <div className="container-fluid header-container">
      <div className="container ">
        <div className="row gx-2 ">
          <div className="col-12 ">
            <nav
              className={`navbar navbar-expand-lg  
        navbar-light overflowy-auto fixed-top py-3   ${
          isScrolled ? "scrolled" : "initial"
        }`}
            >
              <Link className="navbar-brand px-5" href="/">
                <Image
                  src={"/static/icons/logo.svg"}
                  className={`${"logo-header"}`}
                  width={25}
                  height={25}
                  alt="1Billion"
                />
              </Link>

              <button
                style={{ marginRight: 40, border: "none" }}
                className="navbar-toggler mb-0 box-shadow-none outline-none border-none "
                type="button"
                data-toggle="collapse"
                data-target="#navbarResponsive"
                aria-controls="navbarResponsive"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon box-shadow-none outline-none ml-4 border-none"></span>
              </button>

              <div
                className="collapse navbar-collapse col-3 gap-3 gap-md-3 gap-lg-4 px-3"
                id="navbarResponsive"
              >
                {items &&
                  items?.length > 0 &&
                  items.map((item, idx) => {
                    return (
                      <ul key={idx} className="navbar-nav ml-auto">
                        <li className="nav-item active">
                          <Link className="nav-link text-white" href="/">
                            {item?.title}
                          </Link>
                        </li>
                      </ul>
                    );
                  })}

                <ul className="navbar-nav ml-auto px-5">
                  <li className="nav-item active">
                    <Link
                      className={"nav-book-button w-auto text-decoration-none"}
                      href="/booking"
                    >
                      Book your Ticket
                    </Link>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};
