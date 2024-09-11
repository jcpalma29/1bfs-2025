import React, { useState } from "react";
import Image from "next/image";

import logo from "../../../public/logo.png";
import TextInput from "../textInput/TextInput";
import { Button } from "../button/Button";
import { KTSVG } from "../icon/KSTVG";
import fb from "../../../public/static/images/icons/socialMedia/fb.svg";
import instagram from "../../../public/static/images/icons/socialMedia/instagram.svg";
import twitter from "../../../public/static/images/icons/socialMedia/twitter.svg";
import tiktok from "../../../public/static/images/icons/socialMedia/tiktok.svg";
import linkedIn from "../../../public/static/images/icons/socialMedia/linkedIn.svg";
import youtube from "../../../public/static/images/icons/socialMedia/youtube.svg";

const Footer = () => {
  const [email, setEmail] = useState("");
  return (
    <div className="footer-wrapper absolute w-full">
      <div
        className="min-h-screen flex flex-col relative pb-20"
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-around",
        }}
      >
        <Image src={logo} alt="photo" />
        <div>
          <h2 style={{ color: "white" }}>CONTACT & FOLLOW</h2>
          <p style={{ color: "white" }}>Hello@1billionsummit.com</p>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              width: 300,
            }}
          >
            <KTSVG path={fb} />
            <KTSVG path={instagram} />
            <KTSVG path={twitter} />
            <KTSVG path={tiktok} />
            <KTSVG path={linkedIn} />
            <KTSVG path={youtube} />
          </div>
        </div>
        <div>
          <h2 style={{ color: "white" }}>STAY UP TO DATE</h2>
          <p style={{ color: "white", paddingBottom: 10, fontSize: 18 }}>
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
