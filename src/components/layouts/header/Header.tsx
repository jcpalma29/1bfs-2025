import Image from "next/image";
import React from "react";

export const Header = () => {
  return (
    <div className="header-container">
      <div className="logo-container">
        <Image
          src={"/static/icons/logo.svg"}
          className="logo-header"
          width={25}
          height={25}
          alt="1Billion"
        />
      </div>
    </div>
  );
};
