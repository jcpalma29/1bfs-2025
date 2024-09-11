import React from "react";
import Image from "next/image";

import styles from "./Footer.module.css";
import logo from "../../../public/logo.png";
import icon from "../../../public/fb.png";
import TextInput from "../textInput/TextInput";
import { Button } from "../button/Button";

const Footer = () => {
  return (
    <div
      className={styles.footerContainer}
      style={{
        height: 400,
        background: "#215f4a",
        alignContent: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-around",
        }}
      >
        <Image src={logo} alt="photo" />
        <div>
          <h2 style={{ color: "white", paddingBottom: 20 }}>
            CONTACT & FOLLOW
          </h2>
          <p style={{ color: "white", paddingBottom: 20 }}>
            Hello@1billionsummit.com
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              width: 300,
            }}
          >
            <Image src={icon} alt="photo" style={{ height: 40, width: 40 }} />
            <Image src={icon} alt="photo" style={{ height: 40, width: 40 }} />
            <Image src={icon} alt="photo" style={{ height: 40, width: 40 }} />
            <Image src={icon} alt="photo" style={{ height: 40, width: 40 }} />
            <Image src={icon} alt="photo" style={{ height: 40, width: 40 }} />
            <Image src={icon} alt="photo" style={{ height: 40, width: 40 }} />
          </div>
        </div>
        <div>
          <h2 style={{ color: "white", paddingBottom: 10 }}>STAY UP TO DATE</h2>
          <p style={{ color: "white", paddingBottom: 30, fontSize: 18 }}>
            SUBSCRIBE TO OUR NEWSLETTER
          </p>
          <div>
            <TextInput
              style={{
                borderRadius: 20,
                borderWidth: 0,
                height: 35,
                width: 250,
                padding: 10,
              }}
            />
            <Button
              style={{
                marginTop: 10,
                borderRadius: 20,
                borderColor: "white",
                backgroundColor: "transparent",
                height: 35,
                width: 250,
              }}
            >
              <span style={{ color: "white", fontWeight: 900, fontSize: 19 }}>
                SUBMIT
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
