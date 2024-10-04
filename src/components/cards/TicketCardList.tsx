import React, {ChangeEvent, useCallback, useMemo} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import {TicketListModel} from '../models/TicketModel'
import TicketDetailCard from './TicketDetailCard'
import PaginationHelper from '../tables/PaginationHelper'
import {useFilterState} from '@/hooks/useFilterState'
import {FilterModel} from '../models/FilterModel'
import {User} from '@/data/types/User'
import {RootState} from '@/setup/redux/RootReducer'
import {TextInput} from '../textInput/TextInput'
import {robotoCondensed} from '@/utils/Fonts'
import {useAppSelector} from '@/setup/redux/Store'

interface TicketCardListProps {
  tickets: TicketListModel[]
  currentPageNumber?: number
  onFilter: (filter: FilterModel) => void
  initialFilters?: FilterModel
  isSharedTab?: boolean
  totalItems?: number

  handleShareTicket: (ticket: TicketListModel) => void
}

const TicketCardList = ({
  tickets,
  handleShareTicket,
  isSharedTab,
  onFilter,
  initialFilters,
  totalItems,
  currentPageNumber,
}: TicketCardListProps) => {
  const filterState = useFilterState(onFilter, {initialFilters})
  const user: User = useAppSelector((state: RootState) => state.auth?.auth?.user)

  const {pageNumber, pageSize, setPageSize, setPageNumber, setSearch, search} = filterState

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
          sm={6}
          xs={12}
          onClick={() => {
            if (user?.code === ticket?.mainCustomerCode) {
              handleShareTicket && handleShareTicket(ticket)
            }
          }}
          className={``}
        >
          <div className='mt-2 mx-2 card-ticket shadow'>
            <TicketDetailCard
              ticket={ticket}
              index={index}
              isSharedTab={isSharedTab}
              handleShareTicket={handleShareTicket}
            />
          </div>
          {isSharedTab ? (
            <div className='mx-2'>
              <Container className='justify-content-end  d-flex h-25px'>
                <Row className=' justify-content-end'>
                  <Col
                    className={`me-2 card-btn px-4 d-flex justify-content-center align-items-center`}
                  >
                    <h6 className={`text-center ls-3 mb-0 fs-12px ${robotoCondensed.className}`}>
                      REVOKE
                    </h6>
                  </Col>
                </Row>
              </Container>
            </div>
          ) : user?.code === ticket?.mainCustomerCode ? (
            <div className='mx-2'>
              <Container className='justify-content-end  d-flex h-25px'>
                <Row className=' justify-content-end'>
                  <Col
                    className={`me-2 card-btn px-4 d-flex justify-content-center align-items-center`}
                  >
                    <h6 className={`text-center ls-3 mb-0 fs-12px ${robotoCondensed.className}`}>
                      SHARE
                    </h6>
                  </Col>
                </Row>
              </Container>
            </div>
          ) : null}
        </Col>
      )
    },
    [handleShareTicket, isSharedTab, user?.code]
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
  }, [handleSearchChange, search])
  return (
    <Container fluid={'xl'} className='my-3 px-0'>
      <Row className='mb-5'>
        <div className='table-action-header-left'>{searchAction}</div>
      </Row>
      <Row className='g-3'>
        {tickets.map((_ticket, i) => {
          return renderTicketCard(_ticket, i)
        })}
      </Row>
      <Row className='mt-5'>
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

export default TicketCardList
