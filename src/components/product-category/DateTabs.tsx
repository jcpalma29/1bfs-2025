/* eslint-disable react-hooks/exhaustive-deps */
import {
  monumentExtendedBold,
  monumentExtendedRegular,
  robotoCondensed,
  robotoCondensedBold,
} from '@/utils/Fonts'
import {Button, Col, Container, Row, Spinner} from 'react-bootstrap'
import {ProductCategoryModel} from '../models/ProductCategoryModel'
import moment from 'moment'
import {UTC_OFFSET} from '@/config/env'
import {ProductModel} from '../models/ProductModel'
import ProductCard from '../cards/ProductCard'
import {KTSVG} from '../icon/KSTVG'
import {useCallback, useEffect, useState} from 'react'
import {useRouter} from 'next/router'
import clsx from 'clsx'

interface SectionProps {
  productCategory: ProductCategoryModel
  filteredProducts?: ProductModel[]
  dateRange?: string[]
  bookNow: (product: ProductModel) => void
  handleDateSelection: (index: number) => void
  setLoading?: (load: boolean) => void
  dateSelected?: string
  loading: boolean
  type?: 'workshops' | 'off-summit'
  fromTicketPage?: boolean
}

const DateTabs = ({
  productCategory,
  handleDateSelection,
  dateSelected,
  filteredProducts,
  bookNow,
  dateRange,
  type,
  loading,
  fromTicketPage,
  setLoading,
}: SectionProps) => {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('WORKSHOP')
  const [tabLoading, setTabLoading] = useState(false)

  const handleSelectTab = useCallback(
    (tab: any) => {
      setActiveTab(tab.code)
      if (tab.isLink && tab.link) {
        setTabLoading(true)
        router.push(tab.link)
      }
    },
    [router]
  )
  useEffect(() => {
    setTabLoading(false)
    if (setLoading) {
      setLoading(false)
    }
  }, [dateSelected])

  return (
    <Container
      className={
        fromTicketPage
          ? 'px-2 px-sm-4 px-lg-4 px-md-4 px-xl-4 my-4'
          : 'px-2 px-sm-4 px-lg-4 px-md-4 px-xl-4 my-5 pt-3'
      }
      fluid={'xl'}
    >
      {!fromTicketPage && (
        <Row className={productCategory?.description ? 'mb-0' : 'mb-4'}>
          <Col>
            <h1 className={` ${monumentExtendedRegular.className} mb-4`}>
              {productCategory?.name}
            </h1>
          </Col>
        </Row>
      )}

      {fromTicketPage && (
        <>
          <Row className='justify-content-center'>
            <Col xs='auto'>
              <h1
                className={`text-white text-center ls-3 p-3 my-2 ${monumentExtendedBold.className}`}
              >
                CHOOSE YOUR TICKET
              </h1>
            </Col>
          </Row>

          <Row
            className={`${monumentExtendedRegular.className} ticket-tabs-container ws-container pb-5`}
          >
            {workshopTabs
              .filter((tab) => tab.isShown)
              .map((tab, i) => (
                <Col key={i} lg={2} md={3} sm={3} xs={1} xl={2}>
                  <Container>
                    <Button
                      size='sm'
                      onClick={() => handleSelectTab(tab)}
                      disabled={tabLoading || loading}
                      className={clsx(
                        !tabLoading && 'me-5 ',
                        'ticket-btn d-flex align-items-center ticket-text',
                        activeTab === tab.code && 'active'
                      )}
                    >
                      {tabLoading && activeTab === tab.code && (
                        <Spinner
                          className={activeTab === 'WORKSHOP' ? 'spinner-grow-sm-ws' : 'ms-1'}
                          animation='grow'
                          size='sm'
                          variant='secondary'
                        />
                      )}
                      {tab.name}
                    </Button>
                  </Container>
                </Col>
              ))}
          </Row>
        </>
      )}
      {productCategory.description && !fromTicketPage && (
        <Row className='mb-5'>
          <Col>
            <h3 className={` ${robotoCondensed.className} mb-4`}>{productCategory?.description}</h3>
          </Col>
        </Row>
      )}
      <Row
        className={
          fromTicketPage
            ? 'mb-5 g-2 px-0 d-flex justify-content-center align-items-start flex-grow-1 day-ticket'
            : 'mb-5 g-2 mx-auto px-0 d-flex justify-content-start align-items-start flex-grow-1'
        }
      >
        {dateRange &&
          dateRange.map((_date, i) => {
            const date = moment(_date).format('YYYY-MM-DD')
            return (
              <Col key={i} lg={2} md={3} sm={3} xs={2} xl={2} className={i !== 0 ? 'day-tabs' : ''}>
                <Button
                  size='sm'
                  onClick={() => handleDateSelection(i)}
                  disabled={tabLoading || loading}
                  color='default'
                  style={{
                    backgroundColor: dateSelected === date ? '#69bc45' : 'white',
                    color: dateSelected === date ? 'white' : 'black',
                  }}
                  className={`day-btn mx-1 py-0 px-0 text-left   d-lg-block d-md-block d-sm-block d-xl-block d-flex align-items-center `}
                >
                  <Col className='p-2 d-sm-block d-none d-lg-block d-md-block d-xl-block  d-inline'>
                    <h3
                      className={`${dateSelected === date ? 'text-white' : 'text-black'} ${
                        monumentExtendedRegular.className
                      } px-2 mb-0`}
                    >
                      DAY 0{i + 1}
                    </h3>
                    <h6
                      className={`${dateSelected === date ? 'text-white' : 'text-black '} ${
                        robotoCondensedBold.className
                      } px-2 mb-0 text-uppercase `}
                    >
                      {moment(_date).utcOffset(UTC_OFFSET).format('dddd, DD MMM')}
                    </h6>
                  </Col>
                  <Col className='d-lg-none d-md-none d-xl-none d-block d-sm-none py-2 '>
                    <h6
                      className={`${dateSelected === date ? 'text-white' : 'text-black'} ${
                        monumentExtendedRegular.className
                      } mb-0 text-center px-0 mb-0 fs-14px  `}
                    >
                      DAY
                    </h6>
                    <h4
                      className={`${dateSelected === date ? 'text-white' : 'text-black'} ${
                        monumentExtendedRegular.className
                      } mb-0 text-center px-0 mb-0`}
                    >
                      0{i + 1}
                    </h4>
                    <h6
                      className={`${dateSelected === date ? 'text-white' : 'text-black '} ${
                        robotoCondensed.className
                      } text-center mb-0 fs-10px text-uppercase `}
                    >
                      {moment(_date).utcOffset(UTC_OFFSET).format('ddd, DD MMM')}
                    </h6>
                  </Col>
                </Button>
              </Col>
            )
          })}
      </Row>

      <Row className='mb-5 g-3 mx-auto px-0 d-flex justify-content-start align-items-start '>
        {filteredProducts && filteredProducts?.length > 0 ? (
          filteredProducts.map((_p, i) => {
            return (
              <Col
                xl={3}
                sm={6}
                xs={12}
                md={6}
                lg={4}
                key={i}
                className='mx-0 mx-lg-0 mx-md-0 mx-sm-0 mx-xl-0'
              >
                <ProductCard
                  product={_p}
                  loading={loading}
                  tabLoading={tabLoading}
                  onBookProduct={() => {
                    bookNow(_p)
                  }}
                  type={type}
                />
              </Col>
            )
          })
        ) : (
          <Col className='justify-content-center align-items-center d-flex'>
            <Row>
              <Container className='justify-content-center'>
                <Col className='justify-content-center align-items-center text-center'>
                  {fromTicketPage ? (
                    <KTSVG path='/static/icons/empty-ticket-white.svg' svgClassName='text-center' />
                  ) : (
                    <KTSVG path='/static/icons/empty-ticket.svg' svgClassName='text-center' />
                  )}
                </Col>
                <Col className='justify-content-center align-items-center py-2'>
                  <h3
                    className={
                      fromTicketPage
                        ? `${robotoCondensed.className} text-white text-center`
                        : `${robotoCondensed.className} text-center`
                    }
                  >
                    {type === 'workshops' ? 'No Workshops Available' : 'No Events Available'}
                  </h3>
                </Col>
              </Container>
            </Row>
          </Col>
        )}
      </Row>
    </Container>
  )
}

export default DateTabs

export const workshopTabs = [
  {
    code: 'TICKETS',
    name: 'TICKETS',
    isShown: true,
    isLink: true,
    link: '/tickets',
  },
  {
    code: 'WORKSHOP',
    // name: 'WORKSHOPS / OFF-SUMMIT',
    name: 'OFF-SUMMIT',
    isShown: true,
    isLink: false,
    link: '/workshops?tab=true',
  },
  {
    code: 'OSEVENTS',
    name: 'OFF-SUMMIT EVENTS',
    isShown: false,
    isLink: true,
    link: '/off-summit-events?tab=true',
  },
]
