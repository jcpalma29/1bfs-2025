/* eslint-disable react-hooks/exhaustive-deps */
import {Layout} from '@/components/Layout'
// import {ContainerWrapper} from '@/components/layouts/body/ContainerWrapper'
import {Col, Container, Row} from 'react-bootstrap'
// import {monumentExtendedBold, monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
// import Link from 'next/link'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {Speaker} from '@/data/types/Speaker'
import SpeakerList from '@/components/home/SpeakerList'
import {useState, useEffect} from 'react'
import {GetSpeakerList} from '@/data/api/Speakers'
import {MetaCustomHead} from '@/components/MetaHead'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import _ from 'lodash'
import { AgendaModel } from '@/data/types/Agenda'
import { GetAgendaList } from '@/data/api/Agenda'

interface PageProps {
  appData?: DefaulLayoutDataProps
  speakers?: Speaker[]
  totalSpeakers?: number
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
    const speakerData = await GetSpeakerList(1)
    const eventAgenda = await GetAgendaList()
    return {props: {appData, speakers: speakerData.data, totalSpeakers: speakerData.total,        eventAgendaList: eventAgenda,}}
  } catch (er) {
    return {props: {appData: null, speakers: [], totalSpeakers: 0}}
  }
}

export default function Speakers({appData, speakers, totalSpeakers, eventAgendaList}: PageProps) {
  const [speakerList, setSpeakerList] = useState<Speaker[]>(speakers || [])
  const [page, setPage] = useState<number>(1)
  const [loading, setLoading] = useState<boolean>(false)
  const [hasMore, setHasMore] = useState<boolean>(true)

  useEffect(() => {
    if (totalSpeakers && speakerList.length >= totalSpeakers) {
      setHasMore(false)
    }
  }, [totalSpeakers, speakerList.length])

  const loadMoreSpeakers = async () => {
    if (loading || !hasMore) return

    setLoading(true)

    try {
      const nextPage = page + 1

      const newSpeakerData = await GetSpeakerList(nextPage)

      setSpeakerList((prevList) => {
        const updatedList = [...prevList, ...newSpeakerData.data]
        const uniqueList = _.uniqBy(updatedList, 'code')
        if (totalSpeakers && updatedList.length >= totalSpeakers) {
          setHasMore(false)
        }
        return uniqueList
      })

      setPage(nextPage)
    } catch (error) {
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    const handleScroll = throttle(() => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const scrollHeight = document.documentElement.scrollHeight
      const clientHeight = window.innerHeight || document.documentElement.clientHeight

      if (scrollTop + clientHeight >= scrollHeight - 200 && hasMore && !loading) {
        loadMoreSpeakers()
      }
    }, 300)

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [hasMore, loading, page])

  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - Speakers'
        description='SHARE YOUR VISION WITH THE WORLD - Are you a trailblazer in your field with groundbreaking ideas and insights? The 1 Billion Followers Summit 2025 is your platform to influence and engage with a global community of influencers, content creators, and digital innovators. Join us and leave your mark on the future of digital content and creativity.'
      />
      <div className='bg-linear'>
        <Layout appData={appData}>
          {/* <ContainerWrapper
          height={speakerList && speakerList.length > 0 ? '50vh' : '85vh'}
          src='/static/images/bg-speaker.png'
        >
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
        </ContainerWrapper> */}
          <Container fluid>
            <Row>
              <Col>
                <NavHeader agenda={eventAgendaList}/>
              </Col>
            </Row>
            <Row>
              <Container className='mt-4'>
                <Row>
                  {speakerList && speakerList.length > 0 && (
                    <SpeakerList
                      speakers={speakerList}
                      isLoading={loading}
                      hasMore={hasMore}
                      loadMoreSpeakers={loadMoreSpeakers}
                    />
                  )}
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
