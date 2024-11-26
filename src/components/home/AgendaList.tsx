import React, {useCallback, useEffect, useState} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import NavPills from '../navPills/NavPills'
import {AgendaModel} from '@/data/types/Agenda'
import {TopicTypeModel} from '@/data/types/Topic'
import {TopicLocationModel} from '@/data/types/Location'
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import AgendaNavPane from '../navPills/AgendaNavPane'

interface AgendaListProps {
  data?: AgendaModel[]
  eventDates: string[]
  isLoading?: boolean
  onFilterChange: (filters: any) => void
  initialFilters?: any
  topicTypes: TopicTypeModel[]
  locations: TopicLocationModel[]
  agendaUrl: string
}

const AgendaList = ({
  data,
  isLoading,
  initialFilters,
  onFilterChange,
  eventDates,
  topicTypes,
  locations,
  agendaUrl,
}: AgendaListProps) => {
  const [search, setSearch] = useState(initialFilters?.search || '')
  const [selectedDate, setSelectedDate] = useState(initialFilters?.date || '')
  const [location, setLocations] = useState<string[]>([])
  const [types, setTypes] = useState<string[]>([])
  const [currentAgendaUrl, setCurrentAgendaUrl] = useState(agendaUrl)


  const handleSubmitFilter = useCallback(
    (filters: {date?: string | null; location?: string[] | null; topicType?: string[] | null}) => {
      setLocations(filters.location ?? [])
      setTypes(filters.topicType ?? [])
      setSelectedDate(filters.date ?? '')
      onFilterChange({
        search,
        location: filters.location || [],
        topicType: filters.topicType || [],
        date: filters.date,
      })
    },
    [search, onFilterChange]
  )

  useEffect(() => {
    handleSubmitFilter({date: selectedDate, location: location, topicType: types})
  }, [search, selectedDate, handleSubmitFilter, location, types])

  const handleResetFilter = useCallback(() => {
    setTypes([])
    onFilterChange({date: initialFilters.date, topicType: null, location: initialFilters.location})
  }, [initialFilters.date, initialFilters.location, onFilterChange])

  useEffect(() => {
    if (agendaUrl !== currentAgendaUrl) {
      setCurrentAgendaUrl(agendaUrl) 
      setSearch('')
    }
  }, [agendaUrl, currentAgendaUrl])
  
  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-0 p-sm-4 my-5' fluid='xl'>
            <Row>
              <Col>
                <h3 className={`${monumentExtendedRegular.className} mb-4`}>{data && data.length > 0 ? data[0].name: 'AGENDA'}</h3>
              </Col>
            </Row>
            <Row className='mb-4'>
              <Col>
                <h3 className={` ${robotoCondensed.className}`}>
                  {`Exciting sessions are on the horizon - stay tuned as we reveal more inspiring experiences!`}
                </h3>
              </Col>
            </Row>
            <Row className='mb-5'>
              <Col>
                <NavPills
                  items={data ?? []}
                  renderTabContent={(item: AgendaModel[], index) => (
                    <AgendaNavPane agenda={item} idx={index} />
                  )}
                  isLoading={isLoading}
                  search={search}
                  itemKeys={eventDates}
                  onSearchChange={setSearch}
                  resetAdvFilter={handleResetFilter}
                  handleSubmitFilter={handleSubmitFilter}
                  topicTypes={topicTypes}
                  locations={locations}
                  agendaUrl={agendaUrl}
                />
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default AgendaList
