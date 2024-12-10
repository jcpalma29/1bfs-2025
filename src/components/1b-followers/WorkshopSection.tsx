import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import Image from 'next/image'
import {Accordion, Button, Col, Container, Row} from 'react-bootstrap'
import Marquee from 'react-fast-marquee'

import {useCallback, useMemo, useRef, useState} from 'react'
import {SelectInput, SelectInputItem} from '../inputs/SelectInput'
import {ProductModel} from '../models/ProductModel'
import {KTSVG} from '../icon/KSTVG'
import SpeakerCard from '../cards/SpeakerCard'
import {CUSTOM_FIELD_HOST_CODE} from '@/data/types/Constant'

const locations = [
  {
    code: 'TECHNOLOGY',
    name: 'TECHNOLOGY',
  },
  {
    code: 'ECONOMY',
    name: 'ECONOMY',
  },
  {
    code: 'CONTENT',
    name: 'CONTENT',
  },
]

interface SectionProps {
  workshops?: ProductModel[]
}

const WorkshopSection = ({workshops}: SectionProps) => {
  console.log('workshops', workshops)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isAtStart, setIsAtStart] = useState(true)
  const [isAtEnd, setIsAtEnd] = useState(false)
  const [notifModelCode, setNotifModelCode] = useState<any>('')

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

  const handleChangeAttribute = useCallback((e: any) => {
    setNotifModelCode(e)
  }, [])

  const locationList = useMemo(() => {
    if (locations) {
      return locations.map<SelectInputItem>((country) => ({
        label: country.name,
        value: country.code,
      }))
    } else {
      return [
        {
          label: '',
          value: '',
        },
      ]
    }
  }, [])

  const desktopCardContent = useCallback(
    (_speakers: any[]) => {
      return _speakers ? (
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
                    height: '385px',
                  }}
                >
                  <div className='d-flex stack-row align-items-center justify-content-start flex-row'>
                    <Container
                      fluid
                      className='row-container align-items-center justify-content-start'
                      style={{paddingRight: 0}}
                    >
                      <Row className='gx-0'>
                        <Col className='py-4 flex-row d-flex gap-4'>
                          {_speakers.map((item: any, i: any) => {
                            let hostName = ''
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
                                sm={6}
                                md={3}
                                xs={12}
                                className='d-flex'
                                key={`${item.title}-${i}`}
                              >
                                <div
                                  className='d-flex flex-column seeking-cards w-100'
                                  style={{borderRadius: '20px', background: 'white'}}
                                >
                                  <div className='flex-end'>
                                    <Image
                                      style={{
                                        borderRadius: '20px',
                                        height: '180px',
                                        // maxHeight: '210px',
                                      }}
                                      src={`${PUBLIC_FILE_URL}/${item.emsFile?.slug}`}
                                      height={250}
                                      width={200}
                                      className='img-fluid card-img-top '
                                      alt={`Inspire`}
                                      loading='lazy'
                                    />
                                  </div>
                                  <div className='p-3'>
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
                                  <div className='p-3 mt-auto'>
                                    <span
                                      className={`${
                                        robotoCondensedBold.className
                                      } workshop-bg-${backgroundColor?.toLowerCase()} fs-12px`}
                                    >
                                      {`#${item.locations[0].slug}`}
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

  //  <Col
  //           className={`card-bg-${backgroundColor?.toLowerCase()} px-3 py-2 justify-content-between d-flex `}
  //         >
  //           {product?.locations && product?.locations?.length > 0 && (
  //             <span className={`text-capitalize text-white fs-bold ${robotoCondensed.className}`}>
  //               {product.locations[0].slug}
  //             </span>
  //           )}
  //           {product.capacity && product.capacity > 0 ? (
  //             <div className='d-flex flex-row justify-content-center align-items-center'>
  //               <span
  //                 className={`text-capitalize me-1 fs-14px text-center text-white ${robotoCondensed.className}`}
  //               >
  //                 CAPACITY
  //               </span>
  //               <span className={`text-capitalize text-white fs-bold ${robotoCondensed.className}`}>
  //                 {product?.capacity}
  //               </span>
  //             </div>
  //           ) : null}
  //         </Col>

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
                <span className={`${monumentExtendedRegular.className} ls-3`}>
                  BOOK TICKETS NOW
                </span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>WORKSHOPS</span>
              </h6>
            </Marquee>
          </div>

          <Container fluid='xl' className='px-4 py-5 mt-0 mt-sm-5'>
            <Row>
              <Col sm={12} className='text-center'>
                <h1 className={`${monumentExtendedRegular.className} mb-4 follower-speak-heading `}>
                  WORKSHOPS
                </h1>
                <h1 className={`${monumentExtendedRegular.className} text-white mb-5`}>
                  LEARN, CREATE, & TRANSFORM
                </h1>
              </Col>
            </Row>
            <Row>
              <Col md={8} sm={6} className='text-start'>
                <h5 className={`${robotoCondensed.className} mb-5 text-white`}>
                  Book your ticket to join over 20 immersive workshops at the 1 Billion Summit,
                  designed to inspire, educate, and empower.
                </h5>
              </Col>
              <Col md={4} sm={6}>
                <SelectInput
                  noMargin
                  placeholder='Filter by'
                  inputClassName={`border border-primary ${robotoCondensed.className}`}
                  label=''
                  labelClassName={`${robotoCondensedBold.className}`}
                  items={locationList}
                  value={notifModelCode}
                  onChange={(event) => handleChangeAttribute(event.target.value)}
                />
              </Col>
            </Row>
            <Row>
              <Col>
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
    </Container>
  )
}

export default WorkshopSection
