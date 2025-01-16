import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import Image from 'next/image'
import {Accordion, Button, Col, Container, Row} from 'react-bootstrap'
import Marquee from 'react-fast-marquee'
import {useCallback, useRef, useState} from 'react'
import {ProductModel} from '../models/ProductModel'
import {KTSVG} from '../icon/KSTVG'
import {CUSTOM_FIELD_HOST_CODE, CUSTOM_FIELD_LOC_CODE} from '@/data/types/Constant'
import {ProductDetailsModal} from '../modals/ProductDetailsModal'

// const locations = [
//   {
//     code: 'TECHNOLOGY',
//     name: 'TECHNOLOGY',
//   },
//   {
//     code: 'ECONOMY',
//     name: 'ECONOMY',
//   },
//   {
//     code: 'CONTENT',
//     name: 'CONTENT',
//   },
// ]

interface SectionProps {
  workshops?: ProductModel[]
}

const WorkshopSection = ({workshops}: SectionProps) => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isAtStart, setIsAtStart] = useState(true)
  const [isAtEnd, setIsAtEnd] = useState(false)
  // const [workshopType, setWorkshopType] = useState<any>('')
  const [isOpen, setIspoen] = useState<boolean>(false)
  const [product, setProduct] = useState<ProductModel>()

  const handleCloseModal = useCallback(() => {
    setIspoen(false)
  }, [])
  const handleScroll = () => {
    if (scrollRef.current) {
      const {scrollLeft, scrollWidth, clientWidth} = scrollRef.current
      setIsAtStart(scrollLeft === 0)
      setIsAtEnd(scrollLeft + clientWidth >= scrollWidth)
    }
  }

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({left: -300, behavior: 'smooth'})
    }
  }

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({left: 300, behavior: 'smooth'})
    }
  }

  const desktopCardContent = useCallback(
    (_speakers: any[]) => {
      return Array.isArray(_speakers) ? (
        <Container fluid className='px-0 '>
          <Row className='gx-0'>
            <Col
              sm={12}
              className='px-0 justify-content-center align-items-center position-relative '
            >
              <div className='position-relative d-flex align-items-center'>
                {!isAtStart && (
                  <Button
                    className='left-arrow'
                    onClick={scrollLeft}
                    style={{
                      position: 'absolute',
                      left: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      backgroundColor: 'transparent',
                      border: 'none',
                      padding: 0,
                      zIndex: 3,
                    }}
                    aria-label='Navigate Previous'
                  >
                    <KTSVG path='/static/images/icons/circle-previous.svg' />
                  </Button>
                )}

                <div
                  className='overflow-scroll scroll-container d-flex align-items-center'
                  ref={scrollRef}
                  onScroll={handleScroll}
                  style={{
                    scrollBehavior: 'smooth',
                    maxWidth: '100%',
                    flexGrow: 1,
                    gap: '10px',
                    height: '500px',
                  }}
                >
                  <div className='d-flex stack-row align-items-center justify-content-start flex-row'>
                    <Container
                      fluid
                      className='row-container align-items-center justify-content-start'
                      style={{paddingRight: 0}}
                    >
                      <Row className='gx-0'>
                        <Col className='flex-row d-flex gap-3'>
                          {_speakers.map((item: any, i: any) => {
                            let hostName = ''
                            let locationSlug = ''
                            // let locationN = ''
                            if (item.customFieldValues && item.customFieldValues.length > 0) {
                              const customField = item.customFieldValues.filter((_cf: any) => {
                                if (_cf.customFieldCode === CUSTOM_FIELD_HOST_CODE) {
                                  return _cf
                                }
                              })
                              if (customField && customField.length > 0) {
                                const value = customField[0].value
                                if (typeof value === 'string') {
                                  hostName = value
                                }
                              }
                              item.customFieldValues.forEach((item: any) => {
                                if (item.customFieldCode === CUSTOM_FIELD_LOC_CODE) {
                                  locationSlug = item.value
                                }
                                // if (item.customFieldCode === CUSTOM_FIELD_LOC_NAME_CODE) {
                                //   locationN = item.value
                                // }
                              })
                            }
                            const backgroundColor =
                              (item?.refCodes &&
                                item?.refCodes
                                  .split(',')
                                  .find((_item: any) => _item.startsWith('BG'))
                                  ?.split('.')[1]) ||
                              'default'

                            return (
                              <Col
                                sm={5}
                                md={4}
                                xs={8}
                                className='d-flex'
                                key={`${item.title}-${i}`}
                              >
                                <div
                                  className='d-flex flex-column seeking-cards w-100'
                                  style={{borderRadius: '20px', background: 'white'}}
                                >
                                  <div
                                    className={`flex-end join-bg-${backgroundColor?.toLowerCase()}`}
                                  >
                                    <Image
                                      style={{
                                        borderRadius: '20px',
                                        // height: '180px',
                                        // maxHeight: '210px',
                                        color: 'transparent',
                                      }}
                                      src={`${PUBLIC_FILE_URL}/${item.emsFile?.slug}`}
                                      height={250}
                                      width={200}
                                      className='img-fluid card-img-top '
                                      alt={`Inspire`}
                                      loading='lazy'
                                    />
                                  </div>

                                  <div className='px-2 mt-2 flex-grow-1'>
                                    {locationSlug && (
                                      <div>
                                        <span
                                          className={`${
                                            robotoCondensedBold.className
                                          } workshop-bg-${backgroundColor?.toLowerCase()} fs-12px`}
                                        >
                                          {`#${locationSlug}`}
                                        </span>
                                      </div>
                                    )}
                                    <span className={`${robotoCondensed.className} fs-12px`}>
                                      {hostName}
                                    </span>
                                    <div className=''>
                                      <span
                                        className={`${robotoCondensedBold.className} card-text-color-title text-align-left fs-14px `}
                                      >
                                        {item.name}
                                      </span>
                                    </div>
                                  </div>
                                  <div style={{float: 'left'}} className='p-2 mt-auto'>
                                    <span
                                      onClick={() => {
                                        setIspoen(true)
                                        setProduct(item)
                                      }}
                                      style={{
                                        cursor: 'pointer',
                                      }}
                                      className={`px-0 text-end fs-14px overflow-hidden text-end mb-0 ${robotoCondensed.className}`}
                                    >
                                      READ MORE &#8594;
                                    </span>
                                  </div>
                                </div>
                              </Col>
                            )
                          })}
                        </Col>
                      </Row>
                    </Container>
                  </div>
                </div>

                {!isAtEnd && (
                  <Button
                    className='right-arrow'
                    onClick={scrollRight}
                    style={{
                      position: 'absolute',
                      right: '10px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      backgroundColor: 'transparent',
                      border: 'none',
                      padding: 0,
                      zIndex: 2,
                    }}
                    aria-label='Navigate Next'
                  >
                    <KTSVG path='/static/images/icons/circle-next.svg' />
                  </Button>
                )}
              </div>
            </Col>
          </Row>
        </Container>
      ) : null
    },
    [isAtStart, isAtEnd]
  )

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
          <div className='bg-slider-follower text-black'>
            <Marquee autoFill={true} speed={70}>
              <h6 className='py-3 m-0'>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>WORKSHOPS</span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>LEARN</span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>CREATE</span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>TRANSFORM</span>
              </h6>
            </Marquee>
          </div>

          <Container fluid='xl' className='px-4 py-5 mt-0 mt-sm-5'>
            <Row>
              <Col sm={12} className='text-center'>
                <h2
                  className={`${monumentExtendedRegular.className} mb-4 mt-5 follower-work-heading `}
                >
                  WORKSHOPS INCLUDED WITH A SUMMIT TICKET
                </h2>
                <h3 className={`${monumentExtendedRegular.className} text-white mb-5`}>
                  LEARN, CREATE, & TRANSFORM.
                </h3>
              </Col>
            </Row>
            <Row>
              <Col md={12} sm={12} className='text-center'>
                <h5 className={`${robotoCondensed.className} mb-5 text-white`}>
                  Book your ticket and get access to over 20 immersive workshops at the 1 Billion
                  Summit, designed to inspire, educate, and empower.
                </h5>
              </Col>
              <Col md={4} sm={6}>
                {/* <SelectInput
                  noMargin
                  placeholder='Filter by'
                  inputClassName={`border border-primary ${robotoCondensed.className}`}
                  label=''
                  labelClassName={`${robotoCondensedBold.className}`}
                  items={locationList}
                  value={workshopType}
                  onChange={(event) => handleChangeAttribute(event.target.value)}
                /> */}
              </Col>
            </Row>
            <Row>
              <Col className='px-0'>
                <Accordion className='speaker-accordion px-0' defaultActiveKey='0'>
                  {workshops?.length ? (
                    desktopCardContent(workshops)
                  ) : (
                    <h1 className={`${robotoCondensed.className} text-white text-center py-2`}>
                      No Workshops Available
                    </h1>
                  )}
                </Accordion>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
      {product && (
        <ProductDetailsModal
          loading={false}
          // onBookProduct={onBookProduct}
          product={product}
          isOpen={isOpen}
          onClose={handleCloseModal}
          // type={type}
        />
      )}
    </Container>
  )
}

export default WorkshopSection
