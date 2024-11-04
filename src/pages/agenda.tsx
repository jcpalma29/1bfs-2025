/* eslint-disable react-hooks/exhaustive-deps */
import { GetServerSideProps } from 'next'
import { useCallback, useEffect, useState } from 'react'
import { Layout } from '@/components/Layout'
import { Col, Container, Row } from 'react-bootstrap'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import { DefaulLayoutData, DefaulLayoutDataProps } from '@/data'
import { MetaCustomHead } from '@/components/MetaHead'
import { NavHeader } from '@/components/layouts/header/NavHeader'
import AgendaList from '@/components/home/AgendaList'
import { EVENT_CODE } from '@/config/env'
import { FilterModel } from '@/components/models/FilterModel'
import { AgendaModel } from '@/data/types/Agenda'
import { GetAgendaByDay, GetAgendaDateRange } from '@/data/api/Agenda'
import { useAlerts } from '@/components/alerts/useAlerts'
import { useRouter } from 'next/router'

interface PageProps {
  appData: DefaulLayoutDataProps | undefined
  agendaData: AgendaModel[]
  dateRangeData: string[]
  initialFilters: FilterModel
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (context) => {
  try {
    const appData = await DefaulLayoutData()
    const dateRangeData = await GetAgendaDateRange()
    const filtersParam = context.query.filters as string | undefined

    const filters = new URLSearchParams(filtersParam ? decodeURIComponent(filtersParam) : '')

    const initialFilters: any = {
      date: filters.get('date') || dateRangeData[0],
      eventCode: filters.get('eventCode') || EVENT_CODE,
      location: filters.get('location') || null,
      topicType: filters.get('topicType') || null,
      search: filters.get('search') || null,
    }

    const agendaData = await GetAgendaByDay({ filters: initialFilters, isSearchTopic: true })

    return { props: { appData, agendaData, dateRangeData, initialFilters } }
  } catch (error) {
    return {
      notFound: true,
    }
  }
}

const Agenda = ({ appData, agendaData, dateRangeData, initialFilters }: PageProps) => {
  const [selectedDate, setSelectedDate] = useState<string | null>(dateRangeData?.[0] || null)
  const [currentAgendaData, setCurrentAgendaData] = useState<AgendaModel[]>(agendaData)
  const [loading, setLoading] = useState(false)
  const { pushError } = useAlerts()
  const router = useRouter()

  const fetchAgendaData = useCallback(async (newFilters: FilterModel) => {
    setLoading(true)
    try {
      const result = await GetAgendaByDay({ filters: newFilters.filters, isSearchTopic: true })
      setCurrentAgendaData(result)
    } catch (error: any) {
      pushError(error)
    } finally {
      setLoading(false)
    }
  }, [pushError])



  const updateFilter = useCallback((overrideFilter: FilterModel) => {
    const appliedFilter = {
      ...overrideFilter,
      filters: {
        ...overrideFilter.filters,
        date: selectedDate || dateRangeData[0],
        event: EVENT_CODE,
      },
      isSearchTopic: true,
    }

    const query = new URLSearchParams()
    Object.entries(appliedFilter.filters || {}).forEach(([key, value]) => {
      if (typeof value === 'string' && value) query.set(key, value)
    })

    router.push(`/agenda?${query.toString()}`, undefined, { shallow: true })
    fetchAgendaData(appliedFilter)
  }, [fetchAgendaData, selectedDate, dateRangeData])

  const handleDateSelect = useCallback((currentDate: string | null) => {
    setSelectedDate(currentDate)
    updateFilter({ filters: { date: currentDate, event: EVENT_CODE } })
  }, [updateFilter])

  useEffect(() => {
    if (selectedDate) {
      const initialFilter: any = {
        filters: {
          date: selectedDate,
          event: EVENT_CODE,
        },
        isSearchTopic: true,
      }
      fetchAgendaData(initialFilter)
    }
  }, [selectedDate, fetchAgendaData])

  return (
    <>
      <MetaCustomHead title="1 Billion Followers Summit - Agenda" description="SHARE YOUR VISION WITH THE WORLD..." />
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
                  data={currentAgendaData}
                  eventDates={dateRangeData}
                  onSelect={handleDateSelect}
                  initialFilters={initialFilters}
                  onFilter={updateFilter}
                  isLoading={loading}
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
