import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {Button, Col, Container, Row} from 'react-bootstrap'
import {ProductCategoryModel} from '../models/ProductCategoryModel'
import {useCallback, useEffect, useState} from 'react'
import moment from 'moment'
import {UTC_OFFSET} from '@/config/env'
import {ProductModel} from '../models/ProductModel'
import {GetProductsGroupByCategory} from '@/data/api/Products'
import ProductCard from '../cards/ProductCard'
import {useRouter} from 'next/router'

interface SectionProps {
  productCategories?: ProductCategoryModel[]
  refCodes?: string
}

const ProductCategory = ({productCategories, refCodes}: SectionProps) => {
  const [selectedDate, setSelectedDate] = useState<string | undefined>()
  const router = useRouter()

  const [dateRange, setDateRange] = useState<string[] | null>()
  const [filteredProducts, setFilteredProducts] = useState<ProductModel[]>([])
  const [isProductsLoading, setProductsLoading] = useState<boolean>(false)

  const filterProductsByDate = useCallback(async () => {
    setFilteredProducts([])
    setProductsLoading(true)
    try {
      const productCategories = await GetProductsGroupByCategory({
        filters: {refCodes, day: selectedDate},
      })
      if (productCategories && productCategories?.length > 0) {
        setFilteredProducts(productCategories[0].products)
      }
    } catch (error) {
    } finally {
      setProductsLoading(false)
    }
  }, [refCodes, selectedDate])

  useEffect(() => {
    if (selectedDate) {
      filterProductsByDate()
    }
  }, [filterProductsByDate, selectedDate])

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
        setSelectedDate(dateRange[index])
      }
    },
    [dateRange]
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
      let xlink = ''
      xlink = `${_product.code}-${_product.name?.replaceAll(' ', '-').toLowerCase()}`
      router.push(`/tickets/${xlink}`)
    },
    [router]
  )

  const categoryContent = useCallback(
    (
      category: ProductCategoryModel,
      key: number,
      dateSelected?: string,
      _products?: ProductModel[]
    ) => {
      return (
        <Container className='p-4 my-5' fluid={'xl'} key={key}>
          <Row className={category?.description ? 'mb-0' : 'mb-4'}>
            <Col>
              <h1 className={` ${monumentExtendedRegular.className} mb-4`}>{category.name}</h1>
            </Col>
          </Row>
          {category.description && (
            <Row className='mb-5'>
              <Col>
                <h3 className={` ${robotoCondensed.className} mb-4`}>{category?.description}</h3>
              </Col>
            </Row>
          )}
          <Row className='mb-5 g-2 mx-auto px-0 d-flex justify-content-start align-items-start flex-grow-1'>
            {dateRange &&
              dateRange.map((_date, i) => {
                return (
                  <Col
                    key={i}
                    lg={2}
                    md={3}
                    sm={3}
                    xs={2}
                    xl={2}
                    className={i !== 0 ? 'day-tabs' : ''}
                  >
                    <Button
                      size='sm'
                      onClick={() => handleDateSelection(i)}
                      color='default'
                      variant={dateSelected === _date ? 'primary' : 'default'}
                      className={`day-btn mx-1 py-0 px-0 text-left  d-lg-block d-md-block d-sm-block d-xl-block`}
                    >
                      <Col className=' p-2 d-sm-block d-none d-lg-block d-md-block d-xl-block  d-inline'>
                        <h3
                          className={`${dateSelected === _date ? 'text-white' : 'text-black'} ${
                            monumentExtendedRegular.className
                          } px-2 mb-0`}
                        >
                          DAY 0{i + 1}
                        </h3>
                        <h6
                          className={`${dateSelected === _date ? 'text-white' : 'text-black '} ${
                            robotoCondensedBold.className
                          } px-2 mb-0 text-uppercase `}
                        >
                          {moment(_date).utcOffset(UTC_OFFSET).format('dddd, DD MMM')}
                        </h6>
                      </Col>
                      <Col className='d-lg-none d-md-none d-xl-none d-block d-sm-none py-2 '>
                        <h6
                          className={`${dateSelected === _date ? 'text-white' : 'text-black'} ${
                            monumentExtendedRegular.className
                          } mb-0 text-center px-0 mb-0 fs-14px  `}
                        >
                          DAY
                        </h6>
                        <h4
                          className={`${dateSelected === _date ? 'text-white' : 'text-black'} ${
                            monumentExtendedRegular.className
                          } mb-0 text-center px-0 mb-0`}
                        >
                          0{i + 1}
                        </h4>
                        <h6
                          className={`${dateSelected === _date ? 'text-white' : 'text-black '} ${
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
          {isProductsLoading ? (
            <Row>
              <Col className='justify-content-center d-flex'>
                <h1 className='circle-loader text-primary' />
              </Col>
            </Row>
          ) : (
            <Row className='mb-5 g-3 mx-auto px-0 d-flex justify-content-start align-items-start '>
              {_products &&
                _products?.length > 0 &&
                _products.map((_p, i) => {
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
                        onBookProduct={() => {
                          bookNow(_p)
                        }}
                      />
                    </Col>
                  )
                })}
            </Row>
          )}
        </Container>
      )
    },
    [dateRange, handleDateSelection, bookNow, isProductsLoading]
  )
  return (
    <Container style={{minHeight: '68vh'}} fluid className='px-0 bg-white '>
      <Row>
        <Col className=''>
          {productCategories &&
            productCategories.length > 0 &&
            productCategories.map((_pc, i) => {
              return categoryContent(_pc, i, selectedDate, filteredProducts)
            })}
        </Col>
      </Row>
    </Container>
  )
}

export default ProductCategory
