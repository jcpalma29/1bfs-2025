import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {Button, Col, Container, Row} from 'react-bootstrap'
import {ProductCategoryModel} from '../models/ProductCategoryModel'
import moment from 'moment'
import {UTC_OFFSET} from '@/config/env'
import {ProductModel} from '../models/ProductModel'
import ProductCard from '../cards/ProductCard'
import {KTSVG} from '../icon/KSTVG'

interface SectionProps {
  productCategory: ProductCategoryModel
  filteredProducts?: ProductModel[]
  dateRange?: string[]
  bookNow: (product: ProductModel) => void
  handleDateSelection: (index: number) => void
  dateSelected?: string
  loading: boolean
  type?: 'workshops' | 'off-summit'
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
}: SectionProps) => {
  return (
    <Container className='px-2 px-sm-4 px-lg-4 px-md-4 px-xl-4 py-4 my-5' fluid={'xl'}>
      <Row className={productCategory?.description ? 'mb-0' : 'mb-4'}>
        <Col>
          <h1 className={` ${monumentExtendedRegular.className} mb-4`}>{productCategory?.name}</h1>
        </Col>
      </Row>
      {productCategory.description && (
        <Row className='mb-5'>
          <Col>
            <h3 className={` ${robotoCondensed.className} mb-4`}>{productCategory?.description}</h3>
          </Col>
        </Row>
      )}
      <Row className='mb-5 g-2 mx-auto px-0 d-flex justify-content-start align-items-start flex-grow-1'>
        {dateRange &&
          dateRange.map((_date, i) => {
            const date = moment(_date).format('YYYY-MM-DD')
            return (
              <Col key={i} lg={2} md={3} sm={3} xs={2} xl={2} className={i !== 0 ? 'day-tabs' : ''}>
                <Button
                  size='sm'
                  onClick={() => handleDateSelection(i)}
                  color='default'
                  variant={dateSelected === date ? 'primary' : 'default'}
                  className={`day-btn mx-1 py-0 px-0 text-left  d-lg-block d-md-block d-sm-block d-xl-block`}
                >
                  <Col className=' p-2 d-sm-block d-none d-lg-block d-md-block d-xl-block  d-inline'>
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
                  <KTSVG path='/static/icons/empty-ticket.svg' svgClassName='text-center' />
                </Col>
                <Col className='justify-content-center align-items-center py-2'>
                  <h3 className={`${robotoCondensed.className} text-center`}>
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
