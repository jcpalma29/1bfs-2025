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
import { Col, Container, Row, Spinner, Stack } from "react-bootstrap";
import { robotoCondensed, monumentExtendedRegular } from "@/utils/Fonts";

const Footer = () => {
  const { push } = useAlerts();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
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
      setIsLoading(true);
      const obj: EmailSubscriptionModel = {
        email,
        eventCode: EVENT_CODE,
      };
      const res = await postSubcriptionEmail(obj);
      if (res.status === 200) {
        setEmail("");
        setIsLoading(false);
        push({
          message: `Successfully subscribed to the newsletter`,
          variant: "success",
          timeout: 3000,
        });
      }
    } catch (e) {
      setIsLoading(false);
      setEmail("");
      push({
        message: `Failed to subscribe to the newsletter`,
        variant: "danger",
        timeout: 3000,
      });
    }
  };

  const validateEmail = useMemo(() => {
    if (
      String(email)
        .toLowerCase()
        .match(
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        )
    ) {
      return false;
    }
    return true;
  }, [email]);

  const IsEmpty = email.length > 0;

  return (
    <Container fluid className="footer-bg">
      <Row>
        <Col>
          <Container>
            <Row className={`py-5 text-center`}>
              <Col xs={12} sm={12} lg={8} className="mb-5">
                <Container>
                  <Row>
                    <Col xs={12} sm={12} md={6} className="mb-5">
                      <KTSVG path={logo} />
                    </Col>
                    <Col xs={12} sm={12} md={6}>
                      <h5
                        className={`text-white ${monumentExtendedRegular.className}`}
                      >
                        CONTACT & FOLLOW
                      </h5>
                      <p className={`text-white ${robotoCondensed.className}`}>
                        Hello@1billionsummit.com
                      </p>
                      <Stack
                        direction="horizontal"
                        gap={{ xs: 3, sm: 1, md: 3 }}
                        className="justify-content-center"
                      >
                        {socialLinks?.FACEBOOK_LINK && (
                          <Link
                            href={socialLinks.FACEBOOK_LINK}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            <KTSVG path={fb} />
                          </Link>
                        )}

                        {socialLinks?.INSTAGRAM_LINK && (
                          <Link
                            href={socialLinks.INSTAGRAM_LINK}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            <KTSVG path={instagram} />
                          </Link>
                        )}

                        {socialLinks?.TWITTER_LINK && (
                          <Link
                            href={socialLinks.TWITTER_LINK}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            <KTSVG path={twitter} />
                          </Link>
                        )}

                        {socialLinks?.TIKTOK_LINK && (
                          <Link
                            href={socialLinks.TIKTOK_LINK}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            <KTSVG path={tiktok} />
                          </Link>
                        )}

                        {socialLinks?.LINKEDIN_LINK && (
                          <Link
                            href={socialLinks.LINKEDIN_LINK}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            <KTSVG path={linkedIn} />
                          </Link>
                        )}

                        {socialLinks?.YOUTUBE_LINK && (
                          <Link
                            href={socialLinks.YOUTUBE_LINK}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            <KTSVG path={youtube} />
                          </Link>
                        )}
                      </Stack>
                    </Col>
                  </Row>
                </Container>
              </Col>

              <Col xs={12} sm={12} lg={4} className="mb-5">
                <h5
                  className={`text-white ${monumentExtendedRegular.className}`}
                >
                  STAY UP TO DATE
                </h5>
                <p className={`text-white ${robotoCondensed.className}`}>
                  SUBSCRIBE TO OUR NEWSLETTER
                </p>
                <Stack
                  direction="vertical"
                  gap={2}
                  className="align-items-center"
                >
                  <TextInput
                    style={{
                      borderRadius: 25,
                      width: 290,
                      height: 40,
                    }}
                    className={`${robotoCondensed.className}`}
                    inputClassName="px-4 py-2 border-0"
                    value={email}
                    noMargin
                    placeholder="Enter your email"
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                  <Button
                    style={{
                      borderRadius: 25,
                      borderColor: "white",
                      backgroundColor: "transparent",
                      height: 40,
                      width: 290,
                    }}
                    className={`${monumentExtendedRegular.className} text-white`}
                    onClick={onPressSubscribe}
                    disabled={!IsEmpty || validateEmail}
                  >
                    {isLoading && (
                      <span className="pe-1">
                        <Spinner animation="border" size="sm" />
                      </span>
                    )}
                    <span>SUBMIT</span>
                  </Button>
                </Stack>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
      <Row>
        <Col>
          <Container>
            <Row>
              <Col>
                <p
                  className={`text-center d-block d-sm-none copyright pt-2 ${monumentExtendedRegular.className}`}
                >
                  &copy; 2025 - 1 BILLION FOLLOWERS SUMMIT
                </p>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export default Footer;
