import {TableActionModalProps} from '@/hooks/useTableActionModal'
import {useMemo} from 'react'

import {
  monumentExtendedBold,
  monumentExtendedRegular,
  robotoCondensed,
  robotoCondensedBold,
} from '@/utils/Fonts'

import {Button, Col, Container, Image, Offcanvas, Row, Spinner} from 'react-bootstrap'
import {ProductModel} from '../models/ProductModel'
import {PUBLIC_FILE_URL} from '@/config/env'
import {
  CUSTOM_FIELD_HOST_CODE,
  CUSTOM_FIELD_TIMINGS_CODE,
  CUSTOM_FIELD_LOC_CODE,
  CUSTOM_FIELD_LOC_NAME_CODE,
} from '@/data/types/Constant'
import {KTSVG} from '../icon/KSTVG'

export interface ProductDetailsModalProps extends TableActionModalProps {
  onBookProduct?: (value: any) => void
  loading: boolean
  product: ProductModel
  type?: 'workshops' | 'off-summit'
  language?: string
}

export const ProductDetailsModal = ({
  isOpen,
  onClose,

  product,
  type,
  language,
}: ProductDetailsModalProps) => {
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

  const backgroundColor = useMemo(() => {
    if (product?.refCodes) {
      const bgColor = product?.refCodes
        .split(',')
        .find((_item) => _item.startsWith('BG'))
        ?.split('.')[1]

      return bgColor || 'default'
    }
  }, [product?.refCodes])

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

  return (
    <Offcanvas className={'py-0'} show={isOpen} placement='bottom' onHide={onClose}>
      <Offcanvas.Header closeButton className='py-0'>
        <Container className='mt-sm-5 mt-md-3 mt-3'>
          <Row className='p-0'>
            <Col lg={8} xl={8} md={10} sm={10} xs={12} className='mx-auto'>
              <h1 className={`mb-0 pt-1 ${robotoCondensedBold.className}`}>
                {type === 'workshops' ? 'WORKSHOPS' : 'OFF-SUMMIT'}
              </h1>
            </Col>
          </Row>
        </Container>
      </Offcanvas.Header>
      <Offcanvas.Body className='mt-0'>
        <Row className='card-product-details justify-content-between h-100'>
          <Col>
            <Container className='card-product-details'>
              <Row className='mb-4'>
                <Col
                  lg={8}
                  xl={8}
                  md={10}
                  sm={10}
                  xs={12}
                  className={`mx-auto mt-3 px-sm-0 px-md-0 px-lg-0 px-xl-0 ps-3 d-flex`}
                >
                  <div
                    style={{width: '230px', height: '25px'}}
                    className={`d-flex flex-row justify-content-center card-bg-${backgroundColor?.toLowerCase()}`}
                  >
                    <h6 className='mb-0 fs-16px align-content-center text-white'>
                      {/* {product.locations && product.locations[0].slug} */}
                      {location}
                    </h6>
                  </div>

                  {product.price && product.price > 0 ? null : (
                    <h5
                      style={{
                        color: '#e73030',
                      }}
                      className={`mb-0 ms-3 fs-16px align-content-center inclusive-blink ${robotoCondensedBold.className}`}
                    >
                      INCLUDED WITH SUMMIT TICKET
                    </h5>
                  )}
                </Col>
              </Row>
              <Row className='p-0 h-100'>
                <Col lg={8} md={10} sm={10} xs={10} xl={8} className='mx-auto'>
                  <Container className='card-product-details gx-0 h-100 d-flex flex-column'>
                    <Row className=''>
                      <Col
                        style={{float: 'left'}}
                        xl={2}
                        lg={2}
                        md={3}
                        sm={3}
                        xs={4}
                        className={`position-relative mt-1 px-0 justify-content-start`}
                      >
                        {imageUrl && (
                          <div
                            style={{
                              height: '60px',
                              borderTopRightRadius: '5px',
                              borderTopLeftRadius: '5px',
                              paddingBottom: 0,
                            }}
                            className={`bg-${backgroundColor?.toLowerCase()} mt-3`}
                          >
                            <Image
                              src={imageUrl}
                              alt={hostName || 'Speaker'}
                              className='img-fluid'
                              width={100}
                              height={100}
                              loading='lazy'
                              style={{
                                position: 'absolute',
                                minWidth: '150px',
                                height: '100px',
                                zIndex: 1,
                                objectFit: 'contain',
                                objectPosition: 'center',
                                top: '34%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                              }}
                            />
                          </div>
                        )}
                      </Col>
                      <Col xl={10} lg={10} md={9} sm={9} xs={8} className='px-xl-0'>
                        <span className={`d-block fs-18px ps-3 ${robotoCondensed.className}`}>
                          {hostName}
                        </span>

                        <span
                          className={`fs-16px mb-0 ps-3 d-block ${robotoCondensedBold.className}`}
                        >
                          {product?.name}
                        </span>
                      </Col>
                    </Row>
                    <Row className='mt-2'>
                      <Col className='d-none d-sm-block px-0 mt-sm-4 mt-md-4 mt-3'>
                        <h5 className={`${robotoCondensed.className}`}>{product?.description}</h5>
                      </Col>
                      <Col className='d-block d-sm-none px-0 mt-sm-4 mt-md-4 mt-3'>
                        <h6 className={`${robotoCondensed.className}`}>{product?.description}</h6>
                      </Col>
                    </Row>
                    <Row className='mt-4 px-0 h-100'>
                      <Col md={6} xs={12} className='px-0'>
                        {language && (
                          <div className='py-0 d-flex align-items-center'>
                            <div className='mb-1 me-2'>
                              <KTSVG path='/static/icons/lang.svg' />
                            </div>
                            <h6
                              className={`px-1 mb-0 text-black align-content-center ${robotoCondensed.className}`}
                            >
                              {language}
                            </h6>
                          </div>
                        )}
                        <div className='py-0 d-flex align-items-center'>
                          <div className='mb-1 me-2'>
                            <KTSVG path='/static/icons/time.svg' />
                          </div>
                          <h6
                            className={`px-1 mb-0 text-black align-content-center ${robotoCondensed.className}`}
                          >
                            {timings}
                          </h6>
                        </div>
                        {locationName && (
                          <div className='py-0 d-flex align-items-center'>
                            <div className='mb-1 me-2'>
                              <KTSVG path='/static/icons/location.svg' />
                            </div>
                            <h6
                              className={`px-1 mb-0 text-black align-content-center ${robotoCondensed.className}`}
                            >
                              {locationName}
                            </h6>
                          </div>
                        )}
                        <div className='py-0 d-flex align-items-center'>
                          <div className='mb-1 me-2'>
                            <KTSVG path='/static/icons/users.svg' className='' />
                          </div>
                          <h6
                            className={`px-1 mb-0 text-black align-content-center ${robotoCondensed.className}`}
                          >
                            Capacity
                          </h6>
                          <span className={`fs-16px mb-0 d-block ${robotoCondensedBold.className}`}>
                            ({product?.capacity})
                          </span>
                        </div>
                      </Col>
                      <Col
                        md={6}
                        xs={12}
                        className='d-none d-sm-block d-md-block d-lg-block d-xl-block'
                      >
                        <Col className='d-flex justify-content-end mb-2 w-100'>
                          <div className='d-flex flex-row align-items-center'>
                            {product.price && product.price > 0 ? (
                              <>
                                <span
                                  className={`${monumentExtendedRegular.className} currency-txt text-black me-1 mt-2 mb-0`}
                                >
                                  AED
                                </span>
                                <h1 className={`${monumentExtendedBold.className} mb-0 `}>
                                  {product?.price}
                                </h1>
                              </>
                            ) : null}
                          </div>
                        </Col>
                        {/* <Col className='d-flex justify-content-end'>
                          {isShowBookNow ? (
                            <Button
                              className='product-booking px-2 w-60p'
                              size='sm'
                              disabled={loading}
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
                            // : product?.price === 0 ? (
                            //   <div className='py-1 px-2' />
                            // )
                            <h5
                              className={`mb-0  px-2 py-1 text-danger text-center ${robotoCondensedBold.className}`}
                            >
                              FULLY BOOKED
                            </h5>
                          )}
                        </Col> */}
                      </Col>
                    </Row>
                  </Container>
                </Col>
              </Row>
            </Container>
          </Col>
          {/* <Col md={6} xs={12} className='d-sm-none d-md-none d-lg-none d-xl-none px-0 pb-3'>
            <Col className='d-flex justify-content-center mb-4'>
              <div className='d-flex flex-row justify-content-center align-items-baseline mt-5'>
                {product.price && product.price > 0 ? (
                  <>
                    <span
                      className={`${monumentExtendedRegular.className} currency-txt text-black fw-bold me-1 mb-0`}
                    >
                      AED
                    </span>
                    <h1 className={`${monumentExtendedBold.className}`}>{product?.price}</h1>
                  </>
                ) : null}
              </div>
            </Col>
            <Col className='d-flex justify-content-center h-50px'>
              {isShowBookNow ? (
                <Button
                  className='product-booking px-2 w-180px h-100'
                  size='sm'
                  disabled={loading}
                  onClick={onBookProduct}
                >
                  {loading && (
                    <Spinner className='me-0 mb-0' animation='grow' size='sm' variant='secondary' />
                  )}
                  <span
                    className={`mb-0 fs-12px px-2 py-1 text-center ${monumentExtendedRegular.className}`}
                  >
                    BOOK NOW
                  </span>
                </Button>
              ) : (
                //  : product?.price === 0 ? (
                //   <div className='py-1 px-2' />
                // )
                <h5
                  className={`mb-0  px-2 py-1 text-danger text-center ${robotoCondensedBold.className}`}
                >
                  FULLY BOOKED
                </h5>
              )}
            </Col>
          </Col> */}
        </Row>
      </Offcanvas.Body>
    </Offcanvas>
  )
}
