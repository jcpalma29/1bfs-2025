import {Col, Container, Row} from 'react-bootstrap'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {useRouter} from 'next/router'
import {GetProductsGroupByCategory} from '@/data/api/Products'
import {ProductCategoryModel} from '@/components/models/ProductCategoryModel'
import {useCallback, useEffect, useState} from 'react'
import moment from 'moment'
import {UTC_OFFSET} from '@/config/env'
import {WORKSHOP_REF_CODES, OFF_SUMMIT_REF_CODES} from '@/data/types/Constant'
import {MetaCustomHead} from '@/components/MetaHead'
import {Layout} from '@/components/Layout'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {ProductModel} from '@/components/models/ProductModel'
import DateTabs from '@/components/product-category/DateTabs'
import {orderBy} from 'lodash'

interface PageProps {
  appData?: DefaulLayoutDataProps
  productCategories?: ProductCategoryModel[]
  filteredProducts?: ProductModel[]
  selectedDate?: string
  fromTicketPage?: boolean
}

let productCategoryData: ProductCategoryModel[]

export const getServerSideProps = async (context: any) => {
  try {
    const appData = await DefaulLayoutData()
    const {date, tab} = context.query
    const fromTicketPage = tab === 'true'
    if (moment(date).isValid()) {
      productCategoryData = await GetProductsGroupByCategory({
        filters: {
          refCodes: fromTicketPage ? OFF_SUMMIT_REF_CODES : WORKSHOP_REF_CODES,
          day: date,
          excludeFree: fromTicketPage,
          // isFree: !fromTicketPage,
        },
      })
      const products: any = []
      let consolidated: any = []
      if (Array.isArray(productCategoryData) && productCategoryData.length > 1) {
        for (const data of productCategoryData) {
          if (data.products.length) {
            for (const product of data.products) {
              products.push(product)
            }
          }
        }
        const workshopIndx = productCategoryData.findIndex((item) => item.name === 'WORKSHOPS')
        consolidated =
          workshopIndx > -1 ? productCategoryData[workshopIndx] : productCategoryData[0]
      }
      return {
        props: {
          appData,
          // productCategories:
          //   productCategoryData.length > 1 ? [productCategoryData[0]] : productCategoryData,
          productCategories: Array.isArray(productCategoryData)
            ? productCategoryData.length > 1
              ? [consolidated]
              : productCategoryData
            : [],
          // productCategoryData,
          // filteredProducts: orderBy(
          //   productCategoryData?.[0]?.products,
          //   ['order', 'price', 'name'],
          //   ['asc', 'desc', 'asc']
          // ),
          filteredProducts: Array.isArray(productCategoryData)
            ? productCategoryData.length > 1
              ? orderBy(products, ['order', 'price', 'name'], ['asc', 'desc', 'asc'])
              : orderBy(
                  productCategoryData?.[0]?.products,
                  ['order', 'price', 'name'],
                  ['asc', 'desc', 'asc']
                )
            : [],
          selectedDate: date,
          fromTicketPage,
        },
      }
    }
    return {
      props: {
        appData,
        productCategories: [],
        selectedDate: null,
        filteredProducts: [],
        fromTicketPage,
      },
    }
  } catch (er) {
    return {
      props: {
        appData: null,
        productCategories: [],
        filteredProducts: [],
        selectedDate: null,
        eventAgendaList: [],
      },
    }
  }
}

const ProductsPage = ({
  productCategories,
  filteredProducts,
  selectedDate,
  appData,
  fromTicketPage,
}: PageProps) => {
  const router = useRouter()
  const [loading, setLoading] = useState<boolean>(false)
  const [dateRange, setDateRange] = useState<string[]>()

  useEffect(() => {
    if (productCategories && productCategories?.length > 0) {
      const category = productCategories[0]
      const currentDate = moment(selectedDate)
      const categoryStartedAt = moment(category.startedAt).utcOffset(UTC_OFFSET).format('YYYY-MM-D')
      const categoryEndedAt = moment(category.endedAt).utcOffset(UTC_OFFSET).format('YYYY-MM-DD')
      if (
        !(
          currentDate.isSameOrAfter(categoryStartedAt, 'day') &&
          currentDate.isSameOrBefore(categoryEndedAt, 'day')
        )
      ) {
        router.push('/workshops')
      }
    }
  }, [productCategories, router, selectedDate])

  useEffect(() => {
    if (!selectedDate) {
      router.push('/workshops')
    }
  }, [router, selectedDate])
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

  useEffect(() => {
    if (productCategories && productCategories?.length > 0) {
      getDateRange()
    }
  }, [getDateRange, productCategories])

  const handleDateSelection = useCallback(
    (index: number) => {
      if (dateRange) {
        const date = moment(dateRange[index]).format('YYYY-MM-DD')
        if (date === moment(selectedDate).format('YYYY-MM-DD')) return

        setLoading(true)
        const route = `/workshops/${date}`
        const finalRoute = fromTicketPage ? `${route}?tab=true` : route
        router.replace(finalRoute)
      }
    },
    [dateRange, selectedDate, fromTicketPage, router]
  )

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
    <>
      <MetaCustomHead
        title={`1 Billion Followers Summit - Workshops - ${moment(selectedDate).format(
          'dddd, MMMM DD, YYYY'
        )}`}
        isWorkshop
        date={selectedDate}
        description='SHARE YOUR VISION WITH THE WORLD - Are you a trailblazer in your field with groundbreaking ideas and insights? The 1 Billion Followers Summit 2025 is your platform to influence and engage with a global community of influencers, content creators, and digital innovators. Join us and leave your mark on the future of digital content and creativity.'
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
              <Container fluid className='mt-1 g-0 flex-grow-1'>
                <Row>
                  <Col className='d-flex  flex-grow-1'>
                    <Container
                      style={{minHeight: '68vh'}}
                      fluid
                      className={fromTicketPage ? 'px-0 my-5' : 'px-0 pb-5 bg-white'}
                    >
                      <Row>
                        <Col className=''>
                          {productCategories &&
                            productCategories.length > 0 &&
                            productCategories.map((_pc, i) => {
                              return (
                                <div key={i}>
                                  <DateTabs
                                    productCategory={_pc}
                                    filteredProducts={filteredProducts}
                                    handleDateSelection={handleDateSelection}
                                    dateSelected={selectedDate}
                                    loading={loading}
                                    setLoading={setLoading}
                                    dateRange={dateRange}
                                    bookNow={bookNow}
                                    type='workshops'
                                    fromTicketPage={fromTicketPage}
                                  />
                                </div>
                              )
                            })}
                        </Col>
                      </Row>
                    </Container>
                  </Col>
                </Row>
              </Container>
            </Row>
          </Container>
        </Layout>
      </div>
    </>
  )
}

export default ProductsPage
