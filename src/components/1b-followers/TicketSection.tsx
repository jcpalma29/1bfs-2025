/* eslint-disable react-hooks/rules-of-hooks */
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {Button, Col, Container, Row, Spinner} from 'react-bootstrap'
import Marquee from 'react-fast-marquee'
import {useCallback, useMemo, useState} from 'react'
import {KTSVG} from '../icon/KSTVG'
import Image from 'next/image'
import SelectTicketModal from '../modals/SelectTicketModal'
import {ProductCategory} from '@/data/types/ProductCategory'
import {useRouter} from 'next/router'

import {Validators} from '@/utils/Validators'
import {ProductModel} from '@/data/types/Product'
import {usePriceFormatter} from '@/hooks/usePriceFormatter'

const STANDARD_DESC = [
  {
    desc: 'All Tracks Sessions',
  },
  {
    desc: 'All Tracks Workshops',
  },
  {
    desc: 'Networking Opportunities',
  },
  {
    desc: '20% Discount on Off-Summit Events',
  },
  {
    desc: 'Access to Closing Ceremony',
  },
  {
    desc: "Includes Entry to Cairokee's Concert",
  },
]

const VIP_DESC = [
  {
    desc: 'Access to Speakers Lounge',
  },
  {
    desc: 'Exclusive Networking Opportunities',
  },
  {
    desc: 'Valet Parking at Venue',
  },
  {
    desc: 'Access to All Off-Summit Events',
  },
]

interface TicketSectionProps {
  productCategory?: ProductCategory[]
}
const TicketSection = ({productCategory}: TicketSectionProps) => {
  const [loading, setIsLoading] = useState<boolean>(false)
  const [show, setShow] = useState<boolean>(false)
  const router = useRouter()

  const handleClose = useCallback(() => {
    setShow(false)
  }, [])

  const bookNow = useCallback(
    async (name: string) => {
      setIsLoading(true)
      const findInd =
        productCategory &&
        productCategory.length &&
        productCategory?.findIndex((item) => item.name === name)
      let xlink = ''
      if (productCategory?.length && (findInd === 0 || (findInd && findInd > -1))) {
        const product = productCategory[findInd].products[0]
        xlink = product ? `${product.code}-${product.name.replaceAll(' ', '-').toLowerCase()}` : ''
        if (product) {
          const {COUPON_CODE} = GetVoucherDetails(product)

          if (COUPON_CODE) {
            xlink += `?code=${COUPON_CODE}`
          }
        }

        router.push(`/tickets/${xlink}`)
      }
    },
    [router, productCategory]
  )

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
  const renderPrice = (price: number | null | undefined) => {
    return price ? usePriceFormatter(price?.toString()) : null
  }

  const lastPriceDate = useMemo(() => {
    if (productCategory?.length) {
      const premiumProductIndex = productCategory?.findIndex(
        (item) => item.name === PREMIUM_PRODUCT
      )
      if (premiumProductIndex === 0 || premiumProductIndex > -1) {
        const lastPriceDate = productCategory[
          premiumProductIndex
        ].products[0].customFieldValues.find(
          (_item) => _item.customFieldCode === LAST_PRICE_DATE_CODE
        )
        return lastPriceDate?.value
      }
    }
  }, [productCategory])

  const lastPrice = useMemo(() => {
    if (productCategory?.length) {
      const premiumProductIndex = productCategory?.findIndex(
        (item) => item.name === PREMIUM_PRODUCT
      )
      if (premiumProductIndex > -1) {
        const lastPrice = productCategory[premiumProductIndex].products[0].customFieldValues.find(
          (_item) => _item.customFieldCode === LAST_PRICE_CODE
        )
        return lastPrice?.value
      }
    }
  }, [productCategory])

  const premiumProduct = useMemo(() => {
    if (productCategory?.length) {
      const _premiumProduct = productCategory?.find((item) => item.name === PREMIUM_PRODUCT)
      if (_premiumProduct?.products.length) {
        const {PRICE} = GetVoucherDetails(_premiumProduct.products[0])
        return {
          product: _premiumProduct?.products[0],
          price: PRICE,
        }
      }
    }
  }, [productCategory])

  const vipProduct = useMemo(() => {
    if (productCategory?.length) {
      const _vipProduct = productCategory?.find((item) => item.name === VIP_PRODUCT)
      if (_vipProduct?.products.length) {
        const {PRICE} = GetVoucherDetails(_vipProduct.products[0])
        return {
          product: _vipProduct?.products[0],
          price: PRICE,
        }
      }
    }
  }, [productCategory])

  return (
    <Container
      fluid
      className='px-0 bg-awards-color'
      style={{
        background: '#17292D',
      }}
    >
      <Row>
        <Col style={{zIndex: '9', marginTop: '-20px'}}>
          <div className='bg-slider-ticket text-black'>
            <Marquee autoFill={true} speed={70}>
              <h6 className='py-3 m-0'>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>
                  BOOK YOUR TICKET NOW
                </span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>
                  LIMITED TICKETS!
                </span>
              </h6>
            </Marquee>
          </div>

          <Container fluid='xl' className='px-4 py-5 mt-0 mt-sm-5'>
            <Row>
              <Col sm={12} className='text-center'>
                <h1
                  className={`${monumentExtendedRegular.className} mb-4 follower-tickets-heading `}
                >
                  TICKETS ARE SELLING FAST,
                </h1>
                <h1 className={`${monumentExtendedRegular.className} text-white mb-5`}>
                  SECURE YOURS NOW!
                </h1>
              </Col>
            </Row>
            <Row className='d-flex justify-content-center' id='tickets'>
              {/* <Col xl={3} sm={6} xs={12} md={6} lg={4} className='pt-5'>
                <Container
                  className=' br-15px p-4'
                  style={{
                    background: '#F9F8F8',
                  }}
                >
                  <Row>
                    <Col>
                      <KTSVG path='/static/images/icons/socialMedia/standard-ticket.svg' />
                      <h2 className={`${monumentExtendedRegular.className} mt-3`}>STANDARD</h2>
                      <span className={`${robotoCondensed.className} fs-30px`}>
                        Track Specific Access
                      </span>
                      <div className='d-flex flex-row align-items-baseline mt-3'>
                        <span className={`${robotoCondensedBold.className} me-2 mb-0`}>AED</span>
                        <h1 className='mb-0 me-2'>250</h1>
                        <span className={`${robotoCondensed.className}`}>per track</span>
                      </div>
                    </Col>
                  </Row>
                  <Row className=''>
                    <div
                      style={{
                        borderTop: '1px solid',
                        borderColor: '#E6E6E6',
                      }}
                      className={`${robotoCondensed.className} mt-3 `}
                    >
                      {STANDARD_DESC.map((item, index) => {
                        return (
                          <span
                            style={{
                              display: 'block',
                              fontSize: '15px',
                              color: 'black',
                              paddingTop: '8px',
                            }}
                            key={`desc-${index}`}
                          >
                            <Image
                              src='/static/images/icons/check-mark-circle.svg'
                              alt=''
                              width={15}
                              height={15}
                              className='me-2'
                            />
                            {item.desc}
                          </span>
                        )
                      })}
                    </div>
                  </Row>
                  <Row>
                    <Col className=' mt-5'>
                      <Button
                        type='button'
                        onClick={() => handleOpen()}
                        className={`px-4 my-auto h-50px w-100 border-0`}
                        style={{
                          background:
                            'radial-gradient(84.2% 3893.54% at 12.9% 46.72%, #606060 0%, #25272F 100%)',
                        }}
                        disabled={loading}
                      >
                        <span className={`${monumentExtendedRegular.className} text-white`}>
                          Select Track
                        </span>
                      </Button>
                    </Col>
                  </Row>
                </Container>
              </Col> */}
              {/* all track access */}
              <Col xl={3} sm={6} xs={12} md={6} lg={4} className='mt-sm-0 mt-5'>
                <div className='h-100 p-2 bg-white br-15px d-flex flex-column'>
                  <Container
                    style={{
                      minHeight: '3rem',
                      color: '#243EA2',
                    }}
                    className='text-center align-content-center fs-20px'
                  >
                    <span className='me-1'>&#10023;</span>
                    <span className={`${monumentExtendedRegular.className}`}>MOST POPULAR</span>
                    <span className='ms-1'>&#10023;</span>
                  </Container>
                  <Container
                    className=' flex-grow-1 br-15px p-3 d-flex flex-column'
                    style={{
                      // background: '#6A8AFF',
                      background:
                        'linear-gradient(180deg, rgba(106, 138, 255, 0.5) 0%, rgba(106, 138, 255, 0.08) 100%)',
                    }}
                  >
                    <Row>
                      <Col>
                        <div
                          style={{
                            justifyContent: 'space-between',
                          }}
                          className='d-flex'
                        >
                          <KTSVG path='/static/images/icons/socialMedia/most-popular-ticket.svg' />
                          {/* <Badge
                            uppercase
                            className={`text-center badge-status p-1 fs-14px align-self-center p-2 mb-4`}
                            variant={'white'}
                          >
                            {lastPriceDate && (
                              <span
                                style={{color: 'red'}}
                                className={`fw-bold ${robotoCondensed.className}`}
                              >
                                {lastPriceDate}
                              </span>
                            )}
                          </Badge> */}
                          {lastPriceDate && (
                            <div
                              style={{
                                background: '#FFECEC80',
                                borderRadius: '10px',
                                verticalAlign: 'baseline',
                              }}
                              className='text-uppercase mb-4 p-2'
                            >
                              <span
                                style={{
                                  color: 'red',
                                }}
                                className={`fw-bold ${robotoCondensed.className}`}
                              >
                                {lastPriceDate}
                              </span>
                            </div>
                          )}
                        </div>

                        <h2 className={`${monumentExtendedRegular.className} mt-3`}>
                          {premiumProduct?.product.productCategory.name}
                        </h2>
                        <span className={`${robotoCondensed.className} fs-20px`}>
                          All Track Access
                        </span>
                        <div className='d-flex flex-row align-items-baseline mt-3'>
                          <span className={`${robotoCondensedBold.className} me-2 mb-0 fs-20px`}>
                            AED
                          </span>
                          <span className={`${robotoCondensedBold.className} me-2 mb-0 fs-45px`}>
                            {renderPrice(premiumProduct?.price)}
                          </span>
                          {lastPrice && (
                            <h4
                              className={`${robotoCondensed.className} text-center mb-0 text-danger`}
                            >
                              <del>{lastPrice}</del>
                            </h4>
                          )}
                        </div>
                      </Col>
                    </Row>
                    <Row className=''>
                      <div
                        style={{
                          borderTop: '1px solid',
                          borderColor: '#E6E6E6',
                        }}
                        className={`${robotoCondensed.className} mt-3 `}
                      >
                        {STANDARD_DESC.map((item, index) => {
                          return (
                            <span
                              style={{
                                display: 'block',
                                fontSize: '15px',
                                color: 'black',
                                paddingTop: '8px',
                              }}
                              key={`desc-${index}`}
                            >
                              <Image
                                src='/static/images/icons/check-mark-circle-blue.svg'
                                alt=''
                                width={15}
                                height={15}
                                className='me-2'
                              />
                              {item.desc}
                            </span>
                          )
                        })}
                      </div>
                    </Row>
                    <Row className='mt-auto'>
                      <Col className=' mt-5'>
                        <Button
                          type='button'
                          onClick={() =>
                            bookNow(premiumProduct?.product.productCategory.name || PREMIUM_PRODUCT)
                          }
                          className={`px-4 my-auto h-50px w-100 border-0`}
                          style={{
                            // background: 'linear-gradient(90deg, #2B449D 0%, #0B1D5D 100%)',
                            background: 'gray',
                          }}
                          disabled={true}
                        >
                          {loading && (
                            <Spinner
                              className='me-2'
                              animation='grow'
                              size='sm'
                              variant='secondary'
                            />
                          )}
                          <span className={`${monumentExtendedRegular.className} text-white`}>
                            SOLD OUT
                          </span>
                        </Button>
                      </Col>
                    </Row>
                  </Container>
                </div>
              </Col>
              {/* vip */}
              <Col xl={3} sm={6} xs={12} md={6} lg={4} className='pt-5 mt-auto'>
                <Container
                  className=' br-15px p-4'
                  style={{
                    background: 'linear-gradient(to bottom right, #faca86, #f1d9c1',
                  }}
                >
                  <Row>
                    <Col>
                      <KTSVG path='/static/images/icons/socialMedia/vip-ticket.svg' />
                      <h2 className={`${monumentExtendedRegular.className} mt-3`}>
                        {vipProduct?.product.productCategory.name || VIP_PRODUCT}
                      </h2>
                      <span className={`${robotoCondensed.className} fs-20px`}>
                        All Track Access
                      </span>
                      <div className='d-flex flex-row align-items-baseline mt-3'>
                        <span className={`${robotoCondensedBold.className} me-2 mb-0 fs-20px`}>
                          AED
                        </span>
                        <span className={`${robotoCondensedBold.className} me-2 mb-0 fs-45px`}>
                          {renderPrice(vipProduct?.price)}
                        </span>
                      </div>
                    </Col>
                  </Row>
                  <Row className=''>
                    <div
                      style={{
                        borderTop: '1px solid',
                        borderColor: '#DCB28E',
                        paddingTop: '20px',
                      }}
                      className={`${robotoCondensed.className} mt-3`}
                    >
                      <span className={`${robotoCondensed.className} fs-15px fw-bold`}>
                        Everything in Premium Plus
                      </span>
                      {VIP_DESC.map((item, index) => {
                        return (
                          <span
                            style={{
                              display: 'block',
                              fontSize: '15px',
                              color: 'black',
                              paddingTop: '8px',
                            }}
                            key={`desc-${index}`}
                          >
                            <Image
                              src='/static/images/icons/check-mark-circle-gold.svg'
                              alt=''
                              width={15}
                              height={15}
                              className='me-2'
                            />
                            {item.desc}
                          </span>
                        )
                      })}
                    </div>
                  </Row>
                  <Row>
                    <Col className=' mt-5'>
                      <Button
                        type='button'
                        onClick={() =>
                          bookNow(vipProduct?.product.productCategory.name || VIP_PRODUCT)
                        }
                        className={`px-4 my-auto h-50px w-100 border-0`}
                        style={{
                          // background: 'linear-gradient(91.39deg, #C4832B 2.77%, #8F530E 99.73%)',
                          background: 'gray',
                        }}
                        disabled={true}
                      >
                        {loading && (
                          <Spinner
                            className='me-2'
                            animation='grow'
                            size='sm'
                            variant='secondary'
                          />
                        )}
                        <span className={`${monumentExtendedRegular.className} text-white`}>
                          SOLD OUT
                        </span>
                      </Button>
                    </Col>
                  </Row>
                </Container>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
      <SelectTicketModal
        isOpen={show}
        onClose={handleClose}
        loading={loading}
        productCategory={productCategory}
      />
    </Container>
  )
}

export default TicketSection

export const LAST_PRICE_CODE = 'LASTPRICE'
export const LAST_PRICE_DATE_CODE = 'LASTPRICEDATE'
export const VIP_PRODUCT = 'VIP'
export const PREMIUM_PRODUCT = 'PREMIUM'
