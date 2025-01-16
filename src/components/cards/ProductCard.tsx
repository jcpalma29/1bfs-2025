import {PUBLIC_FILE_URL} from '@/config/env'
import React, {useCallback, useMemo, useState} from 'react'
import {Button, Col, Container, Row, Spinner} from 'react-bootstrap'
import {ProductModel} from '../models/ProductModel'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {KTSVG} from '../icon/KSTVG'
import {
  CUSTOM_FIELD_HOST_CODE,
  CUSTOM_FIELD_TIMINGS_CODE,
  CUSTOM_FIELD_LOC_CODE,
  CUSTOM_FIELD_LOC_NAME_CODE,
} from '@/data/types/Constant'
import Image from 'next/image'
import {ProductDetailsModal} from '../modals/ProductDetailsModal'

interface ProductCardProps {
  product: ProductModel
  onBookProduct: (value: any) => void
  loading: boolean
  tabLoading?: boolean
  type?: 'workshops' | 'off-summit'
}

// export const LANG = ['LANG.ARABIC', 'LANG.ENGLISH', 'LANG.FRENCH']
const ProductCard = ({product, onBookProduct, loading, tabLoading, type}: ProductCardProps) => {
  const [isOpen, setIspoen] = useState<boolean>(false)

  const handleCloseModal = useCallback(() => {
    setIspoen(false)
  }, [])
  const imageUrl = useMemo(() => {
    if (product?.emsFile) {
      return `${PUBLIC_FILE_URL}/${product?.emsFile.slug}?fit=clamp&crop=faces&w=70&h=75&auto=format`
    }
  }, [product?.emsFile])

  const hostName = useMemo(() => {
    if (product.customFieldValues && product.customFieldValues.length > 0) {
      const customField = product.customFieldValues.filter((_cf) => {
        if (_cf.customFieldCode === CUSTOM_FIELD_HOST_CODE) {
          return _cf
        }
      })
      if (customField && customField.length > 0) {
        const value = customField[0].value
        if (typeof value === 'string') {
          return value
        }
      }
    }
  }, [product?.customFieldValues])

  const timings = useMemo(() => {
    if (product.customFieldValues && product.customFieldValues.length > 0) {
      const customField = product.customFieldValues.filter((_cf) => {
        if (_cf.customFieldCode === CUSTOM_FIELD_TIMINGS_CODE) {
          return _cf
        }
      })
      if (customField && customField.length > 0) {
        const value = customField[0].value
        if (typeof value === 'string') {
          return value
        }
      }
    }
  }, [product?.customFieldValues])

  const location = useMemo(() => {
    if (product.customFieldValues && product.customFieldValues.length > 0) {
      const customField = product.customFieldValues.filter((_cf) => {
        if (_cf.customFieldCode === CUSTOM_FIELD_LOC_CODE) {
          return _cf
        }
      })
      if (customField && customField.length > 0) {
        const value = customField[0].value
        if (typeof value === 'string') {
          return value
        }
      }
    }
  }, [product?.customFieldValues])

  const locationName = useMemo(() => {
    if (product.customFieldValues && product.customFieldValues.length > 0) {
      const customField = product.customFieldValues.filter((_cf) => {
        if (_cf.customFieldCode === CUSTOM_FIELD_LOC_NAME_CODE) {
          return _cf
        }
      })
      if (customField && customField.length > 0) {
        const value = customField[0].value
        if (typeof value === 'string') {
          return value
        }
      }
    }
  }, [product?.customFieldValues])

  const backgroundColor = useMemo(() => {
    if (product?.refCodes) {
      const bgColor = product?.refCodes
        .split(',')
        .find((_item) => _item.startsWith('BG'))
        ?.split('.')[1]

      return bgColor || 'default'
    }
  }, [product?.refCodes])

  // const isShowBookNow = useMemo(() => {
  //   if (product?.price === 0) {
  //     return false
  //   }
  //   if (product.usedCapacity && product.capacity) {
  //     if (product.capacity === 0) {
  //       return true
  //     }
  //     if (product.usedCapacity >= product.capacity) {
  //       return false
  //     }
  //     return true
  //   } else {
  //     return true
  //   }
  // }, [product])

  // const language = useMemo(() => {
  //   const ref = product.refCodes?.split(',')
  //   if (ref?.length) {
  //     const langs: any[] = []
  //     for (const lang of ref) {
  //       if (LANG.includes(lang)) {
  //         const langSplit = lang.split('.')[1]
  //         langs.push(langSplit)
  //       }
  //     }

  //     return langs.join(', ')
  //   }

  //   return 'ARABIC'
  // }, [product])

  return (
    <>
      <Container
        fluid
        // style={{opacity: isShowBookNow ? 1 : product?.price === 0 ? 1 : 0.7}}
        className='card-product py-0 px-3 mx-0 gx-0'
      >
        <div style={{height: '300px'}}>
          <Row className='d-block'>
            <Col className='d-flex flex-grow-1 mt-3 mb-4 mb-md-4 mb-xl-4 mb-lg-4 py-3 position-relative ps-2 pe-0'>
              <Row>
                <Col
                  className={` px-2 w-150px py-0 align-items-center justify-content-end d-flex bg-${backgroundColor?.toLowerCase()}`}
                >
                  <div className='d-flex flex-row align-items-center '>
                    {product.price && product.price > 0 ? (
                      <>
                        <span className='me-1 currency-txt fs-10px mt-1'>AED</span>
                        <h6 className='mb-0 fs-16px text-white'>{product?.price}</h6>
                      </>
                    ) : (
                      <h6 className='mb-0 fs-12px text-white'>INCLUDED WITH SUMMIT TICKET</h6>
                    )}
                  </div>
                </Col>
                {/* <Col className='h-25px pe-0 d-flex justify-content-end ms-auto'>
                  <MetronicIconButton
                    variant='default'
                    path={'/static/icons/Information.svg'}
                    size='sm'
                    onClick={() => setIspoen(true)}
                    tooltip='Read more...'
                    className='text-end p-0'
                    style={{width: '27px'}}
                  />
                </Col> */}
              </Row>
            </Col>
          </Row>
          <div className=' ' style={{flexDirection: 'row'}}>
            <Col
              style={{float: 'left'}}
              xl={4}
              lg={4}
              md={4}
              sm={4}
              xs={3}
              className='position-relative  mx-0 px-0 py-2 mt-5'
            >
              {imageUrl && (
                <Image
                  src={imageUrl}
                  alt={hostName || 'Speaker'}
                  className='img-fluid'
                  width={70}
                  height={75}
                  loading='lazy'
                  style={{
                    width: '70px',
                    height: '75px',
                    position: 'absolute',
                    zIndex: 1,
                    left: '2px',
                    bottom: '1px',
                    objectFit: 'contain',
                    objectPosition: 'center',
                  }}
                />
              )}
              <Col
                style={{
                  position: 'absolute',
                  width: '75px',
                  height: '50px',
                  bottom: '1px',
                  left: 0,
                  borderTopRightRadius: '5px',
                  borderTopLeftRadius: '5px',
                  paddingBottom: 0,
                }}
                className={`bg-${backgroundColor?.toLowerCase()}`}
              />
            </Col>
            <Col
              xs={12}
              lg={12}
              sm={12}
              md={12}
              xl={12}
              className='mx-3 mx-lg-1 ps-xl-0 ps-lg-1 ps-md-0 ps-sm-0 mx-md-0 mx-sm-0 mx-xl-0 ps-3'
            >
              <div className='py-0 ps-5 ps-xl-0 ps-lg-0 ps-md-0 ps-sm-0 '>
                <span className={`px-2 d-block  host-txt ${robotoCondensed.className}`}>
                  {hostName}
                </span>
                <span className={`px-2 fs-16px mb-0 d-block ${robotoCondensedBold.className}`}>
                  {product?.name}
                </span>
              </div>
            </Col>
          </div>
          <div style={{float: 'left'}}>
            <Row style={{minHeight: '80px'}} className='position-relative mt-3'>
              <Col>
                <span
                  className={`px-0 text-black product-description fs-14px overflow-hidden ${robotoCondensed.className}`}
                >
                  {product?.description}
                </span>
                {product.description && (
                  <div style={{float: 'right'}}>
                    <span
                      onClick={() => setIspoen(true)}
                      style={{
                        cursor: 'pointer',
                      }}
                      className={`px-0 text-end fs-14px overflow-hidden text-end mb-0 ${robotoCondensed.className}`}
                    >
                      READ MORE &#8594;
                    </span>
                  </div>
                )}
              </Col>
            </Row>
          </div>
        </div>
        <div style={{float: 'left', width: '100%'}}>
          <Container className='g-0 p-0 d-flex flex-grow-1'>
            <Row style={{alignItems: 'flex-end'}} className='d-flex  flex-grow-1'>
              <Col className=''>
                {/* {language && (
                  <Row className='mt-1 g-0 mx-auto'>
                    <Col xl={1} sm={1} xs={1} lg={1} md={1}>
                      <KTSVG path='/static/icons/lang.svg' />
                    </Col>
                    <Col xl={11} sm={11} xs={11} lg={11} md={11} className='py-0'>
                      <span
                        className={`px-1 mb-0 fs-12px text-black fs-bold ${robotoCondensed.className}`}
                      >
                        {language}
                      </span>
                    </Col>
                  </Row>
                )} */}

                <Row className=' g-0 mx-auto'>
                  <Col xl={1} sm={1} xs={1} lg={1} md={1}>
                    <KTSVG path='/static/icons/time.svg' />
                  </Col>
                  <Col xl={11} sm={11} xs={11} lg={11} md={11} className='py-0'>
                    <span
                      className={`px-1 mb-0 fs-12px text-black fs-bold ${robotoCondensed.className}`}
                    >
                      {timings}
                    </span>
                  </Col>
                </Row>
                {locationName ? (
                  <Row style={{height: '30px'}} className='py-0 g-0 mx-auto'>
                    <Col xl={1} sm={1} xs={1} lg={1} md={1}>
                      <KTSVG path='/static/icons/location.svg' />
                    </Col>
                    <Col xl={11} sm={11} xs={11} lg={11} md={11}>
                      <span
                        className={`px-1 mb-0 fs-12px text-black fs-bold ${robotoCondensed.className}`}
                      >
                        {locationName || ' '}
                      </span>
                    </Col>
                  </Row>
                ) : (
                  <Row className='py-0 g-0 mx-auto' style={{height: '24px'}}></Row>
                )}
                {/* <Row>
                  <Col className='d-flex justify-content-center mt-3'>
                    {isShowBookNow ? (
                      <Button
                        className='product-booking px-2'
                        size='sm'
                        disabled={loading || tabLoading}
                        onClick={onBookProduct}
                      >
                        {loading && (
                          <Spinner
                            className='me-0 mb-0'
                            animation='grow'
                            size='sm'
                            variant='secondary'
                          />
                        )}
                        <span
                          className={`mb-0 fs-12px px-2 py-1 text-center ${monumentExtendedRegular.className}`}
                        >
                          BOOK NOW
                        </span>
                      </Button>
                    ) : (
                      // product?.price === 0 ? (
                      //   <div className='py-1 px-2' />
                      // ) :
                      <h5
                        className={`mb-0  px-2 py-1 text-danger text-center ${robotoCondensedBold.className}`}
                      >
                        FULLY BOOKED
                      </h5>
                    )}
                  </Col>
                </Row> */}
              </Col>
            </Row>
          </Container>
        </div>
      </Container>
      <Container
        // style={{opacity: isShowBookNow ? 1 : product?.price === 0 ? 1 : 0.7, float: 'left'}}
        className={`m-0 g-0 p-0 card-product-track`}
      >
        <Row className='p-0 g-0'>
          <Col
            className={`card-bg-${backgroundColor?.toLowerCase()} px-3 py-2 justify-content-between d-flex `}
          >
            {/* {product?.locations && product?.locations?.length > 0 && (
              <span className={`text-capitalize text-white fs-bold ${robotoCondensed.className}`}>
                {product.locations[0].slug}
              </span>
            )} */}
            <span className={`text-capitalize text-white fs-bold ${robotoCondensed.className}`}>
              {location}
            </span>
            {product.capacity && product.capacity > 0 ? (
              <div className='d-flex flex-row justify-content-center align-items-center'>
                <span
                  className={`text-capitalize me-1 fs-14px text-center text-white ${robotoCondensed.className}`}
                >
                  CAPACITY
                </span>
                <span className={`text-capitalize text-white fs-bold ${robotoCondensed.className}`}>
                  {product?.capacity}
                </span>
              </div>
            ) : null}
          </Col>
        </Row>
      </Container>
      <ProductDetailsModal
        loading={loading}
        onBookProduct={onBookProduct}
        product={product}
        isOpen={isOpen}
        onClose={handleCloseModal}
        type={type}
        // language={language}
      />
    </>
  )
}

export default ProductCard
