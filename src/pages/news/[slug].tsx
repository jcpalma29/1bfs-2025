import {Layout} from '@/components/Layout'
import {Col, Container, Row} from 'react-bootstrap'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {GetNewsByCode} from '@/data/api/News'
import {News} from '@/data/types/News'
import {monumentExtendedBold, robotoCondensed} from '@/utils/Fonts'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {PUBLIC_FILE_URL} from '@/config/env'
import {useEffect, useMemo} from 'react'
import {DraftJsRenderer} from '@/utils/DraftJsRenderer'
import {KTSVG} from '@/components/icon/KSTVG'
import Link from 'next/link'
import {useRouter} from 'next/router'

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
  const router = useRouter()

  useEffect(() => {
    if (!news?.isActive) {
      router.replace('/news')
    }
  }, [])

  const imageUrl = useMemo(() => {
    if (news?.thumbnail) {
      return `${PUBLIC_FILE_URL}/${news?.thumbnail.slug}?fit=cover&w=500&h=300`
    }
    return null
  }, [news?.thumbnail])

  return (
    <>
      <MetaCustomHead
        title={`1 Billion Followers Summit - News - ${news?.name}`}
        description={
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
                    {!news?.code ? (
                      <div className='d-flex justify-content-center align-items-center py-3'>
                        <h1 className='circle-loader text-primary' />
                      </div>
                    ) : (
                      <Container className='p-4 my-5' fluid={'xl'}>
                        <Row className='mb-2 flex-grow-1 px-4 px-xl-0'>
                          <Col className='p-0'>
                            <Link
                              href='/news'
                              className=' d-flex flex-row align-items-center'
                              style={{
                                textDecoration: 'none',
                                color: 'none',
                                width: 100,
                              }}
                            >
                              <KTSVG path='/static/images/icons/back-black.svg' />
                              <h4 className={`${robotoCondensed.className} pt-2 news-back`}>
                                NEWS
                              </h4>
                            </Link>
                          </Col>
                        </Row>
                        <Row className='px-4 px-xl-0 flex-grow-1'>
                          {/* {imageUrl ? (
                          <Col
                            lg={5}
                            xl={5}
                            className='px-0 justify-content-center d-flex d-lg-block d-xl-block me-4'
                          >
                            <Row>
                              <Image src={imageUrl} alt={`${news?.name}`} />
                            </Row>
                          </Col>
                        ) : null} */}
                          <Col className='p-0 pt-3 px-0'>
                            <h1 className={` ${monumentExtendedBold.className} pb-4`}>
                              {news?.name}
                            </h1>
                            <DraftJsRenderer isNews>{news?.description}</DraftJsRenderer>
                          </Col>
                        </Row>
                      </Container>
                    )}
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
