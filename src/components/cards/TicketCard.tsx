import React, {ChangeEvent, useCallback, useMemo} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import {TicketListModel} from '../models/TicketModel'
import TicketDetailCard from './TicketDetailCard'
import PaginationHelper from '../tables/PaginationHelper'
import {useFilterState} from '@/hooks/useFilterState'
import {FilterModel} from '../models/FilterModel'
import {User} from '@/data/types/User'
import {useSelector} from 'react-redux'
import {RootState} from '@/setup/redux/RootReducer'
import {TextInput} from '../textInput/TextInput'

interface TicketCardProps {
  tickets: TicketListModel[]
  currentPageNumber?: number
  onFilter: (filter: FilterModel) => void
  initialFilters?: FilterModel
  isSharedTab?: boolean
  totalItems?: number

  handleShareTicket: (ticket: TicketListModel) => void
}

const TicketCard = ({
  tickets,
  handleShareTicket,
  isSharedTab,
  onFilter,
  initialFilters,
  totalItems,
  currentPageNumber,
}: TicketCardProps) => {
  const filterState = useFilterState(onFilter, {initialFilters})
  const user: User = useSelector((state: RootState) => state.auth?.auth?.user)

  const {
    sortColumn,
    setSortColumn,
    pageNumber,
    pageSize,
    setPageSize,
    setPageNumber,
    setSearch,
    search,
    clearFilters,
    hasFilters,
    advancedFilters,
  } = filterState

  const handleChangePageNumber = useCallback(
    (pageNumber: number) => {
      setPageNumber(pageNumber)
    },
    [setPageNumber]
  )

  const handleChangePageSize = useCallback(
    (size: number) => {
      setPageSize(size)
    },
    [setPageSize]
  )
  const renderTicketCard = useCallback(
    (ticket: TicketListModel, index: number) => {
      return (
        <Col
          key={index}
          lg={3}
          xl={3}
          md={4}
          sm={8}
          xs={12}
          onClick={() => {
            if (user?.code === ticket?.mainCustomerCode) {
              handleShareTicket && handleShareTicket(ticket)
            }
          }}
          className={``}
        >
          <div className='m-2 card-ticket shadow'>
            <TicketDetailCard
              ticket={ticket}
              index={index}
              isSharedTab={isSharedTab}
              handleShareTicket={handleShareTicket}
            />
          </div>
        </Col>
      )
    },
    [handleShareTicket]
  )

  const handleSearchChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      setSearch(e.target.value)
    },
    [setSearch]
  )

  const searchAction = useMemo(() => {
    return (
      <div className='w-100'>
        <div className='table-left-toolbar'>
          <TextInput
            className='filter-table-search-input'
            noMargin
            placeholder='Search'
            value={search}
            onChange={handleSearchChange}
          />
        </div>
      </div>
    )
  }, [search])
  return (
    <Container fluid={'xl'} className='my-3 px-0'>
      <Row className='mb-3'>
        <div className='table-action-header-left'>{searchAction}</div>
      </Row>
      <Row className='g-3'>
        {tickets.map((_ticket, i) => {
          return renderTicketCard(_ticket, i)
        })}
      </Row>
      <Row>
        <Col>
          <PaginationHelper
            currentPageNumber={currentPageNumber || pageNumber}
            currentPageSize={pageSize}
            onChangePageNumber={handleChangePageNumber}
            onChangePageSize={handleChangePageSize}
            total={totalItems}
          />
        </Col>
      </Row>
    </Container>
  )
}

export default TicketCard
