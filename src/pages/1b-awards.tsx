import {Layout} from '@/components/Layout'
import {ContainerWrapper} from '@/components/layouts/body/ContainerWrapper'
import {Button, Col, Container, Row} from 'react-bootstrap'
import {monumentExtendedBold, monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import Link from 'next/link'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'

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

export default function Awards({appData}: PageProps) {
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - 1B - AWARDS'
        description='SHOWCASE YOUR BRAND TO A GLOBAL AUDIENCE - Join us at the 1 Billion Followers Summit and take advantage of an unparalleled platform to showcase your brand, products, and services to over 30,000 influencers, content creators, and industry leaders from around the world.'
      />
      <Layout appData={appData}>
        <ContainerWrapper height='85vh' src='bg-1m-dollar.jpg'>
          <Container className='mb-5'>
            <Row>
              <Col md={8} lg={8} sm={10} xs={12}>
                <h1
                  className={`text-white ${monumentExtendedBold.className} mb-5 fs-45px fs-m-23px`}
                >
                  ANNOUNCING THE BIGGEST GLOBAL AWARD FOR CONTENT CREATORS
                </h1>
                <h3 className={`text-white ${robotoCondensed.className} mb-4`}>
                  {`The 1B Award is the world's largest award for content creators, spotlighting storytelling's role in driving positive change.
                    Content Creators will compete by showcasing impactful projects that aim to uplift their communities, 
                    with a focus on initiatives seeking funding to grow and thrive.`}
                </h3>
                <Container className='d-flex gap-2'>
                  <Link
                    href={'https://1bfs.typeform.com/to/rblNM6cC'}
                    target='_blank'
                    className={monumentExtendedRegular.className}
                  >
                    <Button className='pitches-ticket-button border-0 text-white' size='lg'>
                      APPLY NOW
                    </Button>
                  </Link>
                  <Link href='/faq'>
                    <Button className='faq-ticket-button' size='lg'>
                      <span className={`${monumentExtendedRegular.className}`}>FAQ</span>
                    </Button>
                  </Link>
                </Container>
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>
        <FloatingButton />
      </Layout>
    </>
  )
}
