/* eslint-disable react-hooks/exhaustive-deps */
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {Col, Collapse, Container, Row} from 'react-bootstrap'
import {useCallback, useEffect, useState} from 'react'
import clsx from 'clsx'
import {robotoCondensed} from '@/utils/Fonts'
import {FilterModel} from '@/components/models/FilterModel'
import {TicketListModel} from '@/components/models/TicketModel'
import {GlobalSearchModel} from '@/components/models/GlobalSearchModel'
import {Layout} from '@/components/Layout'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {GetTicketList, ShareTicket} from '@/redux/axiosCrud'
import {ShareTicketTable} from '@/components/tables/ShareTable.tsx/ShareTable'
import {useRouter} from 'next/navigation'
import {RootState} from '@/setup/redux/RootReducer'
import {useAlerts} from '@/components/alerts/useAlerts'
import {KTSVG} from '@/components/icon/KSTVG'
import {EVENT_CODE} from '@/config/env'
import {useAppSelector} from '@/setup/redux/Store'
import {TicketShareModal} from '@/components/modals/TicketShareModal'
import {useModalState} from '@/components/modals/useModalState'
import TicketCardList from '@/components/cards/TicketCardList'
import {MetaCustomHead} from '@/components/MetaHead'
import {AgendaModel} from '@/data/types/Agenda'
import {GetAgendaList} from '@/data/api/Agenda'

interface PageProps {
  appData?: DefaulLayoutDataProps
  eventAgendaList: AgendaModel[]
}

// For Footer Icons
export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const eventAgenda = await GetAgendaList()

    return {props: {appData, eventAgendaList: eventAgenda}}
  } catch (er) {
    return {}
  }
}

const TicketPage = ({appData, eventAgendaList}: PageProps) => {
  const [eventKey, setEventKey] = useState<string>('tickets')
  const [tickets, setTickets] = useState<GlobalSearchModel<TicketListModel>>()
  const [currentTableKey, setTableKey] = useState('001')
  const [isTicketsLoading, setTicketsLoading] = useState<boolean>(true)
  const [pageLoad, setPageLoad] = useState<boolean>(true)
  const router = useRouter()
  const auth = useAppSelector((state: RootState) => state.auth?.auth)
  const {pushError, push} = useAlerts()

  const INITIAL_FILTERS: FilterModel = {
    filters: {
      search: '',
      status: [],
    },
  }

  const [ticketCode, setTicketCode] = useState('')
  const [selectedTicket, setSelectedTicket] = useState<TicketListModel>()

  const {isOpen: isModalOpen, open: openModal, hide: hideModal} = useModalState()

  const handleShareTicket = useCallback(
    (ticket: TicketListModel) => {
      setTicketCode(ticket.code)
      setSelectedTicket(ticket)
      openModal()
    },
    [openModal]
  )
  const onRefresh = useCallback(
    async (overrideFilter?: FilterModel) => {
      const appliedFilter = {
        ...overrideFilter,
        filters: {
          ...overrideFilter?.filters,
          status: overrideFilter?.filters?.status || [],
          event: EVENT_CODE,
        },
      }
      if (currentTableKey === '001') {
        appliedFilter.filters.status = ['active', 'confirmed', 'printed', 'downloadble']
      } else if (currentTableKey === '002') {
        appliedFilter.filters.status = ['sent', 'shared']
      }
      try {
        const {data} = await GetTicketList(appliedFilter)
        setTickets(data)
        setTicketsLoading(false)
      } catch (e: any) {
        pushError(e)
        setTicketsLoading(false)
      }
    },
    [currentTableKey]
  )
  const onShareTicket = useCallback(
    async (firstName: string, lastName: string, email: string) => {
      if (ticketCode) {
        try {
          const payload = {
            firstName,
            lastName,
            email,
            ticketCode,
          }
          await ShareTicket(payload)
          hideModal()
          push({
            message: `Successfully shared the ticket`,
            variant: 'success',
            timeout: 3000,
          })
          onRefresh?.()
        } catch (e: any) {
          pushError(e)
        }
      }
    },
    [hideModal, onRefresh, push, pushError, ticketCode]
  )

  const [filter, setFilter] = useState<FilterModel>(INITIAL_FILTERS)

  useEffect(() => {
    if (!auth?.token) {
      router.push('/')
      return
    } else setPageLoad(false)

    const appliedFilter = {
      ...filter,
      filters: {
        ...filter.filters,
        status: filter.filters?.status || [],
      },
    }

    if (currentTableKey === '001') {
      appliedFilter.filters.status = ['active', 'confirmed', 'printed', 'downloadble']
    } else if (currentTableKey === '002') {
      appliedFilter.filters.status = ['sent', 'shared']
    }

    onRefresh(appliedFilter)
  }, [auth, currentTableKey, onRefresh])

  const onFilterHandler = useCallback(
    (filters: FilterModel) => {
      const newFilters = {
        ...filters,
        filters: {
          ...filters.filters,
          status:
            currentTableKey === '001'
              ? ['active', 'confirmed', 'printed', 'downloadable']
              : ['sent', 'shared'],
        },
      }

      setFilter(newFilters)
      onRefresh(newFilters)
    },
    [currentTableKey, onRefresh]
  )

  const handleTableClick = (slug: string, code: string) => {
    if (slug !== eventKey) {
      setTickets({data: [], total: 0, page: 0, limit: 0})
      setTicketsLoading(true)
      setEventKey(slug)

      setTableKey(code)
    }
  }

  const renderAccordionHeadings = () => {
    return tables?.map((_table, i) => (
      <Col
        key={i}
        sm={4}
        xs={eventKey !== _table.slug?.toLowerCase() ? 3 : 9}
        className={clsx(
          `c-accordion-item-ticket bg-${_table.slug?.toLowerCase()}`,
          `${
            eventKey === _table.slug?.toLowerCase() && 'active'
          } px-0 align-items-center justify-content-center`
        )}
      >
        <div
          className='c-accordion-body d-flex flex-column justify-content-center'
          aria-controls={`expand-key-${_table.slug?.toLowerCase()}`}
          aria-expanded={eventKey === _table.slug?.toLowerCase()}
          onClick={() => handleTableClick(_table.slug.toLowerCase(), _table.code)}
        >
          <h1
            className={`text-white text-uppercase ${
              eventKey === _table.slug.toLowerCase() ? 'd-block' : 'd-none'
            } mb-0 d-lg-block d-md-block d-sm-block d-xl-block px-3 ${robotoCondensed.className}`}
          >
            {_table.name}
          </h1>
          <div className='d-flex flex-row justify-content-center w-100'>
            <KTSVG
              path={`/static/icons/${_table.slug.toLowerCase()}.svg`}
              svgClassName='h-40 w-40  text-white text-center align-items-center justify-content-center d-flex mx-3'
              className={`${
                eventKey === _table.slug.toLowerCase() ? 'd-none' : 'd-block'
              } d-lg-none d-md-none d-sm-none`}
            />
          </div>
        </div>
      </Col>
    ))
  }
  const renderTables = () => {
    return (
      <Collapse in={true}>
        <div className={`mt-5 mx-2 fs-regular fs-3 text-white ${robotoCondensed.className}`}>
          {isTicketsLoading ? (
            <Container
              fluid='xl'
              className='justify-content-center align-items-center flex-grow-1 d-flex mb-5 h-50px'
            >
              <Row>
                <Col>
                  <h1 className='circle-loader text-black' />
                </Col>
              </Row>
            </Container>
          ) : currentTableKey === '001' ? (
            tickets && (
              <>
                <TicketCardList
                  tickets={tickets.data}
                  handleShareTicket={handleShareTicket}
                  onFilter={onFilterHandler}
                  currentPageNumber={tickets.page}
                  totalItems={tickets.total}
                />

                {selectedTicket && (
                  <TicketShareModal
                    isOpen={isModalOpen}
                    onClose={hideModal}
                    ticket={selectedTicket}
                    onSubmit={onShareTicket}
                  />
                )}
              </>
            )
          ) : (
            <ShareTicketTable data={tickets} onFilter={onFilterHandler} onRefresh={onRefresh} />
          )}
        </div>
      </Collapse>
    )
  }

  const tables = [
    {
      code: '001',
      slug: 'tickets',
      name: 'Tickets',
    },
    {
      code: '002',
      slug: 'share',
      name: 'Shared',
    },
  ]

  return (
    <>
      <MetaCustomHead
        title={'1 Billion Followers Summit - My Tickets'}
        description={`The 1 Billion Followers Summit is an unparalleled three-day experience, converging the world's top creators and industry experts for entertainment and professional growth.`}
      />

      <div className='booking-background-wrapper'>
        <Layout appData={appData}>
          <Container fluid='xl'>
            <Row>
              <Col>
                <NavHeader agenda={eventAgendaList} />
              </Col>
            </Row>
            <Row>
              <Col>
                {pageLoad ? (
                  <Container
                    fluid='xl'
                    className='justify-content-center align-items-center flex-grow-1 d-flex mb-5 h-50px'
                  >
                    <Row>
                      <Col>
                        <h1 className='circle-loader text-black' />
                      </Col>
                    </Row>
                  </Container>
                ) : (
                  <Container className='my-5' fluid='xl'>
                    <Row className='c-accordion'>{renderAccordionHeadings()}</Row>
                    <Row>
                      <Col className='table-card mx-0'>{renderTables()}</Col>
                    </Row>
                  </Container>
                )}
              </Col>
            </Row>
          </Container>
        </Layout>
      </div>
    </>
  )
}

export default TicketPage
