import React, {useMemo, useState} from 'react'
import Link from 'next/link'
import {EVENT_CODE} from '@/config/env'
import {postSubcriptionEmail} from '@/redux/axiosCrud'
import {KTSVG} from '../icon/KSTVG'
import {EmailSubscriptionModel} from '../models/FooterModel'
import {useAlerts} from '../alerts/useAlerts'
import {TextInput} from '../textInput/TextInput'
import {Col, Container, Row, Spinner, Stack, Button} from 'react-bootstrap'
import {robotoCondensed, monumentExtendedRegular, robotoCondensedBold} from '@/utils/Fonts'
import {DefaulLayoutDataProps} from '@/data'

interface FooterProps {
  appData?: DefaulLayoutDataProps
}

const Footer = ({appData}: FooterProps) => {
  const {push} = useAlerts()
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const DateYear = useMemo((): string => {
    return new Date().getFullYear().toString()
  }, [])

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
      <Row className='pt-5 ps-5 mb-3 text-center'>
        <Col>
          <Container className='px-5'>
            <Row>
              <Col
                xs={12}
                md={6}
                sm={6}
                lg={3}
                xl={3}
                className='d-flex flex-column text-center  p-0'
              >
                <Link aria-label='1 Billion Followers Summit' href='/' className='text-start p-0'>
                  <KTSVG path='/static/icons/logo.svg' svgClassName='w-150px' />
                </Link>
              </Col>
              <Col
                xs={12}
                md={6}
                sm={6}
                lg={3}
                xl={3}
                className='d-flex flex-column text-center pt-5 pt-xl-0 pt-lg-0 pt-md-0 pt-sm-0  p-0'
              >
                <Container className='d-flex flex-column text-start p-0'>
                  <Link
                    href='/sponsors'
                    className={`text-white text-decoration-none ${robotoCondensed.className}`}
                    aria-label='Sponsors'
                  >
                    SPONSORS
                  </Link>
                  <Link
                    href='/exhibitors'
                    className={`text-white text-decoration-none ${robotoCondensed.className}`}
                    aria-label='Exhibitors'
                  >
                    EXHIBITORS
                  </Link>
                  <Link
                    href='/speakers'
                    className={`text-white text-decoration-none ${robotoCondensed.className}`}
                    aria-label='Speakers'
                  >
                    2025 SPEAKERS
                  </Link>
                  <Link
                    href='/1b-pitches'
                    className={`text-white text-decoration-none ${robotoCondensed.className}`}
                    aria-label='1B Pitches'
                  >
                    1B PITCHES
                  </Link>
                </Container>
              </Col>
              <Col
                xs={12}
                md={6}
                sm={6}
                lg={3}
                xl={3}
                className=' d-flex flex-column text-center pt-5 pt-xl-0 pt-lg-0 p-0'
              >
                <Container className='d-flex flex-column text-start p-0'>
                  <Link
                    href='/agenda'
                    className={`text-white text-decoration-none ${robotoCondensed.className}`}
                    aria-label='Agenda'
                  >
                    AGENDA
                  </Link>
                  <Link
                    href='/workshops'
                    className={`text-white text-decoration-none ${robotoCondensed.className}`}
                    aria-label='Workshops'
                  >
                    WORKSHOPS
                  </Link>
                  <Link
                    href='/off-summit'
                    className={`text-white text-decoration-none ${robotoCondensed.className}`}
                    aria-label='Off-Summit Events'
                  >
                    OFF-SUMMIT EVENTS
                  </Link>
                  <Link
                    href='/news'
                    className={`text-white text-decoration-none ${robotoCondensed.className}`}
                    aria-label='Sponsors'
                  >
                    NEWS
                  </Link>
                </Container>
              </Col>
              <Col
                xs={12}
                md={6}
                sm={6}
                lg={3}
                xl={3}
                className=' d-flex flex-column text-center pt-5 pt-xl-0 pt-lg-0  p-0'
              >
                <Container className='d-flex flex-column text-start  p-0'>
                  <Link
                    href='/agenda'
                    className={`text-white text-decoration-none ${robotoCondensed.className}`}
                    aria-label='Faqs'
                  >
                    FAQS
                  </Link>
                  <Link
                    href='/workshops'
                    className={`text-white text-decoration-none ${robotoCondensed.className}`}
                    aria-label='Log In'
                  >
                    LOG IN
                  </Link>
                </Container>
              </Col>
            </Row>
            <Row className='mt-5'>
              <Col
                xs={12}
                md={6}
                sm={6}
                lg={3}
                xl={3}
                className='d-flex flex-column text-center p-0'
              >
                <Stack direction='vertical' gap={2} className=' text-start'>
                  <p className={`text-white fs-13px ${robotoCondensedBold.className} mb-0`}>
                    CONTACT & FOLLOW
                  </p>
                  <div>
                    <Link
                      href='mailto:Hello@1billionsummit.com'
                      className={`text-white text-decoration-none ${robotoCondensed.className}`}
                      aria-label='Hello@1billionsummit.com'
                    >
                      Hello@1billionsummit.com
                    </Link>
                  </div>
                </Stack>
              </Col>
              <Col
                xs={12}
                md={6}
                sm={6}
                lg={3}
                xl={3}
                className='d-flex flex-column text-start  p-0'
              >
                <Stack direction='horizontal' gap={2} className='text-center'>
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
              <Col
                xs={12}
                md={6}
                sm={6}
                lg={3}
                xl={3}
                className='d-flex flex-column text-start pt-5 pt-xl-0 pt-lg-0 p-0'
              >
                <p className={`text-white fs-13px ${robotoCondensedBold.className} mb-0`}>
                  STAY UP TO DATE
                </p>
                <p className={`text-white ${robotoCondensed.className}`}>
                  SUBSCRIBE TO OUR NEWSLETTER
                </p>
              </Col>
              <Col
                xs={12}
                md={6}
                sm={6}
                lg={3}
                xl={3}
                className='text-center pt-5 pt-xl-0 pt-lg-0  p-0'
              >
                <Stack direction='vertical' gap={2}>
                  <TextInput
                    style={{
                      borderRadius: 25,
                      width: 200,
                      height: 30,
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
                      height: 30,
                      width: 200,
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
      <Row className='mt-4'>
        <Col className='text-center'>
          <Link
            href='https://solaax.com'
            target='_blank'
            className='d-block'
            aria-label='SolaaX - Event Platform Solution an Experience to Remember'
          >
            <KTSVG path='/static/icons/solaax.svg' svgClassName='w-100px' />
          </Link>
          <p className={`text-center text-white copyright pt-3 ${robotoCondensedBold.className}`}>
            &copy; {DateYear} - 1 BILLION FOLLOWERS SUMMIT
          </p>
        </Col>
      </Row>
    </Container>
  )
}

export default Footer
