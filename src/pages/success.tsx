import React, {useEffect, useState} from 'react'
import {Player} from '@lottiefiles/react-lottie-player'
import {useRouter} from 'next/router'
import clsx from 'clsx'
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import Link from 'next/link'
import {KTSVG} from '@/components/icon/KSTVG'
import {Col, Container, Row, Stack} from 'react-bootstrap'
import { DefaulLayoutData, DefaulLayoutDataProps } from '@/data'

interface PageProps {
  appData?: DefaulLayoutDataProps;
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData();
    return { props: { appData } };
  } catch (er) {
    return {};
  }
};

const Success = ({ appData }: PageProps) => {
  const router = useRouter()
  const [timer, setTimer] = useState<number>(5)

  useEffect(() => {
    {
      let count = 5
      const timerx = setInterval(() => {
        count--
        setTimer(count)
        if (count === 0) {
          clearInterval(timerx)
          router.replace('/portal/tickets')
        }
      }, 1000)

      return () => clearInterval(timerx)
    }
  }, [router])

  return (
    <div
      className={clsx(
        'd-flex justify-content-center booking-background-wrapper align-items-center',
        monumentExtendedRegular.className
      )}
    >
      <Container className="my-5">
        <Row className='justify-content-center'>
          <Col xs={12} sm={10} md={8} className='mb-5 pt-3'>
            <Link href='/' className='d-block text-center'>
              <KTSVG path='/static/icons/logo.svg' svgClassName='w-150px' />
            </Link>
          </Col>
        </Row>

        <Row className='justify-content-center'>
          <Col>
            <Container>
              <div className='text-center text-white'>
                <Player
                  autoplay
                  loop={true}
                  src='/static/images/icons/lottieIcons/lottie-success.json'
                  style={{height: '300px', width: '300px'}}
                />
                <h3 className={clsx('pt-4', monumentExtendedRegular.className)}>
                  Payment Successful
                </h3>
                <div className='w-100 d-flex justify-content-center mt-4'>
                  <p className={robotoCondensed.className}>
                    REDIRECTING IN (
                    <span className={clsx('mx-1', monumentExtendedRegular.className)}>{timer}</span>
                    )
                  </p>
                </div>
        
        
              </div>
            </Container>
          </Col>
        </Row>
        <Row className="justify-content-center mt-5">
          <Col className="text-center">
            <h5
              className={`text-white fs-18px ${monumentExtendedRegular.className}`}
            >
              CONTACT & FOLLOW
            </h5>
            <div className="mb-3">
              <Link
                href="mailto:Hello@1billionsummit.com"
                className={`text-white text-decoration-none ${robotoCondensed.className}`}
              >
                Hello@1billionsummit.com
              </Link>
            </div>
            <Stack
              direction="horizontal"
              gap={3}
              className="justify-content-center mb-2"
            >
              {appData?.config?.FACEBOOK_LINK && (
                <Link
                  href={appData?.config.FACEBOOK_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/fb.svg" />
                </Link>
              )}

              {appData?.config?.INSTAGRAM_LINK && (
                <Link
                  href={appData?.config.INSTAGRAM_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/instagram.svg" />
                </Link>
              )}

              {appData?.config?.TWITTER_LINK && (
                <Link
                  href={appData?.config.TWITTER_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/twitter.svg" />
                </Link>
              )}

              {appData?.config?.TIKTOK_LINK && (
                <Link
                  href={appData?.config.TIKTOK_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/tiktok.svg" />
                </Link>
              )}

              {appData?.config?.LINKEDIN_LINK && (
                <Link
                  href={appData?.config.LINKEDIN_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/linkedIn.svg" />
                </Link>
              )}

              {appData?.config?.YOUTUBE_LINK && (
                <Link
                  href={appData?.config.YOUTUBE_LINK}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <KTSVG path="/static/images/icons/socialMedia/youtube.svg" />
                </Link>
              )}
            </Stack>
            <div className="mb-5">
              <Link
                href="https://solaax.com"
                target="_blank"
                className="text-center"
              >
                <KTSVG
                  path="/static/icons/solaax.svg"
                  svgClassName="w-100px mx-auto"
                />
              </Link>
            </div>
            <div className="pt-5">
              <Link
                href="/portal/tickets"
                className="text-center pt-3 mt-5"
                style={{
                  textDecoration: "none",
                }}
              >
                <KTSVG
                  path="/static/images/icons/back.svg"
                  svgClassName="svg-middle"
                />
                <span className={`ps-2 ${monumentExtendedRegular.className}`}>
                  GO TO YOUR TICKETS
                </span>
              </Link>
            </div>

            {/* <div className='pt-4 mb-5'>
                  <Link href='/portal/tickets'>
                    <Button
                      id='success-ticket'
                      size='md'
                      className='text-white px-3 mb-1 ms-1 rounded-pill mb-10 border-0 booking-btn-success'
                      type='button'
                      variant='text'
                    >
                      GO TO YOUR TICKETS
                    </Button>
                  </Link>
                </div> */}
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default Success
