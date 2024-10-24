import {Layout} from '@/components/Layout'
import {Col, Container, Image, Row} from 'react-bootstrap'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {GetNewsByCode} from '@/data/api/News'
import {News} from '@/data/types/News'
import {monumentExtendedRegular, robotoCondensedBold} from '@/utils/Fonts'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {PUBLIC_FILE_URL} from '@/config/env'
import {useMemo} from 'react'
import {DraftJsRenderer} from '@/utils/DraftJsRenderer'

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
      const myArray = slug.split('-')
      const code = myArray[0]
      newsData = await GetNewsByCode(code)
    }
    return {props: {appData, news: newsData}}
  } catch (er) {
    return {props: {appData: null, news: {}}}
  }
}

const NewsPage = ({appData, news}: PageProps) => {
  const imageUrl = useMemo(() => {
    if (news?.thumbnail) {
      return `${PUBLIC_FILE_URL}/${news?.thumbnail.slug}?fit=cover&w=500&h=300`
    }
    return null
  }, [news?.thumbnail])

  return (
    <>
      <MetaCustomHead
        ogTitle={`1 Billion Followers Summit - News - ${news?.name}`}
        ogDescription={
          news?.shortDescription !== ''
            ? `${news?.shortDescription}`
            : 'SHARE YOUR VISION WITH THE WORLD - Are you a trailblazer in your field with groundbreaking ideas and insights? The 1 Billion Followers Summit 2025 is your platform to influence and engage with a global community of influencers, content creators, and digital innovators. Join us and leave your mark on the future of digital content and creativity.'
        }
        ogImage={imageUrl}
      />
      <Layout appData={appData}>
        <div className='bg-linear'>
          <Container fluid>
            <Row>
              <Col>
                <NavHeader />
              </Col>
            </Row>
            <Row className='flex-grow-1'>
              <Container fluid className='mt-4 px-0 bg-white'>
                <Row className='flex-grow-1'>
                  <Col>
                    <Container className='p-4 my-5' fluid={'xl'}>
                      <Row className='mb-5 flex-grow-1 px-4 px-xl-0'>
                        <Col className='p-0'>
                          <h1 className={` ${monumentExtendedRegular.className} mb-4`}>NEWS</h1>
                        </Col>
                      </Row>
                      <Row className='px-4 px-xl-0 flex-grow-1'>
                        {imageUrl ? (
                          <Col
                            lg={5}
                            xl={5}
                            className='px-0 justify-content-center d-flex d-lg-block d-xl-block me-4'
                          >
                            <Row>
                              <Image src={imageUrl} alt={`${news?.name}`} />
                            </Row>
                          </Col>
                        ) : null}
                        <Col className='p-0 pt-xl-0 pt-lg-0 pt-5 px-0'>
                          <h3 className={` ${robotoCondensedBold.className} pb-4`}>{news?.name}</h3>
                          <DraftJsRenderer isNews>{news?.description}</DraftJsRenderer>
                        </Col>
                      </Row>
                    </Container>
                  </Col>
                </Row>
              </Container>
            </Row>
          </Container>
        </div>
        <FloatingButton />
      </Layout>
    </>
  )
}

export default NewsPage
