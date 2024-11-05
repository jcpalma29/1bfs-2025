import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import NavPills from '../navPills/NavPills'
import { AgendaModel } from '@/data/types/Agenda'
import { TreeSelect } from '../inputs/TreeSelect/TreeSelect'
import { ApiTree } from '../utils/Tree/ApiTree'
import { GetTopicLocations, GetTopicTypes } from '@/data/api/Agenda'
import { TopicTypeModel } from '@/data/types/Topic'
import { TopicLocationModel } from '@/data/types/Location'
import { monumentExtendedRegular, robotoCondensedBold } from '@/utils/Fonts'
import AgendaNavPane from '../navPills/AgendaNavPane'

interface AgendaListProps {
  data?: AgendaModel[]
  eventDates: string[]
  isLoading?: boolean
  onFilterChange: (filters: any) => void
  initialFilters?: any
}

const AgendaList = ({
  data,
  isLoading,
  initialFilters,
  onFilterChange,
  eventDates,
}: AgendaListProps) => {
  const [topicTypes, setTopicTypes] = useState<TopicTypeModel[]>([])
  const [locations, setLocations] = useState<TopicLocationModel[]>([])
  const [selectedTypes, setSelectedTypes] = useState<string[]>(initialFilters?.topicType || [])
  const [selectedLoc, setSelectedLoc] = useState<string[]>(initialFilters?.location || [])
  const [search, setSearch] = useState(initialFilters?.search || '')
  const [selectedDate, setSelectedDate] = useState(initialFilters?.date || '')


  // TODOC: Convert to SSR
  //Move to advfiltercomponent
  useEffect(() => {
    const fetchData = async () => {
      const [topicTypesRes, locationsRes] = await Promise.all([GetTopicTypes(), GetTopicLocations()])
      setTopicTypes(topicTypesRes)
      setLocations(locationsRes)
    }
    fetchData()
  }, [])

  const handleSubmitFilter = useCallback(
    (date: string) => {
      setSelectedDate(date)
      onFilterChange({
        search,
        location: selectedLoc,
        topicType: selectedTypes,
        date,
      })
    },
    [search, selectedLoc, selectedTypes, onFilterChange]
  )

  useEffect(() => {
    handleSubmitFilter(selectedDate)
  }, [search, selectedLoc, selectedTypes, selectedDate, handleSubmitFilter])

  const handleResetFilter = useCallback(() => {
    setSearch('')
    setSelectedLoc([])
    setSelectedTypes([])
    setSelectedDate(initialFilters.date || '') 
    onFilterChange({ date: initialFilters.date, location: [], topicType: [], search: '' })
  }, [initialFilters.date, onFilterChange])

  const locationItems = useMemo(() => new ApiTree(locations).getTreeSelectItems(), [locations])
  const topicTypeItems = useMemo(() => new ApiTree(topicTypes).getTreeSelectItems(), [topicTypes])

  const advancedFilterInputs = (
    <>
      <TreeSelect
        label='Location'
        hasNone
        items={locationItems}
        onChange={(loc: string[]) => setSelectedLoc(loc)}
        values={selectedLoc}
        className='w-100 px-3'
        radioName='parentCode'
        labelClassName={`${robotoCondensedBold.className} text-uppercase`}
      />
      <TreeSelect
        label='Topic Types'
        items={topicTypeItems}
        onChange={(types: string[]) => setSelectedTypes(types)}
        values={selectedTypes}
        className='w-100 px-3'
        labelClassName={`${robotoCondensedBold.className} text-uppercase`}
      />
    </>
  )

  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row>
              <Col>
                <h3 className={`${monumentExtendedRegular.className} mb-4`}>AGENDA</h3>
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
                  advancedFilters={advancedFilterInputs}
                  resetAdvFilter={handleResetFilter}
                  handleSubmitFilter={(filters) => handleSubmitFilter(filters.date ?? '')}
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
