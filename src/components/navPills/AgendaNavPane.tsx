import React, {useEffect, useState, useCallback} from 'react'
import {Col, Row} from 'react-bootstrap'
import moment from 'moment-timezone'
import {AgendaModel} from '@/data/types/Agenda'
import {Topic} from '@/data/types/Topic'
import {
  montserrat,
  monumentExtendedRegular,
  robotoCondensed,
  robotoCondensedBold,
} from '@/utils/Fonts'
import {KTSVG} from '../icon/KSTVG'
import {PUBLIC_FILE_URL} from '@/config/env'
import Image from 'next/image'
import {useOnChange} from '@/hooks/useOnChange'
import {DEFAULT_TZ} from '@/data/types/Constant'

interface AgendaNavPaneProps {
  agenda?: AgendaModel[]
  idx?: number
  isPlatform?: boolean
}

const AgendaNavPane = ({agenda, isPlatform = false}: AgendaNavPaneProps) => {
  const [loaded, setLoaded] = useState(false)
  const [topics, setTopics] = useState<Topic[]>([])

  // const topics1 = useMemo(() => {
  //   if (agenda && agenda.length > 0) {
  //     let _agenda: Topic[] | undefined = []
  //     for (let i = 0; i < agenda.length; i++) {
  //       if (agenda[i].topics?.length) {
  //         const _topics: Topic[] = agenda[i]?.topics || []
  //         for (const d of _topics) {
  //           d.isOpen = false
  //         }
  //         _agenda = [..._agenda, ..._topics]
  //       }
  //     }
  //     return _agenda
  //   }

  //   return []
  // }, [agenda])

  const hanldeReadMore = useCallback(
    (data: Topic) => {
      const newValues: any = topics.map((item) => {
        if (item.code === data.code) {
          item.isOpen = true
        }
        return item
      })

      setTopics(newValues)
    },
    [topics]
  )

  const hanldeReadLess = useCallback(
    (data: Topic) => {
      const newValues: any = topics.map((item) => {
        if (item.code === data.code) {
          item.isOpen = false
        }
        return item
      })

      setTopics(newValues)
    },
    [topics]
  )

  useEffect(() => {
    setLoaded(false)
    const timer = setTimeout(() => setLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [topics])

  const getBackgroundColorClass = (topic: Topic) => {
    switch (topic.topicType?.code.toLowerCase()) {
      case 'etrack':
        return 'economy'
      case 'ttrack':
        return 'technology'
      case 'ctrack':
        return 'content'
      default:
        return 'default'
    }
  }

  type ClassType = 'background' | 'image' | 'imageMod' | 'slug'
  const getClassByType = (topicTypeCode: string, classType: ClassType): string => {
    const classMap: Record<ClassType, Record<string, string>> = {
      background: {
        CTRACK: 'topic-type-content',
        ETRACK: 'topic-type-economy',
        TTRACK: 'topic-type-technology',
        default: 'topic-type-default',
      },
      image: {
        CTRACK: 'topic-spk-content',
        ETRACK: 'topic-spk-economy',
        TTRACK: 'topic-spk-technology',
        default: 'topic-spk-default',
      },
      imageMod: {
        CTRACK: 'topic-mod-content',
        ETRACK: 'topic-mod-economy',
        TTRACK: 'topic-mod-technology',
        default: 'topic-mod-default',
      },
      slug: {
        CTRACK: 'topic-slug-content',
        ETRACK: 'topic-slug-economy',
        TTRACK: 'topic-slug-technology',
        default: 'topic-slug-default',
      },
    }

    return classMap[classType][topicTypeCode] || classMap[classType].default
  }
  useOnChange(agenda, () => {
    if (agenda && agenda.length > 0) {
      let _agenda: Topic[] | undefined = []
      for (let i = 0; i < agenda.length; i++) {
        // agenda[i].startedAt = moment.tz(agenda[i].startedAt, 'Asia/Dubai').format()
        if (agenda[i].startedAt) {
          agenda[i].startedAt = moment.tz(agenda[i].startedAt, DEFAULT_TZ).format()
        }
        if (agenda[i].endedAt) {
          agenda[i].endedAt = moment.tz(agenda[i].endedAt, DEFAULT_TZ).format()
        }
        if (agenda[i].topics?.length) {
          const _topics: Topic[] = agenda[i]?.topics || []
          for (const d of _topics) {
            d.isOpen = false
          }
          _agenda = [..._agenda, ..._topics]
        }
      }
      setTopics(_agenda)
      //  return _agenda
    }
  })

  return (
    <div className='px-2 mx-1'>
      {topics.length > 0 &&
        topics.map((topic: Topic, index: number) => {
          const tags = topic.tags ? topic.tags.split(',') : []
          return (
            <Row key={index} className={`topic-item py-4 my-3 ${montserrat.className}`}>
              <Col>
                <Row>
                  {moment(topic.startedAt).format('h:mm A') <
                    moment(topic.endedAt).format('h:mm A') ||
                  moment(topic.startedAt).format('h:mm A') !==
                    moment(topic.endedAt).format('h:mm A') ? (
                    <Col md={12} className='d-flex align-items-center justify-content-start'>
                      <h5 className='d-flex flex-column flex-md-column flex-sm-row align-items-start mb-0'>
                        <span
                          className={`d-none d-sm-block agenda-time-period ${
                            monumentExtendedRegular.className
                          } ${loaded ? 'slide-in-left' : ''}`}
                        >
                          {moment(topic.startedAt).format('h:mm A')}
                        </span>
                        <span className={`d-block d-sm-none ${monumentExtendedRegular.className} `}>
                          {moment(topic.startedAt).format('h:mm A')}
                        </span>
                      </h5>
                      <h5 className='px-2'>-</h5>
                      <h5 className='d-flex flex-column flex-md-column flex-sm-row align-items-start mb-0'>
                        <span
                          className={`d-none d-sm-block agenda-time-period ${
                            monumentExtendedRegular.className
                          } ${loaded ? 'slide-in-left' : ''}`}
                        >
                          {moment(topic.endedAt).format('h:mm A')}
                        </span>
                        <span className={`d-block d-sm-none ${monumentExtendedRegular.className} `}>
                          {moment(topic.endedAt).format('h:mm A')}
                        </span>
                      </h5>
                    </Col>
                  ) : null}
                </Row>

                <Row>
                  <Col md={12} className='d-flex align-items-center justify-content-start'>
                    {topic.slug && (
                      <h5
                        className={`${
                          robotoCondensed.className
                        }  topic-slug-${getBackgroundColorClass(topic)} me-2`}
                      >
                        {topic.slug}
                      </h5>
                    )}
                    {tags.length > 0 &&
                      tags.map((tag, idx) => (
                        <p
                          key={idx}
                          className={`topic-tags px-1 me-2 mt-2 ${robotoCondensed.className}`}
                        >
                          {tag.trim().toUpperCase()}
                        </p>
                      ))}
                  </Col>
                </Row>

                <Row>
                  <Col xs={12} md={4} className={`topic-type mb-2 ${robotoCondensed.className}`}>
                    <Row>
                      <Col className='topic-type-container'>
                        <div
                          className={`d-flex align-items-start topic-bg-${getBackgroundColorClass(
                            topic
                          )}`}
                        >
                          <h6
                            className={`d-none d-sm-block mt-1 text-uppercase ${
                              loaded ? 'slide-in-left' : ''
                            }`}
                          >
                            {topic.topicType?.name}
                          </h6>
                          <h6 className={`d-block d-sm-none mt-1 text-uppercase`}>
                            {topic.topicType?.name}
                          </h6>
                        </div>
                      </Col>
                    </Row>
                  </Col>
                </Row>
                <Row>
                  <Col xs={12} md={4}>
                    {topic.location?.name && (
                      <div className={`topic-location ${robotoCondensed.className}`}>
                        <Row>
                          <Col>
                            <div className='d-flex align-items-start'>
                              <KTSVG className='mt-1' path='/static/icons/location.svg' />
                              <h6
                                className={`d-none d-sm-block ms-1 mt-1 text-uppercase ${
                                  loaded ? 'slide-in-left-6' : ''
                                }`}
                              >
                                {topic.location?.name}
                              </h6>
                              <h6 className={`d-block d-sm-none ms-1 mt-1 text-uppercase`}>
                                {topic.location?.name}
                              </h6>
                            </div>
                          </Col>
                        </Row>
                      </div>
                    )}
                  </Col>
                </Row>

                <h3
                  className={`d-none d-sm-block ${robotoCondensedBold.className} mb-2 ${
                    loaded ? 'slide-in-left-6' : ''
                  }`}
                >
                  {topic.title}
                </h3>
                <h3 className={`d-block d-sm-none ${robotoCondensedBold.className} mb-2`}>
                  {topic.title}
                </h3>
                {topic.description && (
                  <>
                    {isPlatform ? (
                      <h4
                        className={`topic-description ${robotoCondensed.className} ${
                          loaded ? 'slide-in-left-7' : ''
                        }`}
                      >
                        {topic.description}
                      </h4>
                    ) : (
                      <>
                        <h4
                          className={`topic-description d-none d-sm-block ${
                            robotoCondensed.className
                          } ${loaded ? 'slide-in-left-7' : ''}`}
                        >
                          {topic.description}
                        </h4>
                        {topic.isOpen ? (
                          // <h4
                          //   className={`topic-description d-block d-sm-none ${
                          //     robotoCondensed.className
                          //   } ${loaded ? 'slide-in-left-7' : ''}`}
                          // >
                          <h4 className={` d-block d-sm-none ${robotoCondensed.className} `}>
                            {topic.description}
                          </h4>
                        ) : (
                          // <h4
                          //   className={`topic-description d-block d-sm-none ${
                          //     robotoCondensed.className
                          //   } ${loaded ? 'slide-in-left-7' : ''}`}
                          // >
                          <h4 className={` d-block d-sm-none ${robotoCondensed.className} `}>
                            <span className='agenda-description overflow-hidden'>
                              {topic.description}
                            </span>
                          </h4>
                        )}
                        <div style={{float: 'right'}} className='d-block d-sm-none'>
                          {topic.isOpen ? (
                            <span
                              onClick={() => hanldeReadLess(topic)}
                              style={{
                                cursor: 'pointer',
                              }}
                              className={`px-0 text-end fs-14px overflow-hidden text-end mb-0 ${robotoCondensed.className}`}
                            >
                              READ LESS&#8594;
                            </span>
                          ) : (
                            <span
                              onClick={() => hanldeReadMore(topic)}
                              style={{
                                cursor: 'pointer',
                              }}
                              className={`px-0 text-end fs-14px overflow-hidden text-end mb-0 ${robotoCondensed.className}`}
                            >
                              READ MORE&#8594;
                            </span>
                          )}
                        </div>
                      </>
                    )}
                  </>
                )}

                {/* speaker and moderator section */}
                <Row className='w-100'>
                  <Col lg={8} md={12} sm={12} xs={12} className='mt-5 pe-0'>
                    {/* {topic.cmsSpeakers && topic.cmsSpeakers.length > 0 && (
                      <div className='mb-3'>
                        <h4 className={`${robotoCondensedBold.className}`}>SPEAKERS:</h4>
                      </div>
                    )} */}
                    <div className='d-flex flex-wrap'>
                      {topic.cmsSpeakers &&
                        topic.cmsSpeakers.map((speaker: any, speakerIndex: number) => (
                          <Col
                            key={speakerIndex}
                            xl={6}
                            lg={6}
                            md={6}
                            sm={12}
                            xs={12}
                            // className={`justify-content-start align-items-center mb-3 ${
                            //   loaded ? 'slide-in-left-7' : ''
                            // }`}
                            className={`align-items-center mb-3`}
                          >
                            <div className='d-flex flex-wrap'>
                              <div
                                key={speakerIndex}
                                className='d-flex align-items-center topic-spk-container'
                              >
                                <div
                                  className='position-relative'
                                  style={{minWidth: '75px', maxWidth: '145px', height: '65px'}}
                                >
                                  {/* Colored container below the image */}
                                  {speaker.photo && (
                                    <div
                                      className={
                                        topic.topicType
                                          ? `${getClassByType(topic.topicType.code, 'image')}`
                                          : 'topic-mod-default image'
                                      }
                                      style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        width: '65px',
                                        height: '40px',
                                        zIndex: 0,
                                        borderRadius: '5px',
                                      }}
                                    ></div>
                                  )}
                                  {speaker.photo && (
                                    <Image
                                      src={`${PUBLIC_FILE_URL}/${speaker.photo?.slug}?fit=clamp&crop=faces&w=240&h=260&auto=format`}
                                      alt={speaker.name || 'Speaker'}
                                      className='img-fluid'
                                      width={60}
                                      height={65}
                                      loading='lazy'
                                      style={{
                                        position: 'relative',
                                        left: '3px',
                                        bottom: '1px',
                                        zIndex: 1,
                                        objectFit: 'contain',
                                        objectPosition: 'center',
                                      }}
                                    />
                                  )}
                                </div>

                                <div
                                  className={
                                    speaker.name.split(' ')[0].length > 9 ||
                                    speaker.name.length > 15
                                      ? 'topic-spk-long-text topic-spk-md-text'
                                      : ''
                                  }
                                  style={
                                    {
                                      // paddingLeft: `${
                                      //   speaker.designation && speaker.designation.length > 58
                                      //     ? '13px'
                                      //     : '0px'
                                      // }`,
                                    }
                                  }
                                >
                                  <h6 className={`${robotoCondensedBold.className}`}>
                                    {speaker.name}
                                  </h6>
                                  <p className={`${robotoCondensed.className}`}>
                                    {speaker.designation}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </Col>
                        ))}
                    </div>
                  </Col>

                  <Col lg={4} md={12} sm={12} className='mt-5'>
                    {/* <div className={`${loaded ? 'slide-in-left-8' : ''}`}> */}
                    <div>
                      {/* {topic.cmsModerators && topic.cmsModerators.length > 0 && (
                        <div className='mb-3'>
                          <h4 className={`${robotoCondensedBold.className} mod-sm`}>MODERATORS:</h4>
                        </div>
                      )} */}

                      {topic.cmsModerators &&
                        topic.cmsModerators.map((speaker: any, speakerIndex: number) => (
                          <Col
                            key={speakerIndex}
                            className={`justify-content-start align-items-center mb-3 ${
                              loaded ? 'slide-in-left-7' : ''
                            }`}
                          >
                            <div className='d-flex flex-wrap'>
                              <div
                                className='position-relative mod-container'
                                style={{minWidth: '75px', maxWidth: '145px', height: '65px'}}
                              >
                                {speaker.photo && (
                                  <div
                                    className={
                                      topic.topicType
                                        ? `${getClassByType(
                                            topic.topicType.code,
                                            'imageMod'
                                          )} img-bg`
                                        : 'topic-spk-default img-bg'
                                    }
                                    style={{
                                      position: 'absolute',
                                      bottom: 2,
                                      width: '65px',
                                      height: '40px',
                                      zIndex: 0,
                                      borderRadius: '5px',
                                    }}
                                  ></div>
                                )}
                                {speaker.photo && (
                                  <Image
                                    src={`${PUBLIC_FILE_URL}/${speaker.photo?.slug}?fit=clamp&crop=faces&w=240&h=260&auto=format`}
                                    alt={speaker.name || 'Speaker'}
                                    className='img-fluid'
                                    width={60}
                                    height={65}
                                    loading='lazy'
                                    style={{
                                      position: 'relative',
                                      left: '3px',
                                      top: -3,
                                      zIndex: 1,
                                      objectFit: 'contain',
                                      objectPosition: 'center',
                                    }}
                                  />
                                )}
                              </div>
                              <div
                                className={
                                  speaker.name.split(' ')[0].length > 9 || speaker.name.length > 15
                                    ? 'topic-spk-long-text topic-spk-md-text'
                                    : ''
                                }
                              >
                                <h6 className={`${robotoCondensedBold.className}`}>
                                  {speaker.name}
                                </h6>
                                <p className={`${robotoCondensed.className}`}>
                                  {speaker.designation}
                                </p>
                              </div>
                            </div>
                          </Col>
                        ))}
                    </div>
                  </Col>
                </Row>
              </Col>
            </Row>
          )
        })}
      {topics.length === 0 && (
        <Row
          className={`mb-2 ${robotoCondensed.className} topic-item d-flex justify-content-center`}
        >
          No records found
        </Row>
      )}
    </div>
  )
}

export default AgendaNavPane
