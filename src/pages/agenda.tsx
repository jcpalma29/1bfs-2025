import { useCallback, useEffect, useState } from 'react'
import { Layout } from '@/components/Layout'
import { Col, Container, Row } from 'react-bootstrap'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import { DefaulLayoutData, DefaulLayoutDataProps } from '@/data'
import { MetaCustomHead } from '@/components/MetaHead'
import { NavHeader } from '@/components/layouts/header/NavHeader'
import AgendaList from '@/components/home/AgendaList'
import { EVENT_CODE } from '@/config/env'
import { actions as agendaActions } from '@/redux/AgendaRedux'
import { useAppDispatch, useAppSelector } from '@/setup/redux/Store'
import { RootState } from '@/setup/redux/RootReducer'
import { FilterModel } from '@/components/models/FilterModel'
import { useAlerts } from '@/components/alerts/useAlerts'

interface PageProps {
  appData?: DefaulLayoutDataProps
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    return { props: { appData } }
  } catch (er) {
    return { props: { appData: null } }
  }
}

export default function Agenda({ appData }: PageProps) {
  const [dateRangeData, setDateRangeData] = useState<string[]>([])
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const { pushError } = useAlerts()
  const dispatch = useAppDispatch()


  useEffect(() => {
    dispatch(agendaActions.getAgendaDateRange())
  }, [dispatch])

  const dateRange = useAppSelector((state: RootState) => state.agenda?.dateRange)
  const agenda = useAppSelector((state: RootState) => state.agenda?.agenda)
  const loading = useAppSelector((state: RootState) => state.agenda?.loading)

  useEffect(() => {
    if (dateRange && dateRange.length > 0) {
      setDateRangeData(dateRange)
    }
  }, [dateRange])

  const handleDateSelect = (currentDate: string | null) => {
    setSelectedDate(currentDate)
  }

  const getAgenda = useCallback(
    (filter?: any, isSearch = false) => {
      dispatch(agendaActions.getAgenda(filter, isSearch))
    },
    [dispatch]
  )

  const onRefresh = useCallback(
    (overrideFilter?: FilterModel) => {
      if (dateRange && dateRange.length > 0) {
        try {
          const appliedFilter = {
            ...overrideFilter,
            filters: {
              ...overrideFilter?.filters,
              date: selectedDate || dateRange[0],
              event: EVENT_CODE,
            },
            isSearchTopic: true,
          }
          getAgenda(appliedFilter, true)
        } catch (e: any) {
          pushError(e)
        }
      }
    },
    [dateRange, selectedDate, getAgenda, pushError]
  )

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
                  data={agenda}
                  eventDates={dateRangeData}
                  onSelect={handleDateSelect}
                  initialFilters={{ filters: { date: dateRangeData[0], event: EVENT_CODE } }}
                  onFilter={onRefresh}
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
