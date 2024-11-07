import {TableActionModalProps} from '@/hooks/useTableActionModal'
import {useMemo} from 'react'

import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'

import {Button, Col, Container, Image, Offcanvas, Row, Spinner} from 'react-bootstrap'
import {AlertContainer} from '../alerts/AlertContainer'
import {ProductModel} from '../models/ProductModel'
import {PUBLIC_FILE_URL} from '@/config/env'
import {CUSTOM_FIELD_HOST_CODE, CUSTOM_FIELD_TIMINGS_CODE} from '@/data/types/Constant'
import {KTSVG} from '../icon/KSTVG'

export interface ProductDetailsModalProps extends TableActionModalProps {
  onBookProduct: (value: any) => void
  loading: boolean
  product: ProductModel
  type?: 'workshops' | 'off-summit'
}

export const ProductDetailsModal = ({
  isOpen,
  onClose,
  onBookProduct,
  loading,
  product,
  type,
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

  const isShowBookNow = useMemo(() => {
    if (product?.price === 0) {
      return false
    }
    if (product.usedCapacity && product.capacity) {
      if (product.capacity === 0) {
        return true
      }
      if (product.usedCapacity >= product.capacity) {
        return false
      }
      return true
    } else {
      return true
    }
  }, [product])

  return (
    <Offcanvas className={'py-0'} show={isOpen} placement='bottom' onHide={onClose}>
      <Offcanvas.Header closeButton className='py-0'>
        <Container className='mt-sm-5 mt-md-3 mt-3'>
          <Row className='card-product-details p-0'>
            <Col lg={8} xl={8} md={10} sm={10} xs={12} className='mx-auto'>
              <h1 className={`mb-0 pt-1 ${robotoCondensedBold.className}`}>
                {type === 'workshops' ? 'WORKSHOPS' : 'OFF-SUMMIT'}
              </h1>
            </Col>
            <Col lg={8} xl={8} md={10} sm={10} xs={12} className={`mx-auto mt-3`}>
              <div
                style={{width: '230px', height: '25px'}}
                className={`d-flex flex-row justify-content-center card-bg-${backgroundColor?.toLowerCase()}`}
              >
                <h6 className='mb-0 fs-16px align-content-center text-white'>
                  {product.locations && product.locations[0].slug}
                </h6>
              </div>
            </Col>
          </Row>
        </Container>
      </Offcanvas.Header>
      <Offcanvas.Body className='mt-0 '>
        <Container className='p-0 '>
          <Row className='p-0'>
            <Col lg={8} md={10} sm={10} xs={10} xl={8} className='mx-auto'>
              <Container className='card-product-details gx-0'>
                <Row className='align-items-start justify-content-center'>
                  <Col
                    xl={2}
                    lg={2}
                    md={2}
                    sm={2}
                    xs={4}
                    className={`position-relative d-flex mt-1 px-0 justify-content-start`}
                  >
                    {/* <div
                      style={{
                        top: '50px',
                        position: 'absolute',
                        width: '110px',
                        height: '60px',
                        bottom: '0px',
                        left: '0px',
                        borderTopRightRadius: '5px',
                        borderTopLeftRadius: '5px',
                        paddingBottom: 0,
                      }}
                      className={`text-center bg-${backgroundColor?.toLowerCase()}`}
                    >
                      {imageUrl && (
                        <Image
                          src={imageUrl}
                          alt={hostName || 'Speaker'}
                          className='img-fluid'
                          width={100}
                          height={100}
                          loading='lazy'
                          style={{
                            top: '0px',
                            // position: 'absolute',
                            width: '100px',
                            height: '100px',
                            zIndex: 1,
                            left: '0px',
                            bottom: '1px',
                            objectFit: 'contain',
                            objectPosition: 'center',
                          }}
                        />
                      )}
                    </div> */}
                    {imageUrl && (
                      <Image
                        src={imageUrl}
                        alt={hostName || 'Speaker'}
                        className='img-fluid ms-1 sm-ms-2 xs-ms-2'
                        width={100}
                        height={100}
                        loading='lazy'
                        style={{
                          top: '0px',
                          // position: 'absolute',
                          width: '110px',
                          height: '100px',
                          zIndex: 1,
                          left: '0px',
                          bottom: '1px',
                          objectFit: 'contain',
                          objectPosition: 'center',
                        }}
                      />
                    )}
                    <Col
                      style={{
                        top: '40px',
                        position: 'absolute',
                        width: '120px',
                        height: '60px',
                        bottom: '0px',
                        // left: '0px',
                        borderTopRightRadius: '5px',
                        borderTopLeftRadius: '5px',
                        paddingBottom: 0,
                      }}
                      className={`bg-${backgroundColor?.toLowerCase()} `}
                    />
                  </Col>
                  <Col xl={10} lg={10} md={10} sm={10} xs={8} className='ps-sm-0 ps-3'>
                    <div className=''>
                      <span className={`px-2 d-block fs-16px ${robotoCondensed.className}`}>
                        {hostName}
                      </span>

                      <span
                        className={`px-2 fs-16px mb-0 d-block ${robotoCondensedBold.className}`}
                      >
                        {product?.name}
                      </span>
                    </div>
                  </Col>
                </Row>
                <Row className='mt-3'>
                  <Col className='px-0'>
                    <h6 className={`${robotoCondensed.className}`}>{product?.description}</h6>
                  </Col>
                </Row>
                <Row className='mt-4 px-0'>
                  <Col md={6} xs={12} className='px-0'>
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
                    <div className='py-0 d-flex align-items-center'>
                      <div className='mb-1 me-2'>
                        <KTSVG path='/static/icons/location.svg' />
                      </div>
                      <h6
                        className={`px-1 mb-0 text-black align-content-center ${robotoCondensed.className}`}
                      >
                        {(product?.locations && product?.locations[0].name) || ''}
                      </h6>
                    </div>
                    <div className='py-0 d-flex align-items-center'>
                      <div className='mb-1'>
                        <KTSVG path='/static/icons/users.svg' />
                      </div>
                      <h6
                        className={`px-1 mb-0 text-black align-content-center ${robotoCondensed.className}`}
                      >
                        CAPACITY ({product?.capacity})
                      </h6>
                    </div>
                  </Col>
                  <Col md={6} xs={12} className='d-none d-sm-block d-md-block d-lg-block'>
                    <Col className='d-flex justify-content-end mt-2'>
                      <div className='d-flex flex-row align-items-center '>
                        {product.price && product.price > 0 ? (
                          <>
                            <span className={`me-1 currency-txt text-black mt-2 fs-16px fs-bold`}>
                              AED
                            </span>
                            <h6 className='mb-0 fs-20px text-black'>{product?.price}</h6>
                          </>
                        ) : (
                          <h6 className='mb-0 fs-16px text-black mt-2 fs-bold'>INCLUSIVE</h6>
                        )}
                      </div>
                    </Col>
                    <Col className='d-flex justify-content-end mt-2 '>
                      {isShowBookNow ? (
                        <Button
                          className='product-booking px-2'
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
                      ) : product?.price === 0 ? (
                        <div className='py-1 px-2' />
                      ) : (
                        <h5
                          className={`mb-0  px-2 py-1 text-danger text-center ${robotoCondensedBold.className}`}
                        >
                          FULLY BOOKED
                        </h5>
                      )}
                    </Col>
                  </Col>
                  <Col md={6} xs={12} className='d-sm-none d-md-none d-lg-none mt-4'>
                    <Col className='d-flex justify-content-center'>
                      <div className='d-flex flex-row align-items-center '>
                        {product.price && product.price > 0 ? (
                          <>
                            <span className={`me-1 currency-txt text-black mt-2 fs-16px fs-bold`}>
                              AED
                            </span>
                            <h6 className='mb-0 fs-20px text-black'>{product?.price}</h6>
                          </>
                        ) : (
                          <h6 className='mb-0 fs-16px text-black mt-2 fs-bold'>INCLUSIVE</h6>
                        )}
                      </div>
                    </Col>
                    <Col className='d-flex justify-content-center'>
                      {isShowBookNow ? (
                        <Button
                          className='product-booking px-2'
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
                      ) : product?.price === 0 ? (
                        <div className='py-1 px-2' />
                      ) : (
                        <h5
                          className={`mb-0  px-2 py-1 text-danger text-center ${robotoCondensedBold.className}`}
                        >
                          FULLY BOOKED
                        </h5>
                      )}
                    </Col>
                  </Col>
                </Row>
              </Container>
            </Col>
          </Row>
          <AlertContainer />
        </Container>
      </Offcanvas.Body>
    </Offcanvas>
  )
}
