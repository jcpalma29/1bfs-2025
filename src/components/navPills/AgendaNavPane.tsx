import React, {useMemo, useEffect, useState} from 'react'
import {Col, Image, Row} from 'react-bootstrap'
// import moment from 'moment'
import {AgendaModel} from '@/data/types/Agenda'
import {Topic} from '@/data/types/Topic'
import {
  montserrat,
  // monumentExtendedRegular,
  robotoCondensed,
  robotoCondensedBold,
} from '@/utils/Fonts'
import {PUBLIC_FILE_URL} from '@/config/env'
import {RetailSpeaker} from '@/data/types/RetailSpeaker'
import {KTSVG} from '../icon/KSTVG'

interface AgendaNavPaneProps {
  agenda?: AgendaModel[]
  idx?: number
}

const AgendaNavPane = ({agenda}: AgendaNavPaneProps) => {
  const [loaded, setLoaded] = useState(false)
  const topics = useMemo(() => {
    if (agenda && agenda.length > 0) {
      let _agenda: Topic[] | undefined = []
      for (let i = 0; i < agenda.length; i++) {
        if (agenda[i].topics?.length) {
          const _topics: Topic[] = agenda[i]?.topics || []
          _agenda = [..._agenda, ..._topics]
        }
      }
      return _agenda
    }

    return []
  }, [agenda])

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

  return (
    <div className='px-2 mx-1'>
      {topics.length > 0 &&
        topics.map((topic: Topic, index: number) => {
          const tags = topic.tags ? topic.tags.split(',') : []
          return (
            <Row key={index} className={`topic-item py-4 my-3 ${montserrat.className}`}>
              <Col>
                {/* <Row>
                <Col md={12} className='d-flex align-items-center justify-content-start'>
                  <h5 className='d-flex flex-column flex-md-column flex-sm-row align-items-start mb-0'>
                    <span
                      className={`agenda-time-period ${monumentExtendedRegular.className} ${
                        loaded ? 'slide-in-left' : ''
                      }`}
                    >
                      {moment(topic.startedAt).format('h:mm A')}
                    </span>
                  </h5>
                </Col>
              </Row> */}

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
                          <h6 className={`mt-1 text-uppercase ${loaded ? 'slide-in-left' : ''}`}>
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
                                className={`ms-1 mt-1 text-uppercase ${
                                  loaded ? 'slide-in-left-6' : ''
                                }`}
                              >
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
                  className={`${robotoCondensedBold.className} mb-2 ${
                    loaded ? 'slide-in-left-6' : ''
                  }`}
                >
                  {topic.title}
                </h3>
                {topic.description && (
                  <h6
                    className={`topic-description ${robotoCondensed.className} ${
                      loaded ? 'slide-in-left-7' : ''
                    }`}
                  >
                    {topic.description}
                  </h6>
                )}

                {topic.cmsSpeakers && topic.cmsSpeakers.length > 0 && (
                  <div className='topic-speaker-list'>
                    {topic.cmsSpeakers.map((cmsSpeaker: RetailSpeaker, speakerIndex: number) => (
                      <div key={speakerIndex} className='topic-speaker-item agenda-img-container'>
                        {cmsSpeaker.photo?.slug && (
                          <Image
                            alt=''
                            src={`${PUBLIC_FILE_URL}/${cmsSpeaker.photo?.slug}?fit=crop&crop=faces&w=35&h=35&auto=format`}
                            className='topic-speaker-img'
                          />
                        )}
                      </div>
                    ))}
                    <div className={`topic-speaker-names mt-2 ${robotoCondensed.className}`}>
                      {topic.cmsSpeakers.length > 0 && (
                        <h6 className={loaded ? 'slide-in-left-8' : ''}>
                          {topic.cmsSpeakers
                            .map((cmsSpeaker) => `${cmsSpeaker.firstName} ${cmsSpeaker.lastName}`)
                            .join(', ')}
                        </h6>
                      )}
                    </div>
                  </div>
                )}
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
