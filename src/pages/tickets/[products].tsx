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
import {useCallback, useMemo, useState} from 'react'
import {Button, ButtonGroup, Col, Container, Row} from 'react-bootstrap'
import Wizard from '@/components/booking/Wizard'
import {Country} from '@/data/types/Country'
import {GetCountries} from '@/data/api/AppConfig'
import {CartItem, FormStep} from '@/data/types/Booking'
import {MetaCustomHead} from '@/components/MetaHead'

interface PageProps {
  appData?: DefaulLayoutDataProps
  productsBooked: ProductModel[]
  countries: Country[]
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (context) => {
  try {
    const appData = await DefaulLayoutData()
    const countries = await GetCountries()
    let productsBooked: ProductModel[] = []
    const {products} = context.query
    if (products) {
      const items = (products as string).split(',')
      const itemCodes: string[] = []
      items.map((p) => itemCodes.push(p.split('-')[0]))
      productsBooked = await GetProductsByCodes(itemCodes)
    }
    return {props: {appData, productsBooked, countries}}
  } catch (error) {
    return {props: {productsBooked: [], countries: []}}
  }
}

const BookingPage = ({appData, productsBooked, countries}: PageProps) => {
  const [currentStep, setCurrentStep] = useState(FormStep.REGISTER)
  const [total, setTotal] = useState<number>(_.sumBy(productsBooked, 'price'))
  const [cartItems, setCartItems] = useState<CartItem[]>((): CartItem[] => {
    const _cartItems: CartItem[] = []
    productsBooked.map((product) => {
      const cartItem: CartItem = {
        code: product.code,
        name: product.name,
        description: product?.description,
        qty: 1,
        price: product.price,
      }

      _cartItems.push(cartItem)
    })

    return _cartItems
  })
  const maxItem = 5

  const increment = useCallback(
    (cartItem: CartItem) => {
      const _cartItems: CartItem[] = []
      cartItems.map((item) => {
        if (item.code === cartItem.code && item.qty < maxItem) {
          item.qty++
        }
        _cartItems.push(item)
      })

      setCartItems(_cartItems)
      setTotal(_.sumBy(_cartItems, (i: CartItem) => i.qty * (i?.price || 0)))
    },
    [cartItems]
  )

  const decrement = useCallback(
    (cartItem: CartItem) => {
      const _cartItems: CartItem[] = []
      cartItems.map((item) => {
        if (item.code === cartItem.code && item.qty != 0) {
          item.qty--
        }
        _cartItems.push(item)
      })

      setCartItems(_cartItems)
      setTotal(_.sumBy(_cartItems, (i: CartItem) => i.qty * (i?.price || 0)))
    },
    [cartItems]
  )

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
                  disabled={currentStep !== FormStep.REGISTER}
                  variant='outline-dark fs-4'
                  onClick={() => increment(product)}
                >
                  +
                </Button>
              </ButtonGroup>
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

  return (
    <>
      <MetaCustomHead title={headTitle} description={metaDescription} />
      <main className='bg-linear'>
        <Layout appData={appData}>
          <Container fluid='xl' className='mb-5 pb-5'>
            <Row>
              <Col>
                <NavHeader />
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

                          <Row>
                            <Col className='d-flex flex-row justify-content-between align-content-baseline cart-total pt-3'>
                              <h1 className={`${robotoCondensedBold.className}`}>TOTAL</h1>
                              <div className='d-flex flex-row align-items-center'>
                                <span className='me-1'>AED</span>
                                <h1>{usePriceFormatter(total.toString())}</h1>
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
                              productItems={total}
                              cartItem={cartItems}
                              currentStep={currentStep}
                              setCurrentStep={setCurrentStep}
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
