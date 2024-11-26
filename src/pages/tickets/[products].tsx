/* eslint-disable react-hooks/rules-of-hooks */

import _ from 'lodash'
import {Layout} from '@/components/Layout'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {GetProductsByCodes} from '@/data/api/Products'
import {ProductModel} from '@/data/types/Product'
import {usePriceFormatter} from '@/hooks/usePriceFormatter'
import {robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {GetServerSideProps} from 'next'
import {ChangeEvent, useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {Button, ButtonGroup, Col, Container, Row, Spinner} from 'react-bootstrap'
import Wizard from '@/components/booking/Wizard'
import {Country} from '@/data/types/Country'
import {GetCountries} from '@/data/api/AppConfig'
import {CartItem, FormStep} from '@/data/types/Booking'
import {MetaCustomHead} from '@/components/MetaHead'
import {TextInput} from '@/components/textInput/TextInput'
import {GetVoucherDetails} from '@/redux/axiosCrud'
import {VoucherModel} from '@/components/models/VoucherModel'
import {Badge} from '@/components/badge/Badge'
import {useSearchParams} from 'next/navigation'
import {AgendaModel} from '@/data/types/Agenda'
import {GetAgendaList} from '@/data/api/Agenda'

interface PageProps {
  appData?: DefaulLayoutDataProps
  productsBooked: ProductModel[]
  countries: Country[]
  eventAgendaList: AgendaModel[]
}

export const refCodeNotIncluded = ['EX.DISCOUNT']
export const acceptedVouchersType = ['percentage']
export const offSummitRefcode = ['PC.OFF.SUMMIT']
export const workshopRefcode = ['PC.WORKSHOP']
export const getServerSideProps: GetServerSideProps<PageProps> = async (context) => {
  try {
    const appData = await DefaulLayoutData()
    const eventAgenda = await GetAgendaList()
    const countries = await GetCountries()
    let productsBooked: ProductModel[] = []
    const {products} = context.query
    if (products) {
      const items = (products as string).split(',')
      const itemCodes: string[] = []
      items.map((p) => itemCodes.push(p.split('-')[0]))
      productsBooked = await GetProductsByCodes(itemCodes)
    }
    return {props: {appData, productsBooked, countries, eventAgendaList: eventAgenda}}
  } catch (error) {
    return {props: {productsBooked: [], countries: [], eventAgendaList: []}}
  }
}

const BookingPage = ({appData, productsBooked, countries, eventAgendaList}: PageProps) => {
  const [currentStep, setCurrentStep] = useState(FormStep.REGISTER)
  const [total, setTotal] = useState<number>(_.sumBy(productsBooked, 'price'))
  const [voucher, setVoucher] = useState<string>('')
  const [discountedPrice, setDiscountedPrice] = useState<number>(0)
  const [discountAmt, setDiscountAmt] = useState<number>(0)
  const [discountType, setDiscountType] = useState<string>('percentage')
  const [totalDiscountAmt, setTotalDiscountAmt] = useState<number>(0)
  const [loader, setLoader] = useState<boolean>(false)
  const [voucherDetails, setVoucherDetails] = useState<VoucherModel | null>(null)
  const [errors, setErrors] = useState<string>('')
  const initVoucher = useRef(false)

  const [cartItems, setCartItems] = useState<CartItem[]>((): CartItem[] => {
    const _cartItems: CartItem[] = []

    productsBooked.map((product) => {
      let usedCapacityPlusQty = 0
      if (product.usedCapacity && product.capacity) {
        usedCapacityPlusQty = product.capacity - product.usedCapacity
      } else {
        usedCapacityPlusQty = 1
      }
      const cartItem: CartItem = {
        code: product.code,
        name: product.name,
        description: product?.description,
        qty: usedCapacityPlusQty ? 1 : 0,
        price: product.price,
        capacity: product.capacity,
        usedCapacity: product.usedCapacity,
        isMax: false,
        isFree: product?.price === 0 && product?.qty === 1 ? true : false,
      }

      _cartItems.push(cartItem)
    })

    return _cartItems
  })
  const maxItem = 5

  const handleRemoveVoucher = useCallback(() => {
    setDiscountType('')
    setDiscountedPrice(0)
    setVoucher('')
    setVoucherDetails(null)
    setDiscountAmt(0)
    setTotalDiscountAmt(0)
    setErrors('')
  }, [setVoucherDetails])

  const handleComputeDiscount = useCallback(
    (voucher: VoucherModel, total: number) => {
      let vipTotalAmount = 0
      for (const product of productsBooked) {
        const refCodes = product.refCodes && product.refCodes.split(',')
        if (refCodes) {
          if (refCodes.length) {
            if (voucher?.template) {
              if (voucher.consumed >= voucher.maximumAllowedUsage || 0) {
                if (product && product.price) {
                  const productQTY = cartItems.find((item) => item.code === product.code)?.qty
                  if (productQTY) vipTotalAmount += product.price * productQTY
                  continue
                }
              }
              const templateRefCodes = voucher.template.refCodes.split(',')

              if (templateRefCodes.length) {
                if (refCodes.some((t) => templateRefCodes.includes(t))) {
                  continue
                }
              } else {
                if (refCodes.some((t) => t === voucher?.template?.refCodes)) {
                  continue
                }
              }
            }

            if (
              product &&
              product.price &&
              (refCodes.some((x) => refCodeNotIncluded.includes(x)) || voucher.template)
            ) {
              const productQTY = cartItems.find((item) => item.code === product.code)?.qty
              if (productQTY) vipTotalAmount += product.price * productQTY
            }
          } else {
            if (voucher?.template) {
              if (voucher.consumed >= voucher.maximumAllowedUsage || 0) {
                if (product && product.price) {
                  const productQTY = cartItems.find((item) => item.code === product.code)?.qty
                  if (productQTY) vipTotalAmount += product.price * productQTY
                  continue
                }
              }

              const templateRefCodes = voucher.template.refCodes.split(',')
              if (templateRefCodes.length) {
                if (templateRefCodes.includes(product.refCodes)) {
                  continue
                }
              } else {
                if (product.refCodes === voucher?.template?.refCodes) {
                  continue
                }
              }
            }

            if (
              product &&
              product.price &&
              (refCodes.some((x) => refCodeNotIncluded.includes(x)) || voucher.template)
            ) {
              const productQTY = cartItems.find((item) => item.code === product.code)?.qty
              if (productQTY) vipTotalAmount += product.price * productQTY
            }
          }
        } else {
          if (product && product.price && voucher.template) {
            const productQTY = cartItems.find((item) => item.code === product.code)?.qty
            if (productQTY) vipTotalAmount += product.price * productQTY
          }
        }
      }
      if (total === vipTotalAmount) {
        setErrors('Cannot apply voucher to this product.')
        setVoucherDetails(null)
        return
      }

      const totalDiff = total - vipTotalAmount
      if (voucher.type === 'percentage' && totalDiff) {
        setDiscountType(voucher.type)
        setDiscountAmt(voucher.amount)
        const discountedPrice = (voucher.amount / 100) * Number(totalDiff)
        setDiscountedPrice(discountedPrice)
        setTotalDiscountAmt(voucher.amount)
      } else {
        setDiscountedPrice(0)
        setTotalDiscountAmt(voucher.amount)
      }
    },
    [productsBooked, cartItems]
  )

  const increment = useCallback(
    (cartItem: CartItem) => {
      const _cartItems: CartItem[] = []
      cartItems.map((item) => {
        if (item.code === cartItem.code && item.qty < maxItem) {
          const _capacity = item.capacity || 0
          const _usedCapacity = item.usedCapacity || 0
          const usedCapacityPlusQty = item.qty + _usedCapacity
          if (_capacity === 0) {
            item.qty++
          } else if (_capacity && usedCapacityPlusQty < _capacity) {
            item.qty++
          } else {
            item.isMax = true
          }
        }
        _cartItems.push(item)
      })

      setCartItems(_cartItems)
      setTotal(_.sumBy(_cartItems, (i: CartItem) => i.qty * (i?.price || 0)))

      if (voucherDetails) {
        const currentTotal = Number(_.sumBy(_cartItems, (i: CartItem) => i.qty * (i?.price || 0)))
        handleComputeDiscount(voucherDetails, currentTotal)
      }
    },
    [cartItems, voucherDetails, handleComputeDiscount]
  )

  const decrement = useCallback(
    (cartItem: CartItem) => {
      const _cartItems: CartItem[] = []
      cartItems.map((item) => {
        if (item.code === cartItem.code && item.qty != 1) {
          item.isMax = false
          item.qty--
        }
        _cartItems.push(item)
      })

      setCartItems(_cartItems)
      setTotal(_.sumBy(_cartItems, (i: CartItem) => i.qty * (i?.price || 0)))

      if (voucherDetails) {
        const currentTotal = Number(_.sumBy(_cartItems, (i: CartItem) => i.qty * (i?.price || 0)))
        handleComputeDiscount(voucherDetails, currentTotal)
      }
    },
    [cartItems, voucherDetails, handleComputeDiscount]
  )

  const handleVoucherChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    setErrors('')
    const value = e.target.value
    setVoucher(value.replace(/\s/g, ''))
  }, [])

  const handleApplyVoucher = useCallback(async () => {
    setLoader(true)
    const hasNoQty = cartItems.find((cart) => cart.qty > 0)
    if (!hasNoQty) {
      setErrors('No quantity on cart items')
      setLoader(false)
      return
    }
    if (voucher) {
      try {
        const {data} = await GetVoucherDetails(voucher)
        if (data) {
          if (!acceptedVouchersType.includes(data.type)) {
            handleRemoveVoucher()
            setErrors('Invalid voucher code.')
          } else {
            setErrors('')
            setVoucherDetails(data)
            handleComputeDiscount(data, total)
          }
        }
      } catch (e: any) {
        setErrors('Invalid voucher code.')
        setVoucherDetails(null)
        setVoucher('')
      } finally {
        setLoader(false)
      }
    }
  }, [voucher, total, handleRemoveVoucher, handleComputeDiscount, cartItems])

  const totalPrice = useMemo(() => {
    if (voucher && voucherDetails && total) {
      if (discountType === 'percentage') {
        return total - discountedPrice
      } else {
        return discountedPrice
      }
    } else {
      return total
    }
  }, [voucher, voucherDetails, total, discountedPrice, discountType])

  const renderPrice = (price: number | null | undefined) => {
    return price ? usePriceFormatter(price?.toString()) : null
  }

  const renderItem = useCallback(
    (product: CartItem) => {
      return (
        <>
          {product.qty > 0 ? (
            <>
              <h3 className={`${robotoCondensedBold.className}`}>{product.name}</h3>
              <p className={`${robotoCondensed.className} fs-18px`}>{product?.description}</p>
            </>
          ) : (
            <>
              <h3 className={`${robotoCondensedBold.className}`}>
                <del>{product.name}</del>
              </h3>
              <p className={`${robotoCondensed.className} fs-18px`}>
                <del>{product?.description}</del>
              </p>
            </>
          )}
          <div className='d-flex flex-row justify-content-between align-items-center'>
            <div>
              <ButtonGroup className={`multi-qty`}>
                <Button
                  disabled={currentStep !== FormStep.REGISTER}
                  variant='outline-dark fs-4'
                  onClick={() => decrement(product)}
                >
                  -
                </Button>
                <Button variant='outline-dark border-0 px-3 fs-5' disabled>
                  {product.qty}
                </Button>
                <Button
                  disabled={currentStep !== FormStep.REGISTER || product.isMax}
                  variant='outline-dark fs-4'
                  onClick={() => increment(product)}
                >
                  +
                </Button>
              </ButtonGroup>
              {product.isMax && (
                <span role='alert' className={`ms-1 text-danger ${robotoCondensed.className}`}>
                  No slots available
                </span>
              )}
            </div>
            <div className={`fs-3`}>{renderPrice((product?.price || 0) * product.qty)}</div>
          </div>
        </>
      )
    },
    [currentStep, decrement, increment]
  )

  const renderCartItems = useCallback(() => {
    return cartItems.map((product: CartItem, idx: number) => {
      return (
        <Col key={idx} className={`${idx === 0 && 'pt-3'}`}>
          {renderItem(product)}
        </Col>
      )
    })
  }, [cartItems, renderItem])

  const headTitle = useMemo(() => {
    if (cartItems) {
      let _title = ''
      const productTitle: string[] = []
      cartItems.map((_product) => {
        productTitle.push(_product.name)
      })

      _title = productTitle.join(' - ')
      return `1 Billion Followers Summit - ${_title}`
    }
  }, [cartItems])

  const metaDescription = useMemo(() => {
    if (cartItems) {
      let content = ''
      const _productContent: string[] = []
      cartItems.map((_product) => {
        _productContent.push(`${_product.name} - ${_product.description}`)
      })

      content = _productContent.join(' ')
      return content
    }
    return ''
  }, [cartItems])

  const productIsFree = useMemo(() => {
    const found = cartItems.find((item) => item.isFree && item.qty === 0)
    if (found) {
      return false
    }
    return true
  }, [cartItems])

  const searchParams = useSearchParams()
  const voucherCode = searchParams.get('code')

  useEffect(() => {
    let timeOut: any
    if (voucherCode) {
      if (!initVoucher.current) {
        setVoucher(voucherCode)
        timeOut = setTimeout(() => {
          handleApplyVoucher()
          initVoucher.current = true
        }, 1000)
      }
    }

    return () => {
      if (timeOut) clearTimeout(timeOut)
    }
  }, [handleApplyVoucher, voucherCode])

  return (
    <>
      <MetaCustomHead title={headTitle} description={metaDescription} />
      <main className='bg-linear'>
        <Layout appData={appData}>
          <Container fluid='xl' className='mb-5 pb-5'>
            <Row>
              <Col>
                <NavHeader agenda={eventAgendaList} />
              </Col>
            </Row>
            <Row>
              <Col>
                <Container fluid className='wizard py-3 my-4'>
                  <Row className='gy-4'>
                    <Col md={5}>
                      <div className='cart d-flex flex-grow pt-2 h-100'>
                        <Container fluid className='d-flex justify-content-between flex-column'>
                          <Row className='d-flex flex-column mb-4'>
                            <Col>
                              <h1 className={`${robotoCondensedBold.className} mt-2`}>
                                TICKET SUMMARY
                              </h1>
                            </Col>
                            <Col>
                              <Container fluid className='px-0'>
                                <Row className='gy-3 d-flex flex-column'>{renderCartItems()}</Row>
                              </Container>
                            </Col>
                          </Row>

                          <Row className='d-flex flex-column'>
                            {voucherDetails ? (
                              <Col className='d-flex flex-column justify-content-between align-content-baseline cart-total py-4 gap-2'>
                                <div className='d-flex flex-row justify-content-between'>
                                  <h5 className={`mt-auto ${robotoCondensed.className}`}>
                                    Sub Total
                                  </h5>
                                  <div className='d-flex flex-row align-items-center'>
                                    <h5 className={`mt-auto ${robotoCondensed.className}`}>
                                      {usePriceFormatter(total.toString())}
                                    </h5>
                                  </div>
                                </div>

                                <div className='d-flex flex-row justify-content-between align-content-baseline'>
                                  <div className='d-flex gap-2'>
                                    <h5 className={`${robotoCondensed.className}`}>{`${
                                      discountType === 'percentage'
                                        ? `Discount (${totalDiscountAmt}%)`
                                        : `Discounted amount (${totalDiscountAmt})`
                                    }`}</h5>
                                    <div onClick={handleRemoveVoucher}>
                                      <Badge
                                        uppercase
                                        className='text-center badge-status text-white bg-black'
                                        variant='danger'
                                      >
                                        remove
                                      </Badge>
                                    </div>
                                  </div>

                                  <div className='d-flex flex-column gap-1 align-items-center'>
                                    <div className='d-flex flex-row align-items-center mb-auto'>
                                      <h5 className={`${robotoCondensed.className} me-2`}>-</h5>
                                      <h5 className={`${robotoCondensed.className}`}>
                                        {discountType === 'percentage'
                                          ? usePriceFormatter(discountedPrice.toString())
                                          : usePriceFormatter(discountAmt.toString())}
                                      </h5>
                                    </div>
                                  </div>
                                </div>
                              </Col>
                            ) : (
                              <Col className='d-flex flex-row justify-content-between align-content-baseline cart-total py-2 gap-2'>
                                <div className='flex-grow-1'>
                                  <TextInput
                                    placeholder='Enter Voucher Code'
                                    label=''
                                    noMargin
                                    labelClassName={`${robotoCondensedBold.className}`}
                                    inputClassName={`border ${robotoCondensed.className} `}
                                    errorClassName={`${robotoCondensed.className}`}
                                    onChange={handleVoucherChange}
                                    value={voucher}
                                    errorMessage={errors ? errors : ''}
                                    isTouched={errors ? true : false}
                                  />
                                </div>
                                <div className='align-content-center'>
                                  <Button
                                    onClick={handleApplyVoucher}
                                    disabled={loader || !voucher}
                                    className='px-5'
                                    size='lg'
                                  >
                                    {loader && (
                                      <Spinner
                                        className='me-2'
                                        animation='grow'
                                        size='sm'
                                        variant='secondary'
                                      />
                                    )}
                                    <span className={`${robotoCondensedBold.className} text-white`}>
                                      APPLY
                                    </span>
                                  </Button>
                                </div>
                              </Col>
                            )}

                            <Col className='d-flex flex-row justify-content-between align-content-baseline cart-total pt-3'>
                              <h1 className={`${robotoCondensedBold.className}`}>TOTAL</h1>
                              <div className='d-flex flex-row align-items-center'>
                                <span className='me-1'>AED</span>
                                <h1>{usePriceFormatter(totalPrice.toString())}</h1>
                              </div>
                            </Col>
                          </Row>
                        </Container>
                      </div>
                    </Col>
                    <Col>
                      <Container fluid='xl' className='forms p-3 h-100'>
                        <Row>
                          <Col>
                            <Wizard
                              countries={countries}
                              productItems={productIsFree ? 1 : total}
                              cartItem={cartItems}
                              currentStep={currentStep}
                              setCurrentStep={setCurrentStep}
                              voucher={voucher}
                            />
                          </Col>
                        </Row>
                      </Container>
                    </Col>
                  </Row>
                </Container>
              </Col>
            </Row>
          </Container>
        </Layout>
      </main>
    </>
  )
}

export default BookingPage
