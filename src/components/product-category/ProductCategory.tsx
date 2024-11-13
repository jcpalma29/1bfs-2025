import {robotoCondensed} from '@/utils/Fonts'
import {Col, Container, Row} from 'react-bootstrap'
import {ProductCategoryModel} from '../models/ProductCategoryModel'
import {useCallback, useEffect, useState} from 'react'
import moment from 'moment'
import {UTC_OFFSET} from '@/config/env'
import {useRouter} from 'next/router'
import {OFF_SUMMIT_REF_CODES, WORKSHOP_REF_CODES} from '@/data/types/Constant'
import {ProductModel} from '../models/ProductModel'
import {KTSVG} from '../icon/KSTVG'
import DateTabs from './DateTabs'

interface SectionProps {
  productCategories?: ProductCategoryModel[]
  refCodes?: string
  fromTicketPage?: boolean
}

const ProductCategory = ({productCategories, refCodes, fromTicketPage}: SectionProps) => {
  const [selectedDate, setSelectedDate] = useState<string | undefined>()
  const router = useRouter()
  const [loading, setLoading] = useState<boolean>(false)

  const [dateRange, setDateRange] = useState<string[]>()

  const getDateRange = useCallback(() => {
    const category = productCategories && productCategories[0]
    const dates: string[] = []
    if (category?.startedAt && category?.endedAt) {
      let currDate = moment(category?.startedAt).utcOffset(UTC_OFFSET).startOf('day')
      const endDate = moment(category?.endedAt).utcOffset(UTC_OFFSET).startOf('day')

      dates.push(currDate.utc().toISOString())
      while (currDate.diff(endDate, 'd') < 0) {
        currDate = currDate.add(1, 'd')
        dates.push(currDate.utc().toISOString())
      }
      setDateRange(dates)
    }
  }, [productCategories])

  const handleDateSelection = useCallback(
    (index: number) => {
      if (dateRange) {
        
        const date = moment(dateRange[index]).format('YYYY-MM-DD')
        if (date === moment(selectedDate).format('YYYY-MM-DD')) return

        setLoading(true)
        const route = refCodes === WORKSHOP_REF_CODES
          ? `/workshops/${date}`
          : `/off-summit-events/${date}`
          
        const finalRoute = fromTicketPage ? `${route}?tab=true` : route
        router.replace(finalRoute)
      }
    },
    [dateRange, refCodes, router, fromTicketPage, selectedDate]
  )
  

  useEffect(() => {
    if (!selectedDate && dateRange) {
      setSelectedDate(dateRange[0])
    }
  }, [dateRange, selectedDate])

  useEffect(() => {
    if (productCategories && productCategories?.length > 0) {
      getDateRange()
    }
  }, [getDateRange, productCategories])

  const bookNow = useCallback(
    (_product: ProductModel) => {
      setLoading(true)
      let xlink = ''
      xlink = `${_product.code}-${_product.name?.replaceAll(' ', '-').toLowerCase()}`
      router.push(`/tickets/${xlink}`)
    },
    [router]
  )

  return (
    <Container style={{minHeight: '68vh'}} fluid className={fromTicketPage ? 'px-0 pt-3 pb-5' : 'px-0 pb-5 bg-white'}>
      <Row>
        <Col className=''>
          {productCategories && productCategories.length > 0 ? (
            productCategories.map((_pc, i) => {
              return (
                <div key={i}>
                  <DateTabs
                    productCategory={_pc}
                    loading={loading}
                    filteredProducts={_pc.products}
                    dateRange={dateRange}
                    handleDateSelection={handleDateSelection}
                    bookNow={bookNow}
                    dateSelected={moment(selectedDate).format('YYYY-MM-DD')}
                    type={refCodes === WORKSHOP_REF_CODES ? 'workshops' : 'off-summit'}
                    fromTicketPage={fromTicketPage}
                  />
                </div>
              )
            })
          ) : (
            <Container className='py-5 mt-5'>
              <Row className='justify-content-center align-items-center'>
                <Col className='justify-content-center align-items-center d-flex mt-5'>
                  <KTSVG path='/static/icons/empty-ticket.svg' svgClassName='text-center' />
                </Col>
              </Row>
              <Row>
                <Col>
                  <h1 className={`${robotoCondensed.className} text-center py-2`}>
                    {refCodes === OFF_SUMMIT_REF_CODES
                      ? 'No Events Available'
                      : 'No Workshops Available'}
                  </h1>
                </Col>
              </Row>
            </Container>
          )}
        </Col>
      </Row>
    </Container>
  )
}

export default ProductCategory
