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
  GetPlatformList,
  GetTopicLocations,
  GetTopicTypes,
} from '@/data/api/Agenda'
import moment from 'moment'
import {TopicTypeModel} from '@/data/types/Topic'
import {TopicLocationModel} from '@/data/types/Location'
import {useCallback, useEffect, useState} from 'react'
import {useOnChange} from '@/hooks/useOnChange'

//1B PLATFORM COMPONENT

interface PageProps {
  appData: DefaulLayoutDataProps | undefined
  agendaData: AgendaModel[]
  dateRangeData: string[]
  topicTypeData: TopicTypeModel[]
  locationData: TopicLocationModel[]
  initialFilters: any
  eventPlatformList: AgendaModel[]
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (context) => {
  try {
    const {date, q, location, type, platform} = context.query

    const [appData, dateRangeData, topicTypeData, locationData, eventPlatform] = await Promise.all([
      DefaulLayoutData(),
      GetAgendaDateRange(),
      GetTopicTypes(),
      GetTopicLocations(true),
      GetPlatformList(),
    ])

    const topicType = typeof type === 'string' ? type.split(',') : null

    const defaultDate = moment(dateRangeData[0] as string)
      .utcOffset(UTC_OFFSET)
      .format('YYYY-MM-DD')
    const defaultPlatform = eventPlatform[0]?.url || ''

    const isValidDate = date && moment(date, 'YYYY-MM-DD', true).isValid()

    if (!isValidDate) {
      return {
        redirect: {
          destination: `/1b-spaces?date=${defaultDate}&platform=${defaultPlatform}`,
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
      url: platform || null,
    }

    const agendaData = await GetAgendaByDay({
      filters: {...initialFilters, event: EVENT_CODE, tags: '1B:PLATFORM'},
      isSearchTopic: true,
    })

    return {
      props: {
        appData: appData as DefaulLayoutDataProps,
        agendaData: Array.isArray(agendaData) ? agendaData : [],
        initialFilters,
        dateRangeData: Array.isArray(dateRangeData) ? (dateRangeData as string[]) : [],
        topicTypeData: Array.isArray(topicTypeData) ? (topicTypeData as TopicTypeModel[]) : [],
        locationData: Array.isArray(topicTypeData) ? (locationData as TopicLocationModel[]) : [],
        eventPlatformList: Array.isArray(eventPlatform) ? eventPlatform : [],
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
        eventPlatformList: [],
      },
    }
  }
}

const Platform = ({
  appData,
  agendaData,
  initialFilters,
  dateRangeData,
  topicTypeData,
  locationData,
  eventPlatformList,
}: PageProps) => {
  const router = useRouter()
  const [filters, setFilters] = useState(initialFilters)
  const [loading, setIsLoading] = useState<boolean>(false)

  useEffect(() => {
    if (!moment(filters.date, 'YYYY-MM-DD', true).isValid()) {
      const initDate = moment(dateRangeData[0]).format('YYYY-MM-DD')
      const defaultPlatform = eventPlatformList[0].url
      router.push(`/1b-spaces?date=${initDate}&platform=${defaultPlatform}`)
    }
  }, [filters.date, dateRangeData, router, eventPlatformList])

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
            : eventPlatformList[0].url,
        type:
          Array.isArray(newFilters.topicType) && newFilters.topicType.length > 0
            ? newFilters.topicType.join(',')
            : undefined,
      }

      const queryString = Object.entries(query)
        .filter(([, value]) => value != null && value !== '')
        .map(([key, value]) => `${key}=${value}`)
        .join('&')

      if (router.asPath !== `/1b-spaces?${queryString}`) {
        router.push(`/1b-spaces?${queryString}`)
      }
    },
    [dateRangeData, eventPlatformList, router]
  )

  useOnChange(topicTypeData, () => {
    setIsLoading(false)
  })

  useEffect(() => {
    handleFilterChange(filters)
  }, [filters, handleFilterChange])

  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - 1B - Spaces'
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
                  platforms={eventPlatformList}
                  isPlatform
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

export default Platform
