import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { EVENT_CODE } from "@/config/env";
import { getSocialMediaLinks, postSubcriptionEmail } from "@/redux/axiosCrud";

import { Button } from "../button/Button";
import { KTSVG } from "../icon/KSTVG";
import fb from "../../../public/static/images/icons/socialMedia/fb.svg";
import instagram from "../../../public/static/images/icons/socialMedia/instagram.svg";
import twitter from "../../../public/static/images/icons/socialMedia/twitter.svg";
import tiktok from "../../../public/static/images/icons/socialMedia/tiktok.svg";
import linkedIn from "../../../public/static/images/icons/socialMedia/linkedIn.svg";
import youtube from "../../../public/static/images/icons/socialMedia/youtube.svg";
import logo from "../../../public/static/icons/logo.svg";
import { ConfigURLModel, EmailSubscriptionModel } from "../models/FooterModel";
import { useAlerts } from "../alerts/useAlerts";
import { TextInput } from "../textInput/TextInput";

const Footer = () => {
  const { push } = useAlerts();
  const [email, setEmail] = useState("");
  const [appConfigContent, setAppConfigContent] = useState<ConfigURLModel[]>();
  const checkSocialMediaLinks = useCallback(async () => {
    try {
      const { data } = await getSocialMediaLinks();
      setAppConfigContent(data);
    } catch (er) {
      console.log("er", er);
    }
  }, []);

  useEffect(() => {
    checkSocialMediaLinks();
  }, [checkSocialMediaLinks]);

  const socialLinks = useMemo(() => {
    if (appConfigContent) {
      const SocialArr = appConfigContent?.filter(
        (item) => item.code === "SOCIALLINKS"
      );

      return SocialArr[0]?.data;
    }
  }, [appConfigContent]);

  const onPressSubscribe = async () => {
    try {
      const obj: EmailSubscriptionModel = {
        email,
        eventCode: EVENT_CODE,
      };
      const res = await postSubcriptionEmail(obj);
      if (res.status === 200) {
        setEmail("");
        push({
          message: `Successfully subscribed to the newsletter`,
          variant: "success",
          timeout: 3000,
        });
      }
    } catch (e) {
      setEmail("");
      push({
        message: `Failed to subscribe to the newsletter`,
        variant: "danger",
        timeout: 3000,
      });
    }
  };

  return (
    <div className="container-fluid footer-bg row py-5 w-auto">
      <div className="container row text-center py-4">
        <div className="col-sm-4 text-start text-sm-center">
          <KTSVG path={logo} />
        </div>
        <div className="col-sm-4 py-5 py-sm-0 text-start">
          <h2 style={{ color: "white" }}>CONTACT & FOLLOW</h2>
          <span style={{ color: "white" }}>Hello@1billionsummit.com</span>
          <div className="container d-flex pt-3 ps-0">
            <div className="row">
              <div className="col-2">
                {socialLinks?.FACEBOOK_LINK ? (
                  <Link
                    href={socialLinks.FACEBOOK_LINK}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <KTSVG path={fb} />
                  </Link>
                ) : null}
              </div>
              <div className="col-2">
                {socialLinks?.INSTAGRAM_LINK ? (
                  <Link
                    href={socialLinks.INSTAGRAM_LINK}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <KTSVG path={instagram} />
                  </Link>
                ) : null}
              </div>
              <div className="col-2">
                {socialLinks?.TWITTER_LINK ? (
                  <Link
                    href={socialLinks.TWITTER_LINK}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <KTSVG path={twitter} />
                  </Link>
                ) : null}
              </div>
              <div className="col-2">
                {socialLinks?.TIKTOK_LINK ? (
                  <Link
                    href={socialLinks.TIKTOK_LINK}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <KTSVG path={tiktok} />
                  </Link>
                ) : null}
              </div>
              <div className="col-2">
                {socialLinks?.LINKEDIN_LINK ? (
                  <Link
                    href={socialLinks.LINKEDIN_LINK}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <KTSVG path={linkedIn} />
                  </Link>
                ) : null}
              </div>
              <div className="col-2">
                {socialLinks?.YOUTUBE_LINK ? (
                  <Link
                    href={socialLinks.YOUTUBE_LINK}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <KTSVG path={youtube} />
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
        <div className="col-sm-4 text-start">
          <p
            style={{
              color: "white",
              fontSize: 24,
              fontWeight: 900,
              paddingBottom: 0,
            }}
          >
            STAY UP TO DATE
          </p>
          <p style={{ color: "white", fontSize: 18 }}>
            SUBSCRIBE TO OUR NEWSLETTER
          </p>
          <div>
            <TextInput
              style={{
                borderRadius: 20,
                borderWidth: 0,
                width: 250,
                padding: 10,
                height: 35,
              }}
              value={email}
              noMargin
              placeholder="Enter your email"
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
              onClick={onPressSubscribe}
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
