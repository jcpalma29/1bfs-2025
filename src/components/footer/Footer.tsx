import React, {useMemo, useState} from 'react'
import Link from 'next/link'
import {EVENT_CODE} from '@/config/env'
import {postSubcriptionEmail} from '@/redux/axiosCrud'
// import gsap from "gsap";
import {KTSVG} from '../icon/KSTVG'
import {EmailSubscriptionModel} from '../models/FooterModel'
import {useAlerts} from '../alerts/useAlerts'
import {TextInput} from '../textInput/TextInput'
import {Col, Container, Row, Spinner, Stack, Button} from 'react-bootstrap'
import {robotoCondensed, monumentExtendedRegular} from '@/utils/Fonts'
import {DefaulLayoutDataProps} from '@/data'
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import useIsomorphicLayoutEffect from "@/hooks/useIsomorphicLayoutEffect";

interface FooterProps {
  appData?: DefaulLayoutDataProps
}

const Footer = ({appData}: FooterProps) => {
  // gsap.registerPlugin(ScrollTrigger);
  const {push} = useAlerts()
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  // const [footerContainerRef, setFooterContainerRef] =
  //   useState<HTMLElement | null>(null);
  const DateYear = useMemo((): string => {
    return new Date().getFullYear().toString()
  }, [])

  // useIsomorphicLayoutEffect(() => {
  //   const timeline = gsap
  //     .timeline({
  //       scrollTrigger: {
  //         trigger: footerContainerRef,
  //         // start: "top-=10px bottom-=100px",
  //         // end: "top+=10px bottom-=100px",
  //         start: "top bottom-=300px",
  //         end: "center bottom",
  //         scrub: true,
  //       },
  //     })
  //     .fromTo(
  //       ".footer-bg",
  //       {
  //         y: "-100",
  //         opacity: 0,
  //         transition: "all 1s",
  //         delay: 2,
  //       },
  //       {
  //         y: "0",
  //         opacity: 1,
  //         transition: "all 1s",
  //         delay: 2,
  //       }
  //     )
  //     .fromTo(
  //       ".footer-container",
  //       {
  //         y: "100",
  //         opacity: 0,
  //         transition: "all 2s",
  //         duration: 2,
  //         // autoAlpha: 0,
  //       },
  //       {
  //         y: "0",
  //         opacity: 1,
  //         // autoAlpha: 1,
  //         transition: "all 2s",
  //         duration: 2,
  //       }
  //     );

  //   return () => {
  //     timeline.kill();
  //   };
  // }, [footerContainerRef]);

  const onPressSubscribe = async () => {
    try {
      setIsLoading(true)
      const obj: EmailSubscriptionModel = {
        email,
        eventCode: EVENT_CODE,
      }
      const res = await postSubcriptionEmail(obj)
      if (res.status === 200) {
        setEmail('')
        setIsLoading(false)
        push({
          message: `Successfully subscribed to the newsletter`,
          variant: 'success',
          timeout: 3000,
        })
      }
    } catch (e) {
      setIsLoading(false)
      setEmail('')
      push({
        message: `Failed to subscribe to the newsletter`,
        variant: 'danger',
        timeout: 3000,
      })
    }
  }
  const validateEmail = useMemo(() => {
    if (
      String(email)
        .toLowerCase()
        .match(
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        )
    ) {
      return false
    }
    return true
  }, [email])

  return (
    <Container fluid className='footer-bg'>
      <Row>
        <Col>
          <Container className='mb-3 footer-container'>
            <Row className={`pt-5 text-center`}>
              <Col xs={12} sm={12} lg={8} className='mb-5'>
                <Container className='h-100'>
                  <Row className='h-100'>
                    <Col xs={12} sm={12} md={6} className='mb-5'>
                      <Link aria-label='1 Billion Followers Summit' href='/'>
                        <KTSVG path='/static/icons/logo.svg' svgClassName='w-150px' />
                      </Link>
                    </Col>
                    <Col xs={12} sm={12} md={6}>
                      <h5 className={`text-white fs-18px ${monumentExtendedRegular.className}`}>
                        CONTACT & FOLLOW
                      </h5>
                      <div>
                        <Link
                          href='mailto:Hello@1billionsummit.com'
                          className={`text-white text-decoration-none ${robotoCondensed.className}`}
                          aria-label='Hello@1billionsummit.com'
                        >
                          Hello@1billionsummit.com
                        </Link>
                      </div>
                      <Stack direction='horizontal' gap={3} className='justify-content-center my-3'>
                        {appData?.config?.FACEBOOK_LINK && (
                          <Link
                            href={appData?.config.FACEBOOK_LINK}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit Facebook Profile'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/fb.svg' />
                          </Link>
                        )}

                        {appData?.config?.INSTAGRAM_LINK && (
                          <Link
                            href={appData?.config.INSTAGRAM_LINK}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit Instagram Profile'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/instagram.svg' />
                          </Link>
                        )}

                        {appData?.config?.TWITTER_LINK && (
                          <Link
                            href={appData?.config.TWITTER_LINK}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit Twitter Profile'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/twitter.svg' />
                          </Link>
                        )}

                        {appData?.config?.TIKTOK_LINK && (
                          <Link
                            href={appData?.config.TIKTOK_LINK}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit Tiktok Profile'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/tiktok.svg' />
                          </Link>
                        )}

                        {appData?.config?.LINKEDIN_LINK && (
                          <Link
                            href={appData?.config.LINKEDIN_LINK}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit LinkedIn Profile'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/linkedIn.svg' />
                          </Link>
                        )}

                        {appData?.config?.YOUTUBE_LINK && (
                          <Link
                            href={appData?.config.YOUTUBE_LINK}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit YouTube Channel'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/youtube.svg' />
                          </Link>
                        )}
                      </Stack>
                      <Link
                        href='https://solaax.com'
                        target='_blank'
                        className='d-block'
                        aria-label='SolaaX - Event Platform Solution an Experience to Remember'
                      >
                        <KTSVG path='/static/icons/solaax.svg' svgClassName='w-100px' />
                      </Link>
                    </Col>
                  </Row>
                </Container>
              </Col>

              <Col xs={12} sm={12} lg={4} className='mb-5'>
                <h5 className={`text-white fs-18px ${monumentExtendedRegular.className}`}>
                  STAY UP TO DATE
                </h5>
                <p className={`text-white ${robotoCondensed.className}`}>
                  SUBSCRIBE TO OUR NEWSLETTER
                </p>
                <Stack direction='vertical' gap={2} className='align-items-center'>
                  <TextInput
                    style={{
                      borderRadius: 25,
                      width: 290,
                      height: 40,
                    }}
                    className={`${robotoCondensed.className}`}
                    inputClassName='px-4 py-2 border-0'
                    value={email}
                    noMargin
                    placeholder='Enter your email'
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                  <Button
                    style={{
                      borderRadius: 25,
                      borderColor: 'white',
                      backgroundColor: 'transparent',
                      height: 40,
                      width: 290,
                    }}
                    className={`${monumentExtendedRegular.className} text-white`}
                    onClick={onPressSubscribe}
                    disabled={validateEmail}
                    aria-label='Subcribe to 1 Billion Newsletter'
                  >
                    {isLoading && (
                      <span className='pe-1'>
                        <Spinner animation='border' size='sm' />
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
        <Col className='px-0'>
          <p
            className={`text-center text-white copyright pt-3 ${monumentExtendedRegular.className}`}
          >
            &copy; {DateYear} - 1 BILLION FOLLOWERS SUMMIT
          </p>
        </Col>
      </Row>
    </Container>
  )
}

export default Footer
