/* eslint-disable react-hooks/exhaustive-deps */
import {GetServerSideProps} from 'next'
import {useRouter} from 'next/router'
import {Layout} from '@/components/Layout'
import {Col, Container, Row} from 'react-bootstrap'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import AgendaList from '@/components/home/AgendaList'
import {EVENT_CODE, UTC_OFFSET} from '@/config/env'
import {AgendaModel} from '@/data/types/Agenda'
import {
  GetAgendaByDay,
  GetAgendaDateRange,
  GetAgendaList,
  //   GetAllAgenda,
  GetTopicLocations,
  GetTopicTypes,
} from '@/data/api/Agenda'
import moment from 'moment'
import {TopicTypeModel} from '@/data/types/Topic'
import {TopicLocationModel} from '@/data/types/Location'
import {useCallback, useEffect, useState} from 'react'


//1B AGENDA COMPONENT
interface PageProps {
  appData: DefaulLayoutDataProps | undefined
  agendaData: AgendaModel[]
  dateRangeData: string[]
  topicTypeData: TopicTypeModel[]
  locationData: TopicLocationModel[]
  initialFilters: any
  agendaUrl: string
  eventAgendaList: AgendaModel[]
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (context) => {
  try {
    const {date, q, location, type, agendaUrl} = context.query

    const validAgendaUrl = typeof agendaUrl === 'string' ? agendaUrl : ''
    const appData = await DefaulLayoutData()
    const dateRangeData = await GetAgendaDateRange()
    const topicTypeData = await GetTopicTypes()
    const locationData = await GetTopicLocations()
    const eventAgenda = await GetAgendaList()

    const topicType = typeof type === 'string' ? type.split(',') : null

    const defaultDate = moment(dateRangeData[0]).utcOffset(UTC_OFFSET).format('YYYY-MM-DD')

    const isValidDate = date && moment(date, 'YYYY-MM-DD', true).isValid()

    if (!isValidDate) {
      return {
        redirect: {
          destination: `/agenda/${agendaUrl}?date=${defaultDate}`,
          permanent: true,
        },
      }
    }

    const sanitizedQuery = q ? decodeURIComponent(String(q)).replace(/'/g, '') : null

    const initialFilters: any = {
      date: date || defaultDate,
      location: location || null,
      topicType: topicType || null,
      search: sanitizedQuery,
      url: validAgendaUrl,
    }
    const agendaData = await GetAgendaByDay({
      filters: {...initialFilters, event: EVENT_CODE, url: validAgendaUrl, tags: '1B:AGENDA'},
      isSearchTopic: true,
    })

    return {
      props: {
        appData,
        agendaData,
        initialFilters,
        dateRangeData,
        topicTypeData,
        locationData,
        agendaUrl: validAgendaUrl,
        eventAgendaList: eventAgenda,
      },
    }
  } catch (error) {
    return {
      notFound: true,
    }
  }
}

const Agenda = ({
  appData,
  agendaData,
  initialFilters,
  dateRangeData,
  topicTypeData,
  locationData,
  agendaUrl,
  eventAgendaList,
}: PageProps) => {
  const router = useRouter()
  const [filters, setFilters] = useState(initialFilters)
  const [currentAgendaUrl, setCurrentAgendaUrl] = useState(agendaUrl)

  useEffect(() => {
    if (agendaUrl !== currentAgendaUrl) {
      setFilters(initialFilters) 
      setCurrentAgendaUrl(agendaUrl)
    }
  }, [agendaUrl, initialFilters, currentAgendaUrl])

  const handleFilterChange = useCallback(
    async (newFilters: any) => {
      const selectedDate = moment(newFilters.date).isValid()
        ? moment(newFilters.date).format('YYYY-MM-DD')
        : dateRangeData[0]

      const query: Record<string, string | undefined> = {
        date: selectedDate || dateRangeData[0],
        q: newFilters.search ? encodeURIComponent(newFilters.search.replace(/'/g, '')) : undefined,
        location:
          Array.isArray(newFilters.location) && newFilters.location.length > 0
            ? newFilters.location.join(',')
            : undefined,
        type:
          Array.isArray(newFilters.topicType) && newFilters.topicType.length > 0
            ? newFilters.topicType.join(',')
            : undefined,
      }

      const queryString = Object.entries(query)
        .filter(([, value]) => value != null && value !== '')
        .map(([key, value]) => `${key}=${value}`)
        .join('&')

      if (router.asPath !== `/agenda/${agendaUrl}?${queryString}`) {
        await router.push(`/agenda/${agendaUrl}?${queryString}`)
      }
    },
    [dateRangeData, router, agendaUrl]
  )


  useEffect(() => {
    if (agendaUrl === currentAgendaUrl) {
      const handleRouteUpdate = async () => {
        await handleFilterChange(filters)
      }
      handleRouteUpdate()
    }
  }, [filters, currentAgendaUrl, agendaUrl, handleFilterChange])

  useEffect(() => {
    if (!moment(filters.date, 'YYYY-MM-DD', true).isValid()) {
      const initDate = moment(dateRangeData[0]).format('YYYY-MM-DD')
      router.push(`/agenda/${agendaUrl}?date=${initDate}`)
    }
  }, [filters.date, dateRangeData, router, agendaUrl])

  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - Agenda'
        description='SHARE YOUR VISION WITH THE WORLD...'
      />
      <div className='bg-linear'>
        <Layout appData={appData}>
          <Container fluid>
            <Row>
              <Col>
                <NavHeader agenda={eventAgendaList} />
              </Col>
            </Row>
            <Row>
              <Container className='mt-4 agenda-page-white'>
                <AgendaList
                  data={agendaData}
                  onFilterChange={setFilters}
                  initialFilters={initialFilters}
                  eventDates={dateRangeData}
                  topicTypes={topicTypeData}
                  locations={locationData}
                  agendaUrl={agendaUrl}
                  currentAgendaUrl={currentAgendaUrl}
                  isPlatform={false}
                />
              </Container>
            </Row>
          </Container>
          <FloatingButton />
        </Layout>
      </div>
    </>
  )
}

export default Agenda
