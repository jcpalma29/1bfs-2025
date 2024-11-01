import React, {useCallback, useEffect, useMemo, useState} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import {AgendaModel} from '@/data/types/Agenda'
import {FilterModel} from '../models/FilterModel'
import NavPills from '../navPills/NavPills'
import AgendaNavPane from '../navPills/AgendaNavPane'
import {TreeSelect} from '../inputs/TreeSelect/TreeSelect'
import {ApiTree} from '../utils/Tree/ApiTree'
import {TopicTypeModel} from '@/data/types/Topic'
import {GetTopicLocations, GetTopicTypes} from '@/data/api/Agenda'
import {useFilterState} from '@/hooks/useFilterState'
import {monumentExtendedRegular, robotoCondensedBold} from '@/utils/Fonts'
import {TopicLocationModel} from '@/data/types/Location'

interface AgendaListProps {
  data?: AgendaModel[]
  isLoading?: boolean
  eventDates?: string[]
  onSelect?: (date: string | null) => void
  onFilter: (filter: FilterModel) => void
  initialFilters?: FilterModel
}

const AgendaList = ({
  data,
  eventDates,
  onSelect,
  isLoading,
  initialFilters,
  onFilter,
}: AgendaListProps) => {
  const [topicTypes, setTopicTypes] = useState<TopicTypeModel[]>([])
  const [locations, setLocations] = useState<TopicLocationModel[]>([])
  const filterState = useFilterState(onFilter, {initialFilters})
  const [selectedTypes, setSelectedTypes] = useState<string[]>([])
  const [selectedLoc, setSelectedLoc] = useState<string[]>([])
  const {setAdvancedFilterValue, clearFilters} = filterState

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [topicTypesRes, locationsRes] = await Promise.all([
          GetTopicTypes(),
          GetTopicLocations(),
        ])
        setTopicTypes(topicTypesRes)
        setLocations(locationsRes)
      } catch (error) {
        console.error('Failed:', error)
      }
    }
    fetchData()
  }, [])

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

  const handleSubmitFilter = useCallback(() => {
    setAdvancedFilterValue('location', selectedLoc[0])
    setAdvancedFilterValue('topicType', selectedTypes)
  }, [selectedLoc, selectedTypes, setAdvancedFilterValue])

  const handleResetFilter = useCallback(() => {
    clearFilters()
    setSelectedLoc([])
    setSelectedTypes([])
  }, [clearFilters])

  return (
    <Container fluid className='px-0 bg-white'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row>
              <Col>
                <h3 className={` ${monumentExtendedRegular.className} mb-4`}>AGENDA</h3>
              </Col>
            </Row>
            <Row className='mb-5'>
              <Col>
                <NavPills
                  items={data ?? []}
                  itemKeys={eventDates ?? []}
                  renderTabContent={(item: AgendaModel[], index) => (
                    <AgendaNavPane agenda={item} idx={index} />
                  )}
                  isLoading={isLoading}
                  onSelectKey={onSelect}
                  onFilter={onFilter}
                  handleSubmitFilter={handleSubmitFilter}
                  initialFilters={initialFilters}
                  customLabel='DAY'
                  advancedFilters={advancedFilterInputs}
                  resetAdvFilter={handleResetFilter}
                  setAdvancedFilterValue={setAdvancedFilterValue}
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
