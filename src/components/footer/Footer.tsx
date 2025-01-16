import React, {useEffect, useMemo, useState} from 'react'
import Link from 'next/link'
// import {EVENT_CODE} from '@/config/env'
// import {postSubcriptionEmail} from '@/redux/axiosCrud'
import {KTSVG} from '../icon/KSTVG'
// import {EmailSubscriptionModel} from '../models/FooterModel'
// import {useAlerts} from '../alerts/useAlerts'
import {Col, Container, Row, Stack} from 'react-bootstrap'
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {DefaulLayoutDataProps} from '@/data'
import {useAppSelector} from '@/setup/redux/Store'
import {RootState} from '@/setup/redux/RootReducer'
import {AuthModel} from '../models/AuthModel'

interface FooterProps {
  appData?: DefaulLayoutDataProps
  showMenu?: boolean
  isBlack?: boolean
}

const Footer = ({appData, showMenu = true, isBlack}: FooterProps) => {
  // const {push} = useAlerts()
  const auth = useAppSelector((state: RootState) => state.auth.auth)
  // const [email, setEmail] = useState('')
  // const [isLoading, setIsLoading] = useState(false)
  const [authState, setAuthState] = useState<AuthModel | undefined>(undefined)

  useEffect(() => {
    if (auth) setAuthState(auth)
  }, [setAuthState, auth])

  const DateYear = useMemo((): string => {
    return new Date().getFullYear().toString()
  }, [])

  // const onPressSubscribe = async () => {
  //   try {
  //     setIsLoading(true)
  //     const obj: EmailSubscriptionModel = {
  //       email,
  //       eventCode: EVENT_CODE,
  //     }
  //     const res = await postSubcriptionEmail(obj)
  //     if (res.status === 200) {
  //       setEmail('')
  //       setIsLoading(false)
  //       push({
  //         message: `Successfully subscribed to the newsletter`,
  //         variant: 'success',
  //         timeout: 3000,
  //       })
  //     }
  //   } catch (e) {
  //     setIsLoading(false)
  //     setEmail('')
  //     push({
  //       message: `Failed to subscribe to the newsletter`,
  //       variant: 'danger',
  //       timeout: 3000,
  //     })
  //   }
  // }
  // const validateEmail = useMemo(() => {
  //   if (
  //     String(email)
  //       .toLowerCase()
  //       .match(
  //         /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
  //       )
  //   ) {
  //     return false
  //   }
  //   return true
  // }, [email])

  return (
    <Container fluid className={`${isBlack ? 'footer-bg-blck' : 'footer-bg'}`}>
      <Row className='pt-5 mb-3'>
        <Col>
          <Container>
            <Row>
              <Col>
                {showMenu && (
                  <Row>
                    <Col
                      xs={6}
                      sm={6}
                      md={4}
                      lg={4}
                      xl={4}
                      className='d-flex flex-column p-0 text-center'
                    >
                      <Link
                        href='/speakers'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className}`}
                        aria-label='Speakers'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        SPEAKERS
                      </Link>
                      <Link
                        href='/exhibitors'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className} d-xl-none d-lg-none d-md-none d-contents`}
                        aria-label='Exhibitors'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        EXHIBITORS
                      </Link>
                      <Link
                        href='https://pitch.1billionsummit.com/'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className} d-none d-xl-block d-lg-block d-md-block`}
                        aria-label='1B Pitches'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        1B PITCHES
                      </Link>
                      <Link
                        href='/workshops'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className} `}
                        aria-label='Workshops'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        WORKSHOPS
                      </Link>
                      <Link
                        href='https://volunteers.1billionsummit.com/'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className} `}
                        aria-label='VOLUNTEERS'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        VOLUNTEERS
                      </Link>
                      {/* <Link
                      href='/sponsors'
                      className={`text-white text-decoration-none ${robotoCondensed.className}`}
                      aria-label='Sponsors'
                    >
                      SPONSORS
                    </Link> */}
                      {/* mobile: */}

                      <Link
                        href='/faq'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className} d-xl-none d-lg-none d-md-none`}
                        aria-label='Faqs'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        FAQS
                      </Link>
                    </Col>
                    <Col
                      xs={6}
                      sm={6}
                      md={4}
                      lg={4}
                      xl={4}
                      className='d-flex flex-column p-0 text-center'
                    >
                      {/* <Link
                      href='/agenda'
                      className={`text-white text-decoration-none ${robotoCondensed.className}`}
                      aria-label='Agenda'
                    >
                      AGENDA
                    </Link> */}
                      <Link
                        href='/sponsors'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className}`}
                        aria-label='Sponsors'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        SPONSORS
                      </Link>
                      <Link
                        href='/1b-awards'
                        // href='https://vote.1billionsummit.com'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className}  d-xl-none d-lg-none d-md-none`}
                        aria-label='1B Awards'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        1B AWARD
                      </Link>
                      {/* <Link
                      href='/workshops'
                      className={`text-white text-decoration-none ${robotoCondensed.className}`}
                      aria-label='Workshops'
                    >
                      WORKSHOPS
                    </Link> */}
                      <Link
                        href='https://pitch.1billionsummit.com/'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className}  d-xl-none d-lg-none d-md-none`}
                        aria-label='1B Pitches'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        1B PITCHES
                      </Link>
                      <Link
                        href='/exhibitors'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className} d-none d-xl-block d-lg-block d-md-block`}
                        aria-label='Exhibitors'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        EXHIBITORS
                      </Link>
                      <Link
                        href='/news'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className}`}
                        aria-label='Sponsors'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        NEWS
                      </Link>

                      {/* <Link
                      href='/off-summit-events'
                      className={`text-white text-decoration-none ${robotoCondensed.className}`}
                      aria-label='Off-Summit Events'
                    >
                      OFF-SUMMIT EVENTS
                    </Link>
                    */}
                      {authState ? (
                        <Link
                          href='/portal/tickets'
                          className={`fs-5 text-white text-decoration-none ${robotoCondensed.className} d-xl-none d-lg-none d-md-none`}
                          aria-label='Log In'
                          style={{width: 'auto', padding: '0', margin: '0 auto'}}
                        >
                          MY TICKETS
                        </Link>
                      ) : (
                        <Link
                          href='/portal/login'
                          className={`fs-5 text-white text-decoration-none ${robotoCondensed.className} d-xl-none d-lg-none d-md-none`}
                          aria-label='Log In'
                          style={{width: 'auto', padding: '0', margin: '0 auto'}}
                        >
                          LOG IN
                        </Link>
                      )}
                    </Col>
                    <Col
                      xs={6}
                      sm={6}
                      md={4}
                      lg={4}
                      xl={4}
                      className='flex-column p-0 text-center d-none d-lg-flex d-xl-flex d-md-flex'
                    >
                      <Link
                        href='/1b-awards'
                        // href='https://vote.1billionsummit.com'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className} `}
                        aria-label='1B Awards'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        1B AWARD
                      </Link>
                      <Link
                        href='/faq'
                        className={`fs-5 text-white text-decoration-none ${robotoCondensed.className}`}
                        aria-label='Faqs'
                        style={{width: 'auto', padding: '0', margin: '0 auto'}}
                      >
                        FAQS
                      </Link>
                      {authState ? (
                        <Link
                          href='/portal/tickets'
                          className={`fs-5 text-white text-decoration-none ${robotoCondensed.className}`}
                          aria-label='Log In'
                          style={{width: 'auto', padding: '0', margin: '0 auto'}}
                        >
                          MY TICKETS
                        </Link>
                      ) : (
                        <Link
                          href='/portal/login'
                          className={`fs-5 text-white text-decoration-none ${robotoCondensed.className}`}
                          aria-label='Log In'
                          style={{width: 'auto', padding: '0', margin: '0 auto'}}
                        >
                          LOG IN
                        </Link>
                      )}
                    </Col>
                  </Row>
                )}
                <Row className='pt-5'>
                  <Col
                    xs={12}
                    sm={12}
                    md={4}
                    lg={4}
                    xl={4}
                    className='d-flex flex-column p-0 text-center p-0 pb-5 pb-xl-0 pb-lg-0 ps-0'
                  >
                    <Link
                      aria-label='1 Billion Followers Summit'
                      href='/'
                      style={{width: 'auto', padding: '0', margin: '0 auto'}}
                    >
                      <KTSVG path='/static/icons/logo.svg' svgClassName='w-150px' />
                    </Link>
                  </Col>
                  <Col
                    xs={12}
                    sm={12}
                    md={4}
                    lg={4}
                    xl={4}
                    className='d-flex flex-column p-0 text-center pb-5 pb-xl-0 pb-lg-0 pb-md-0'
                  >
                    <p className={`text-white fs-4 ${robotoCondensedBold.className} mb-0`}>
                      CONTACT & FOLLOW
                    </p>
                    <Link
                      href='mailto:Hello@1billionsummit.com'
                      className={`text-white text-decoration-none ${robotoCondensed.className}`}
                      aria-label='Hello@1billionsummit.com'
                      style={{width: 'auto', padding: '0', margin: '0 auto'}}
                    >
                      Hello@1billionsummit.com
                    </Link>

                    <Stack
                      direction='horizontal'
                      gap={2}
                      className='d-flex justify-content-center mt-3'
                    >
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
                  </Col>
                  {isBlack && (
                    <Col
                      xs={12}
                      sm={12}
                      md={4}
                      lg={4}
                      xl={4}
                      className='d-flex text-center p-0 justify-content-center'
                    >
                      {/* <p className={`text-white fs-4 ${robotoCondensedBold.className} mb-0`}>
                        STAY UP TO DATE
                      </p>
                      <p className={`text-white ${robotoCondensed.className}`}>
                        SUBSCRIBE TO OUR NEWSLETTER
                      </p>

                      <Stack direction='vertical' gap={2} className='d-flex align-items-center'>
                        <TextInput
                          style={{
                            borderRadius: 25,
                            width: 220,
                            height: 40,
                          }}
                          className={`${robotoCondensed.className}`}
                          inputClassName='py-2 border-0'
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
                            width: 220,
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
                          <span className='py-0 my-0'>SUBMIT</span>
                        </Button>
                      </Stack> */}
                      {/* <div style={{width: '40%'}}>
                        <div className='mb-2'>
                          <Link
                            href={
                              'https://apps.apple.com/ae/app/1-billion-followers-summit/id6738718184'
                            }
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit LinkedIn Profile'
                          >
                            <KTSVG path='/static/images/icons/applestore.svg' />
                          </Link>
                        </div>

                        <Link
                          href={
                            'https://play.google.com/store/apps/details?id=com.onebillionsummit.app'
                          }
                          rel='noopener noreferrer'
                          target='_blank'
                          aria-label='1 Billion Followers Summit LinkedIn Profile'
                        >
                          <KTSVG path='/static/images/icons/gplay.svg' />
                        </Link>
                      </div> */}
                    </Col>
                  )}
                </Row>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
      <Row className='mt-4'>
        <Col className='text-center ps-0 mt-4 mt-xl-0 mt-lg-0 mt-md-0'>
          {showMenu && (
            <Link
              href='https://solaax.com'
              target='_blank'
              className='p-0 mt-5'
              aria-label='SolaaX - Event Platform Solution an Experience to Remember'
            >
              <KTSVG path='/static/icons/solaax.svg' svgClassName='w-100px p-0' />
            </Link>
          )}
          <p
            className={`text-center text-white copyright mb-2 pt-3 ${robotoCondensedBold.className}`}
          >
            &copy; {DateYear} - 1 BILLION FOLLOWERS SUMMIT
          </p>
          <div className='d-flex justify-content-center align-items-center gap-2 mb-3'>
            <Link
              href='/terms-and-conditions'
              className='p-0 text-decoration-none'
              aria-label='SolaaX - Event Platform Solution an Experience to Remember'
            >
              <p className={`text-center ttext-white copyright mb-0 ${robotoCondensed.className}`}>
                TERMS AND CONDITIONS
              </p>
            </Link>
            <p className={`text-center text-white copyright mb-0 ${robotoCondensed.className}`}>
              |
            </p>
            <Link
              href='/privacy-policy'
              className='p-0 text-decoration-none '
              aria-label='SolaaX - Event Platform Solution an Experience to Remember'
            >
              <p className={`t text-center text-white copyright mb-0 ${robotoCondensed.className}`}>
                PRIVACY POLICY
              </p>
            </Link>
          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default Footer
