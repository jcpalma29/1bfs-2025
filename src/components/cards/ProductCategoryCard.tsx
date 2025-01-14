/* eslint-disable react-hooks/rules-of-hooks */
import {ProductCategory} from '@/data/types/ProductCategory'
import {ProductModel} from '@/data/types/Product'
import {usePriceFormatter} from '@/hooks/usePriceFormatter'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {useCallback, useMemo, useRef, useState} from 'react'
import {Button, Col, Container, Row, Spinner, Stack} from 'react-bootstrap'
import {DraftJsRenderer} from '@/utils/DraftJsRenderer'
import {useRouter} from 'next/router'
import _ from 'lodash'
import {Validators} from '@/utils/Validators'
import Image from 'next/image'
import {PUBLIC_FILE_URL} from '@/config/env'
import moment from 'moment'
import {Badge} from '../badge/Badge'

interface Props {
  productCategory: ProductCategory
  loading: boolean
  tabLoading?: boolean
  setLoading: (loading: boolean) => void
}

export const soldOutItems = ['VIP - 30 SEC CHALLENGE']
export const disableBooked = ['VIP', 'PREMIUM', 'Cairokee']

const ProductCategoryCard = ({productCategory, loading, tabLoading, setLoading}: Props) => {
  const [total, setTotal] = useState<number>(0)
  // const [maxTracked] = useState<number>(1)
  const productRef = useRef(false)
  const [trackSelected, setTrackSelected] = useState<ProductModel[]>([])
  const router = useRouter()

  const renderPrice = (price: number | null | undefined) => {
    return usePriceFormatter(price ? price?.toString() : '0')
  }

  const daysLeft = useMemo(() => {
    const currentDate = moment().format('YYYY-MM-DD')
    const lastPriceDate = moment('2024-12-15 00:00:00')
    return lastPriceDate.diff(currentDate, 'days')
  }, [])

  const handleMultiProductSelection = useCallback((product: ProductModel) => {
    const _selected: ProductModel[] = [product]
    //  let _selected: ProductModel[] = trackSelected
    // if (trackSelected.includes(product)) {
    //   console.log('product', product)
    //   _selected = trackSelected.filter((n) => n.code !== product.code)
    //   setTrackSelected(_selected)
    // } else {
    //   console.log('product 1', _selected.length)
    //   if (_selected.length !== maxTracked) {
    //     _selected.push(product)
    //     setTrackSelected(_selected)
    //   }
    // }
    setTrackSelected(_selected)
    const _total = _.sumBy(_selected, 'price')
    setTotal(_total)
  }, [])

  const bookNow = (pc: ProductCategory) => {
    setLoading(true)
    let xlink = ''
    if (pc.products && pc.products.length > 1) {
      const linkUrl: string[] = []
      trackSelected.map((product) => {
        linkUrl.push(`${product.code}-${product.name.replaceAll(' ', '-').toLowerCase()}`)
      })
      xlink = linkUrl.join(',')
    } else {
      const prd = pc.products[0]
      xlink = `${prd.code}-${prd.name.replaceAll(' ', '-').toLowerCase()}`
      const {COUPON_CODE} = GetVoucherDetails(prd)
      if (COUPON_CODE) {
        xlink += `?code=${COUPON_CODE}`
      }
    }

    router.push(`/tickets/${xlink}`)
  }
  const GetVoucherDetails = (product?: ProductModel) => {
    const PRODUCT_REFCODES = product?.refCodes?.split(',') || []
    let DISCOUNT, COUPON_CODE
    let PRICE = product?.price || 0
    for (let i = 0; i < PRODUCT_REFCODES.length; i++) {
      const value = PRODUCT_REFCODES[i]
      if (Validators.COUPON_DEFAULT_REGEX.test(value)) {
        const COUPON = value.split('.')
        DISCOUNT = parseInt(COUPON[1])
        COUPON_CODE = COUPON[2]
        PRICE = PRICE * (1 - DISCOUNT / 100)
        break
      }
    }
    return {DISCOUNT, COUPON_CODE, PRICE}
  }

  const renderSingleProduct = useCallback((product?: ProductModel) => {
    const lastPrice = product?.customFieldValues.find(
      (values) => values.customFieldCode === LAST_PRICE_CODE
    )?.value
    const lastPriceDate = product?.customFieldValues.find(
      (values) => values.customFieldCode === LAST_PRICE_DATE_CODE
    )?.value

    const {PRICE} = GetVoucherDetails(product)

    return product ? (
      <Container key={product?.code} fluid className='px-0'>
        <Row className='product align-content-center'>
          <Col>
            <div className='single'>
              <h5 className={`${monumentExtendedRegular.className} text-center mb-3`}>
                {product?.name}
              </h5>
              <div className='d-flex flex-column justify-content-center'>
                {lastPrice && (
                  <h6 className={`${robotoCondensed.className} text-center mb-0 text-danger`}>
                    <del>{lastPrice}</del>
                  </h6>
                )}
                {lastPriceDate && (
                  <div className='text-center'>
                    <span
                      style={{background: '#fff'}}
                      className={`badge text-black text-uppercase flex-shrink-1 fs-10px`}
                    >
                      {lastPriceDate}
                    </span>
                  </div>
                )}
              </div>
              <div className='d-flex flex-row justify-content-center align-items-baseline'>
                <h5 className={`${robotoCondensed.className} currency fw-bold me-1`}>AED</h5>
                <h1 className='mb-0'>{renderPrice(PRICE)}</h1>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    ) : null
  }, [])

  const renderMultipleProduct = useCallback(
    (products?: ProductModel[]) => {
      return (
        <Container>
          <Row className='product d-flex flex-column flex-grow-1'>
            {products &&
              products?.map((product: ProductModel, idx) => {
                return (
                  <Col key={idx} className='multiple align-content-center'>
                    <Row
                      className='align-items-center h-100 px-3 cursor-pointer'
                      onClick={() =>
                        soldOutItems.includes(product.name)
                          ? undefined
                          : handleMultiProductSelection(product)
                      }
                    >
                      <Col className='px-0'>
                        <div style={{justifyContent: 'space-between'}} className='d-xl-flex d-flex'>
                          <h2
                            className={`${monumentExtendedRegular.className} name mb-0 align-content-center`}
                          >
                            {product.name}
                          </h2>
                          {soldOutItems.includes(product.name) && (
                            <span>
                              <Badge
                                uppercase
                                className={`text-center badge-status p-1 fs-14px`}
                                variant={'gray'}
                              >
                                SOLD OUT
                              </Badge>
                            </span>
                          )}
                          {/* {product.name === 'CONTENT' && (
                            <Badge
                              uppercase
                              className={`text-center badge-status p-1 fs-14px`}
                              variant={'danger'}
                            >
                              80% SOLD
                            </Badge>
                          )} */}
                        </div>
                      </Col>
                      {!soldOutItems.includes(product.name) && (
                        <Col xs={4} className='px-0 me-1'>
                          <div className='d-flex flex-row justify-content-end align-items-baseline'>
                            <span
                              className={`${robotoCondensed.className} currency fw-bold me-1 mb-0`}
                            >
                              AED
                            </span>
                            <h5 className='mb-0'>{renderPrice(product?.price)}</h5>
                          </div>
                        </Col>
                      )}
                      {!soldOutItems.includes(product.name) && (
                        <Col xs={1} className='checkbox-container px-0'>
                          <div
                            className='form-check checkbox-access p-0 d-flex justify-content-center'
                            onClick={(e) => e.stopPropagation()}
                            // onClick={}
                          >
                            <input
                              type='radio'
                              className='custom-checkbox-as-radio align-self-center'
                              // className='form-check-input align-self-center'
                              id={`product-${product.code}`}
                              checked={trackSelected.includes(product)}
                              onChange={() => handleMultiProductSelection(product)}
                              disabled
                              // disabled={
                              //   (trackSelected.length === maxTracked &&
                              //     !trackSelected.includes(product)) ||
                              //   product.name === 'TECHNOLOGY' ||
                              //   product.name === 'ECONOMY'
                              // }
                            />
                          </div>
                        </Col>
                      )}
                    </Row>
                  </Col>
                )
              })}
          </Row>
        </Container>
      )
    },
    [handleMultiProductSelection, trackSelected]
  )

  const renderItems = useCallback(
    (products?: ProductModel[]): JSX.Element[] | JSX.Element | null => {
      if (products)
        if (products.length > 1) {
          if (!productRef.current) {
            // const selectedProd = !soldOutItems.includes(products[0].name)
            //   ? products[0]
            //   : products[1]
            const selectedProd = products.find((item) => !soldOutItems.includes(item.name))
            if (selectedProd) handleMultiProductSelection(selectedProd)
            productRef.current = true
          }

          return renderMultipleProduct(productCategory?.products)
        } else return renderSingleProduct(products[0])
      return null
    },
    [
      renderMultipleProduct,
      renderSingleProduct,
      handleMultiProductSelection,
      productCategory?.products,
    ]
  )

  const backgroundColor = useMemo(() => {
    if (productCategory?.refCodes) {
      const bgColor = productCategory?.refCodes
        .split(',')
        .find((_item) => _item.startsWith('BG'))
        ?.split('.')[1]
      return bgColor || 'default'
    }
  }, [productCategory?.refCodes])

  const imageUrl = useMemo(() => {
    if (productCategory?.photo) {
      return `${PUBLIC_FILE_URL}/${productCategory?.photo?.slug}`
    }
  }, [productCategory?.photo])

  return (
    <Container className='px-0 category-container d-flex flex-column'>
      <Row className=''>
        <Col className='position-relative'>
          <div style={{overflow: 'hidden'}} className='category-header-container m-2 '>
            {productCategory?.name === 'TRACK ACCESS' && (
              <div className='ribbon py-2'>
                <span className={`${robotoCondensedBold.className} inclusive-blink`}>SOLD OUT</span>
              </div>
            )}
            {productCategory?.name === 'PREMIUM' && daysLeft > -1 && (
              <div className='ribbon py-2'>
                <span className={`${robotoCondensedBold.className} inclusive-blink`}>
                  {daysLeft} DAYS LEFT
                </span>
              </div>
            )}

            <div className='category-title-container text-center py-3 mt-4'>
              <h1
                style={{zIndex: 1}}
                className={`${monumentExtendedRegular.className} fs-5 position-relative`}
              >
                {/* {productCategory?.products && productCategory?.products.length > 1 && (
                  <>
                    CHOOSE YOUR <br />
                  </>
                )} */}
                {productCategory?.name}
              </h1>
            </div>
          </div>
        </Col>
      </Row>
      <Row className='d-flex flex-grow-1 mb-2'>
        <Col>
          <Stack dir='vertical' className='category-body mx-2 h-100'>
            {imageUrl && (
              <Col className='py-0'>
                <Image
                  style={{
                    borderTopLeftRadius: '10px',
                    borderTopRightRadius: '10px',
                  }}
                  src={imageUrl}
                  height={250}
                  width={200}
                  className='img-fluid card-img-top m-auto'
                  alt={`Inspire`}
                  loading='lazy'
                />
              </Col>
            )}
            <Col>{renderItems(productCategory?.products)}</Col>
            <Col className='p-3'>
              <DraftJsRenderer>{productCategory?.instructions}</DraftJsRenderer>
            </Col>
            {productCategory?.products && productCategory?.products.length > 1 && total > 0 && (
              <Col>
                <div className='d-flex flex-row justify-content-center align-items-baseline'>
                  <span className={`${robotoCondensed.className} currency fw-bold me-1 mb-0`}>
                    AED
                  </span>
                  <h2 className='mb-0'>{renderPrice(total)}</h2>
                </div>
              </Col>
            )}
            <Col className='text-center py-3 align-content-end'>
              {productCategory.name === 'TRACK ACCESS' ? null : (
                <Button
                  type='button'
                  onClick={() => bookNow(productCategory)}
                  className={`${
                    disableBooked.includes(productCategory.name)
                      ? `btn-sold-out`
                      : `btn-booking-${backgroundColor?.toLowerCase()}`
                  } px-4 my-auto h-50px`}
                  disabled={
                    (productCategory?.products &&
                      productCategory?.products.length > 1 &&
                      trackSelected.length === 0) ||
                    loading ||
                    tabLoading ||
                    disableBooked.includes(productCategory.name)
                  }
                >
                  {loading && (
                    <Spinner className='me-2' animation='grow' size='sm' variant='secondary' />
                  )}
                  {disableBooked.includes(productCategory.name) ? 'SOLD OUT' : 'BOOK YOUR TICKET'}
                </Button>
              )}
            </Col>
          </Stack>
        </Col>
      </Row>
    </Container>
  )
}

export default ProductCategoryCard

export const LAST_PRICE_CODE = 'LASTPRICE'
export const LAST_PRICE_DATE_CODE = 'LASTPRICEDATE'
