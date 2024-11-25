import {Layout} from '@/components/Layout'
import {Col, Container, Row} from 'react-bootstrap'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {useState, useEffect, useCallback} from 'react'
import {MetaCustomHead} from '@/components/MetaHead'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import _ from 'lodash'
import NewsList from '@/components/home/NewsList'
import {GetNewsList} from '@/data/api/News'
import {News} from '@/data/types/News'
import {AgendaModel} from '@/data/types/Agenda'
import {GetAgendaList} from '@/data/api/Agenda'

interface PageProps {
  appData?: DefaulLayoutDataProps
  news?: News[]
  totalNews?: number
  eventAgendaList: AgendaModel[]
}

function throttle(func: (...args: any[]) => void, limit: number) {
  let inThrottle: boolean
  return function (...args: any[]) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const newsData = await GetNewsList(1)
    const eventAgenda = await GetAgendaList()
    return {
      props: {
        appData,
        news: newsData.data,
        totalNews: newsData.total,
        eventAgendaList: eventAgenda,
      },
    }
  } catch (er) {
    return {props: {appData: null, news: [], totalNews: 0, eventAgendaList: []}}
  }
}

const NewsListPage = ({appData, news, totalNews, eventAgendaList}: PageProps) => {
  const [newsList, setNewsList] = useState<News[]>(news || [])
  const [page, setPage] = useState<number>(1)
  const [loading, setLoading] = useState<boolean>(false)
  const [hasMore, setHasMore] = useState<boolean>(true)

  useEffect(() => {
    if (totalNews && newsList.length >= totalNews) {
      setHasMore(false)
    }
  }, [totalNews, newsList.length])

  const loadMoreNews = useCallback(async () => {
    if (loading || !hasMore) return
    setLoading(true)
    try {
      const nextPage = page + 1
      const newNewsData = await GetNewsList(nextPage)
      setNewsList((prevList) => {
        const updatedList = [...prevList, ...newNewsData.data]
        const uniqueList = _.uniqBy(updatedList, 'code')
        if (totalNews && updatedList.length >= totalNews) {
          setHasMore(false)
        }
        return uniqueList
      })
      setPage(nextPage)
    } catch (error) {
    } finally {
      setLoading(false)
    }
  }, [hasMore, loading, page, totalNews])

  useEffect(() => {
    const handleScroll = throttle(() => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const scrollHeight = document.documentElement.scrollHeight
      const clientHeight = window.innerHeight || document.documentElement.clientHeight

      if (scrollTop + clientHeight >= scrollHeight - 200 && hasMore && !loading) {
        loadMoreNews()
      }
    }, 300)

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
    // }, [hasMore, loading, page])
  }, [hasMore, loadMoreNews, loading, page])

  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - News'
        description='SHARE YOUR VISION WITH THE WORLD - Are you a trailblazer in your field with groundbreaking ideas and insights? The 1 Billion Followers Summit 2025 is your platform to influence and engage with a global community of influencers, content creators, and digital innovators. Join us and leave your mark on the future of digital content and creativity.'
      />
      <Layout appData={appData}>
        <div className='bg-linear'>
          <Container fluid>
            <Row style={{zIndex: 1}}>
              <Col>
                <NavHeader agenda={eventAgendaList} />
              </Col>
            </Row>
            <Row>
              <Container className='mt-4'>
                <Row className='flex-grow-1'>
                  <NewsList
                    news={newsList}
                    isLoading={loading}
                    hasMore={hasMore}
                    loadMoreSpeakers={loadMoreNews}
                  />
                </Row>
              </Container>
            </Row>
          </Container>
          <FloatingButton />
        </div>
      </Layout>
    </>
  )
}

export default NewsListPage
