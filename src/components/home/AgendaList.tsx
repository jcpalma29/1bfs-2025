/* eslint-disable react-hooks/exhaustive-deps */
import React, {useCallback, useEffect, useState} from 'react'
import {Button, Col, Container, Row} from 'react-bootstrap'
import NavPills from '../navPills/NavPills'
import {AgendaModel} from '@/data/types/Agenda'
import {TopicTypeModel} from '@/data/types/Topic'
import {TopicLocationModel} from '@/data/types/Location'
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import AgendaNavPane from '../navPills/AgendaNavPane'
import Link from 'next/link'
// import Link from 'next/link'

interface AgendaListProps {
  data?: AgendaModel[]
  eventDates: string[]
  isLoading?: boolean
  onFilterChange: (filters: any) => void
  initialFilters?: any
  topicTypes: TopicTypeModel[]
  locations: TopicLocationModel[]
  isPlatform?: boolean
  platforms?: AgendaModel[]
  setIsloading?: (load: boolean) => void
}

const AgendaList = ({
  data,
  isLoading,
  initialFilters,
  onFilterChange,
  eventDates,
  topicTypes,
  locations,
  isPlatform = false,
  platforms,
  setIsloading,
}: AgendaListProps) => {
  const [search, setSearch] = useState(initialFilters?.search || '')
  const [selectedDate, setSelectedDate] = useState(initialFilters?.date || '')
  const [location, setLocations] = useState<string[]>([])
  const [platform, setPlatforms] = useState<string[]>([])
  const [types, setTypes] = useState<string[]>([])

  const handleSubmitFilter = useCallback(
    (filters: {
      date?: string | null
      location?: string[] | null
      topicType?: string[] | null
      platform?: string[] | null
    }) => {
      setLocations(filters.location ?? [])
      setTypes(filters.topicType ?? [])
      setPlatforms(filters.platform ?? [])
      setSelectedDate(filters.date ?? '')
      onFilterChange({
        search,
        location: filters.location || [],
        topicType: filters.topicType || [],
        platform: filters.platform || [],
        date: filters.date,
      })
    },
    [search, onFilterChange]
  )

  useEffect(() => {
    handleSubmitFilter({
      date: selectedDate,
      location: location,
      topicType: types,
      platform: platform,
    })
  }, [search, selectedDate, handleSubmitFilter, location, types])

  const handleResetFilter = useCallback(() => {
    setTypes([])
    onFilterChange({
      date: initialFilters.date,
      topicType: null,
      location: initialFilters.location,
      platform: initialFilters.platform,
    })
  }, [initialFilters.date, initialFilters.location, onFilterChange])

  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-0 p-sm-4 my-5' fluid='xl'>
            <Row>
              <Col className='d-flex  mb-4'>
                <h3
                  className={`${monumentExtendedRegular.className} me-3 align-content-center mb-0`}
                >
                  {isPlatform ? '1B SPACES' : '1B AGENDA'}
                </h3>
                {/* {isPlatform ? null : (
                  <Link
                    href='https://1bfs-resources.pages.dev/agenda/1BFS-Agenda-v1.pdf '
                    target='_blank'
                  >
                    <Button
                      className='text-white nav-booking'
                      size='sm'
                      style={{backgroundColor: '#29a28d', padding: '3px 20px'}}
                    >
                      <span className={`${robotoCondensed.className}`}>DOWNLOAD AGENDA AS PDF</span>
                    </Button>
                  </Link>
                )} */}
              </Col>
            </Row>
            <Row className='mb-4'>
              <Col>
                <h4 className={` ${robotoCondensed.className}`}>
                  {/* {`Exciting sessions are on the horizon - stay tuned as we reveal more inspiring experiences!`} */}
                  {`Featuring your favorite platforms, live at the 1B Summit. Each platform will host its own dedicated space, bringing you a unique agenda filled with engaging sessions, interactive activities, and exclusive insights. Discover the latest trends and witness the innovation driving the future of the digital world-all under one roof. Exciting sessions are on the horizon - stay tuned as we reveal more inspiring experiences!`}
                </h4>
              </Col>
            </Row>
            <Row className='mb-5'>
              <Col>
                <NavPills
                  items={data ?? []}
                  renderTabContent={(item: AgendaModel[], index) => (
                    <AgendaNavPane agenda={item} idx={index} isPlatform={isPlatform} />
                  )}
                  isLoading={isLoading}
                  search={search}
                  itemKeys={eventDates}
                  onSearchChange={setSearch}
                  resetAdvFilter={handleResetFilter}
                  handleSubmitFilter={handleSubmitFilter}
                  topicTypes={topicTypes}
                  locations={locations}
                  isPlatform={isPlatform}
                  platforms={platforms}
                  setIsloading={setIsloading}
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
