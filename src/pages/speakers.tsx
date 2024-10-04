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
    console.log('er', er)
  }
}

export default function Speakers({appData}: PageProps) {
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - Speakers'
        description='SHARE YOUR VISION WITH THE WORLD - Are you a trailblazer in your field with groundbreaking ideas and insights? The 1 Billion Followers Summit 2025 is your platform to influence and engage with a global community of influencers, content creators, and digital innovators. Join us and leave your mark on the future of digital content and creativity.'
      />

      <Layout appData={appData}>
        <ContainerWrapper height='85vh' src='/static/images/bg-speaker.png'>
          <Container className='mb-5'>
            <Row>
              <Col md={8} lg={8} sm={10} xs={12}>
                <h1 className={`text-white ${monumentExtendedBold.className} mb-5 fs-45px`}>
                  SHARE YOUR VISION WITH THE WORLD
                </h1>
                <h3 className={`text-white ${robotoCondensed.className} mb-4`}>
                  {`Are you a trailblazer in your field with groundbreaking ideas and insights? The 1 Billion Followers Summit 2025 is your platform to influence and engage with a global community of influencers, content creators, and digital innovators. Join us and leave your mark on the future of digital content and creativity.`}
                </h3>
                <Link
                  href={'https://1bfs.typeform.com/to/TDEan8GU'}
                  target='_blank'
                  className={monumentExtendedRegular.className}
                >
                  <Button className='header-button border-0 text-white' size='lg'>
                    APPLY NOW
                  </Button>
                </Link>
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>
        <FloatingButton />
      </Layout>
    </>
  )
}
