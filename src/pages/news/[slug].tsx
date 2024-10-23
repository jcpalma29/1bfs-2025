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
  title: string[]
}

let newsData: News
let title: string[]

export const getServerSideProps = async (context: any) => {
  try {
    const appData = await DefaulLayoutData()
    const {slug} = context.query
    if (slug) {
      const myArray = slug.split('-')
      const code = myArray[0]
      newsData = await GetNewsByCode(code)
      const REF_CODES_REGEX = /[^{}]+(?=})/g
      title = slug.match(REF_CODES_REGEX)
    }
    return {props: {appData, news: newsData, title: title}}
  } catch (er) {
    return {props: {appData: null, news: {}, title: []}}
  }
}

const NewsPage = ({appData, news, title}: PageProps) => {
  const imageUrl = useMemo(() => {
    if (news?.thumbnail) {
      return `${PUBLIC_FILE_URL}/${news?.thumbnail.slug}?fit=cover&w=500&h=300`
    }
  }, [news?.thumbnail])

  return (
    <>
      <MetaCustomHead
        title={`1 Billion Followers Summit - News - ${title[0]}`}
        description={
          title.length > 1
            ? `${title[1]}`
            : 'SHARE YOUR VISION WITH THE WORLD - Are you a trailblazer in your field with groundbreaking ideas and insights? The 1 Billion Followers Summit 2025 is your platform to influence and engage with a global community of influencers, content creators, and digital innovators. Join us and leave your mark on the future of digital content and creativity.'
        }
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
                        <Container className='p-4 my-5' fluid={'xl'}>
                          <Row className='mb-5 px-5'>
                            <Col className='p-0'>
                              <h1 className={` ${monumentExtendedRegular.className} mb-4`}>NEWS</h1>
                            </Col>
                          </Row>
                          <Row className='p-0'>
                            <Col
                              lg={5}
                              xl={5}
                              className='p-0 justify-content-center d-flex d-lg-block d-xl-block'
                            >
                              <Row>
                                {imageUrl && (
                                  <Image src={imageUrl} alt={`${news?.name}`} className='ps-5' />
                                )}
                              </Row>
                            </Col>
                            <Col className='p-0 pt-xl-0 pt-lg-0 pt-5 px-4'>
                              <h3 className={` ${robotoCondensedBold.className} pb-4`}>
                                {news?.name}
                              </h3>
                              <DraftJsRenderer isNews>{news?.description}</DraftJsRenderer>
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
