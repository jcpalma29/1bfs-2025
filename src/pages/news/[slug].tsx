import {Layout} from '@/components/Layout'
import {Col, Container, Row} from 'react-bootstrap'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {GetNewsByCode} from '@/data/api/News'
import {News} from '@/data/types/News'
import {monumentExtendedRegular} from '@/utils/Fonts'

interface PageProps {
  appData?: DefaulLayoutDataProps
  news?: News
}

let newsData: News

export const getServerSideProps = async (context: any) => {
  try {
    const appData = await DefaulLayoutData()
    const {slug} = context.query
    if (slug) {
      newsData = await GetNewsByCode(slug)
    }
    return {props: {appData, news: newsData}}
  } catch (er) {
    return {props: {appData: null, news: {}}}
  }
}

const NewsPage = ({appData, news}: PageProps) => {
  console.log('news news', news)
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - News'
        description='SHARE YOUR VISION WITH THE WORLD - Are you a trailblazer in your field with groundbreaking ideas and insights? The 1 Billion Followers Summit 2025 is your platform to influence and engage with a global community of influencers, content creators, and digital innovators. Join us and leave your mark on the future of digital content and creativity.'
      />
      <div className='bg-linear'>
        <Layout appData={appData}>
          <Container fluid className='px-0 bg-white'>
            <Row>
              <Col>
                <Container className='p-4 my-5' fluid={'xl'}>
                  <Row className='mb-5'>
                    <Col>
                      <h1 className={` ${monumentExtendedRegular.className} mb-4`}>NEWS</h1>
                    </Col>
                  </Row>
                </Container>
              </Col>
            </Row>
          </Container>

          <FloatingButton />
        </Layout>
      </div>
    </>
  )
}

export default NewsPage
