import {Layout} from '@/components/Layout'
import {monumentExtendedRegular} from '@/utils/Fonts'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {Col, Container, Row} from 'react-bootstrap'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'

import {DraftJsRenderer} from '@/utils/DraftJsRenderer'
import {MetaCustomHead} from '@/components/MetaHead'
import {GetPrivacy} from '@/data/api/Pages'
import {PageModel} from '@/data/types/Pages'

interface PageProps {
  appData?: DefaulLayoutDataProps
  privacyPolicy?: PageModel
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()

    const privacyPolicy = await GetPrivacy()
    return {props: {appData, privacyPolicy}}
  } catch (er) {
    return {}
  }
}

const PrivacyPage = ({appData, privacyPolicy}: PageProps) => {
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - Privacy & Policy'
        description='SHARE YOUR VISION WITH THE WORLD - Are you a trailblazer in your field with groundbreaking ideas and insights? The 1 Billion Followers Summit 2025 is your platform to influence and engage with a global community of influencers, content creators, and digital innovators. Join us and leave your mark on the future of digital content and creativity.'
      />
      <div className='bg-linear'>
        <Layout appData={appData}>
          <Container fluid>
            <Row>
              <Col>
                <NavHeader />
              </Col>
            </Row>
            <Row>
              <Container fluid className='mt-4 bg-white'>
                <Row>
                  <Col>
                    <Container className='p-0 p-sm-4 my-5' fluid={'xl'}>
                      <Row>
                        <Col>
                          <h1 className={` ${monumentExtendedRegular.className} mb-5`}>
                            Privacy Policy
                          </h1>
                        </Col>
                      </Row>
                      <Row>
                        <Col className={`px-3`}>
                          <DraftJsRenderer isNews>{privacyPolicy?.description}</DraftJsRenderer>
                        </Col>
                      </Row>
                    </Container>
                  </Col>
                </Row>
              </Container>
            </Row>
          </Container>
        </Layout>
      </div>
    </>
  )
}

export default PrivacyPage
