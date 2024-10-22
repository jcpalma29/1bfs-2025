import {Layout} from '@/components/Layout'
import {Col, Container, Image, Row} from 'react-bootstrap'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {GetNewsByCode} from '@/data/api/News'
import {News} from '@/data/types/News'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {PUBLIC_FILE_URL} from '@/config/env'
import {useMemo} from 'react'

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

  const imageUrl = useMemo(() => {
    if (news?.thumbnail) {
      return `${PUBLIC_FILE_URL}/${news?.thumbnail.slug}?fit=cover&w=500&h=300`
    }
  }, [news?.thumbnail])

  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - News'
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
              <Container className='mt-4'>
                <Row>
                  <Container fluid className='px-0 bg-white'>
                    <Row>
                      <Col>
                        <Container className='p-4 my-5 ps-5' fluid={'xl'}>
                          <Row className='mb-5'>
                            <Col className='p-0'>
                              <h1 className={` ${monumentExtendedRegular.className} mb-4`}>NEWS</h1>
                            </Col>
                          </Row>
                          <Row>
                            <Col xs={12} md={12} sm={12} lg={12} xl={6} className='p-0'>
                              {imageUrl && (
                                <Image
                                  src={imageUrl}
                                  alt={`${news?.name}`}
                                  height={300}
                                  width={500}
                                />
                              )}
                            </Col>
                            <Col className=' p-0 pt-xl-0 pt-5'>
                              <h3 className={` ${robotoCondensedBold.className} pb-4`}>
                                {news?.name}
                              </h3>
                              <span className={` ${robotoCondensed.className}`}>
                                {`Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more. Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more. Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more. Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more. Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more. Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more.`}
                                <br></br>
                                <br></br>
                                {` Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders and creators to discuss trends, creator partnerships, engagement opportunities and more. Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more. Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more. Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more. Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more. Our 1 Billion Summit 2025 lineup welcomed a diverse range of speakers including brand executives, agency leaders 
                  and creators to discuss trends, creator partnerships, engagement opportunities and more.`}
                              </span>
                            </Col>
                          </Row>
                        </Container>
                      </Col>
                    </Row>
                  </Container>
                </Row>
              </Container>
            </Row>
          </Container>

          <FloatingButton />
        </Layout>
      </div>
    </>
  )
}

export default NewsPage
