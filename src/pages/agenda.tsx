import {GetServerSideProps} from 'next'
import {useRouter} from 'next/router'
import {Layout} from '@/components/Layout'
import {Col, Container, Row} from 'react-bootstrap'
// import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import AgendaList from '@/components/home/AgendaList'
import {EVENT_CODE, UTC_OFFSET} from '@/config/env'
import {AgendaModel} from '@/data/types/Agenda'
import {
  GetAgendaByDay,
  GetAgendaDateRange,
  GetTopicLocations,
  GetTopicTypes,
} from '@/data/api/Agenda'
import moment from 'moment'
import {TopicTypeModel} from '@/data/types/Topic'
import {TopicLocationModel} from '@/data/types/Location'
import {useCallback, useEffect, useState} from 'react'
import {useOnChange} from '@/hooks/useOnChange'

//1B AGENDA COMPONENT

interface PageProps {
  appData: DefaulLayoutDataProps | undefined
  agendaData: AgendaModel[]
  dateRangeData: string[]
  topicTypeData: TopicTypeModel[]
  locationData: TopicLocationModel[]
  initialFilters: any
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (context) => {
  try {
    const {date, q, location, type, platform} = context.query

    const [appData, dateRangeData, topicTypeData, locationData] = await Promise.all([
      DefaulLayoutData(),
      GetAgendaDateRange(),
      GetTopicTypes(),
      GetTopicLocations(true),
    ])

    const topicType = typeof type === 'string' ? type.split(',') : null

    const defaultDate = moment(dateRangeData[0]).utcOffset(UTC_OFFSET).format('YYYY-MM-DD')

    const eventDays = dateRangeData.map((day) =>
      moment(day).utcOffset(UTC_OFFSET).format('YYYY-MM-DD')
    )

    if (typeof date !== 'string' || !eventDays.includes(date)) {
      return {
        redirect: {
          destination: `/agenda?date=${defaultDate}`,
          permanent: false,
        },
      }
    }

    const sanitizedQuery = q ? decodeURIComponent(String(q)).replace(/'/g, '') : null

    const initialFilters: any = {
      date: date || defaultDate,
      location: location || null,
      topicType: topicType || null,
      search: sanitizedQuery,
      url: platform || null,
    }

    const agendaData = await GetAgendaByDay({
      filters: {...initialFilters, event: EVENT_CODE, tags: '1B:AGENDA'},
      isSearchTopic: true,
    })

    return {
      props: {
        appData: appData as DefaulLayoutDataProps,
        agendaData: Array.isArray(agendaData) ? agendaData : [],
        initialFilters,
        dateRangeData: Array.isArray(agendaData) ? dateRangeData : ([] as string[]),
        topicTypeData: Array.isArray(topicTypeData) ? topicTypeData : ([] as TopicTypeModel[]),
        locationData: Array.isArray(locationData) ? locationData : ([] as TopicLocationModel[]),
      },
    }
  } catch (error) {
    return {
      props: {
        appData: undefined,
        agendaData: [],
        initialFilters: {},
        dateRangeData: [],
        topicTypeData: [],
        locationData: [],
      },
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
}: PageProps) => {
  const router = useRouter()
  const [filters, setFilters] = useState(initialFilters)
  const [loading, setIsLoading] = useState<boolean>(false)

  useEffect(() => {
    if (!moment(filters.date, 'YYYY-MM-DD', true).isValid()) {
      const initDate = moment(dateRangeData[0]).format('YYYY-MM-DD')
      router.push(`/agenda?date=${initDate}`)
    }
  }, [filters.date, dateRangeData, router])

  const handleFilterChange = useCallback(
    (newFilters: any) => {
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
        platform:
          Array.isArray(newFilters.platform) && newFilters.platform.length > 0
            ? newFilters.platform.join(',')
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

      if (router.asPath !== `/agenda?${queryString}`) {
        router.push(`/agenda?${queryString}`)
      }
    },
    [dateRangeData, router]
  )

  useEffect(() => {
    handleFilterChange(filters)
  }, [filters, handleFilterChange])

  useOnChange(topicTypeData, () => {
    setIsLoading(false)
  })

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
                <NavHeader />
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
                  isLoading={loading}
                  setIsloading={setIsLoading}
                />
              </Container>
            </Row>
          </Container>
          {/* <FloatingButton /> */}
        </Layout>
      </div>
    </>
  )
}

export default Agenda
