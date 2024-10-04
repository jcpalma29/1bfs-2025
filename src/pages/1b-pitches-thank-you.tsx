import {Layout} from '@/components/Layout'
import {ContainerWrapper} from '@/components/layouts/body/ContainerWrapper'
import {Button, Col, Container, Row} from 'react-bootstrap'
import {monumentExtendedBold, monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import Link from 'next/link'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {NavHeader} from '@/components/layouts/header/NavHeader'

interface PageProps {
  appData?: DefaulLayoutDataProps
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    return {props: {appData}}
  } catch (er) {
    return {}
  }
}

export default function ThankYou({appData}: PageProps) {
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - 1B-PITCHES - THANK YOU'
        description='SHOWCASE YOUR BRAND TO A GLOBAL AUDIENCE - Join us at the 1 Billion Followers Summit and take advantage of an unparalleled platform to showcase your brand, products, and services to over 30,000 influencers, content creators, and industry leaders from around the world.'
      />
      <div className='bg-linear'>
        <Layout appData={appData}>
          <Container fluid={'xl'}>
            <Row>
              <Col>
                <NavHeader />
              </Col>
            </Row>
            <Row>
              <Col className='mx-auto h-500px d-flex flex-grow-1 justify-content-center align-items-center'>
                <Container>
                  <Row>
                    <Col>
                      <h1
                        className={`${monumentExtendedRegular.className} text-center ls-3 text-white mt-4`}
                      >
                        THANK YOU!
                      </h1>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <h3
                        className={`${robotoCondensed.className} pitches-txt text-center text-white mt-5`}
                      >
                        We appreciate your time and effort in sharing your innovative idea with us.
                        Every pitch brings us one step closer to discovering the next big thing! Our
                        team will review your submission carefully, and if selected, we'll be in
                        touch soon.
                      </h3>
                    </Col>
                  </Row>
                  <Row>
                    <Col>
                      <h3
                        className={`${robotoCondensed.className} pitches-txt mt-2  text-center text-white`}
                      >
                        Stay tuned and keep innovating—the world is ready for your idea!
                      </h3>
                    </Col>
                  </Row>
                </Container>
              </Col>
            </Row>
          </Container>
        </Layout>
      </div>
    </>
  )
}
