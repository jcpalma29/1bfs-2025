import { GetServerSideProps } from 'next'
import { useRouter } from 'next/router'
import { Layout } from '@/components/Layout'
import { Col, Container, Row } from 'react-bootstrap'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import { DefaulLayoutData, DefaulLayoutDataProps } from '@/data'
import { MetaCustomHead } from '@/components/MetaHead'
import { NavHeader } from '@/components/layouts/header/NavHeader'
import AgendaList from '@/components/home/AgendaList'
import { EVENT_CODE } from '@/config/env'
import { AgendaModel } from '@/data/types/Agenda'
import { GetAgendaByDay, GetAgendaDateRange, GetTopicLocations, GetTopicTypes } from '@/data/api/Agenda'
import moment from 'moment'
import { TopicTypeModel } from '@/data/types/Topic'
import { TopicLocationModel } from '@/data/types/Location'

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
    const appData = await DefaulLayoutData()
    const dateRangeData = await GetAgendaDateRange()
    const topicTypeData = await GetTopicTypes()
    const locationData = await GetTopicLocations()
    const { date, q, location, type } = context.query
    
    const topicType = typeof type === 'string' ? type.split(',') : null

    const initialFilters: any = {
      date: date || dateRangeData[0],
      location: location || null,
      topicType: topicType || null,
      search: q || null,
    }

    const agendaData = await GetAgendaByDay({
      filters: { ...initialFilters, event: EVENT_CODE },
      isSearchTopic: true,
    })

    return { props: { appData, agendaData, initialFilters, dateRangeData, topicTypeData, locationData } }
  } catch (error) {
    return {
      notFound: true,
    }
  }
}

const Agenda = ({ appData, agendaData, initialFilters, dateRangeData, topicTypeData, locationData }: PageProps) => {
  const router = useRouter()

  const handleFilterChange = (newFilters: any) => {
    const selectedDate = moment(newFilters.date).format('YYYY-MM-DD')


    const query: Record<string, string | undefined> = {
      date: selectedDate || dateRangeData[0],
      q: newFilters.search || undefined,
      location: newFilters.location?.length ? newFilters.location.join(',') : undefined,
      type: newFilters.topicType?.length ? newFilters.topicType.join(',') : undefined,
    }

    const queryString = Object.entries(query)
      .filter(([, value]) => value != null && value !== '')
      .map(([key, value]) => `${key}=${value}`)
      .join('&')

    if (router.asPath !== `/agenda?${queryString}`) {
      router.push(`/agenda?${queryString}`)
    }
  }

  return (
    <>
      <MetaCustomHead
        title="1 Billion Followers Summit - Agenda"
        description="SHARE YOUR VISION WITH THE WORLD..."
      />
      <div className="bg-linear">
        <Layout appData={appData}>
          <Container fluid>
            <Row>
              <Col>
                <NavHeader />
              </Col>
            </Row>
            <Row>
              <Container className="mt-4 agenda-page-white">
                <AgendaList
                  data={agendaData}
                  onFilterChange={handleFilterChange}
                  initialFilters={initialFilters}
                  eventDates={dateRangeData}
                  topicTypes={topicTypeData}
                  locations={locationData}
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
