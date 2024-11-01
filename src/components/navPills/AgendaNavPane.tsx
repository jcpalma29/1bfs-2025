import React, {useMemo, useEffect, useState} from 'react'
import {Col, Image, Row} from 'react-bootstrap'
import moment from 'moment'
import {AgendaModel} from '@/data/types/Agenda'
import {Topic} from '@/data/types/Topic'
import {montserrat, robotoCondensed} from '@/utils/Fonts'
import {PUBLIC_FILE_URL} from '@/config/env'
import {RetailSpeaker} from '@/data/types/RetailSpeaker'
import {KTSVG} from '../icon/KSTVG'

interface AgendaNavPaneProps {
  agenda?: AgendaModel[]
  idx?: number
}

const AgendaNavPane = ({agenda}: AgendaNavPaneProps) => {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300)
    return () => clearTimeout(timer)
  }, [])

  const topics = useMemo(() => {
    if (agenda && agenda.length > 0 && agenda[0].topics) {
      return agenda[0].topics
    }
    return []
  }, [agenda])

  return (
    <div className='px-2'>
      {topics.length > 0 &&
        topics.map((topic: Topic, index: number) => (
          <Row
            key={index}
            className={`topic-item my-3 ${loaded ? 'slide-up' : ''} ${montserrat.className}`}
          >
            <Col md={1} className='d-flex align-items-center justify-content-start agenda-pe-2'>
              <div className='d-flex flex-column flex-md-column flex-sm-row align-items-start'>
                <span className='d-none d-md-inline'>{moment(topic.startedAt).format('h:mm')}</span>
                <span className='d-none d-md-inline agenda-time-period'>
                  {moment(topic.startedAt).format('A')}
                </span>

                <span className='d-md-none'>{moment(topic.startedAt).format('h:mm A')}</span>
              </div>
            </Col>
            <Col className='agenda-ps-1'>
              <Row>
                <Col xs={12} md={4}>
                  {topic.location?.name && (
                    <div className={`topic-location ${robotoCondensed.className}`}>
                      <Row>
                        <Col>
                          <KTSVG path='/static/icons/location.svg' />
                          <span className='ms-1'>{topic.location?.name}</span>
                        </Col>
                      </Row>
                    </div>
                  )}
                </Col>
                <Col xs={12} md={4} className={`topic-type ${robotoCondensed.className}`}>
                  <Row>
                    <Col>
                      <KTSVG path='/static/icons/component.svg' className='topic-type-svg ' />
                      <span className=''> {topic.topicType?.name}</span>
                    </Col>
                  </Row>
                </Col>
              </Row>
              {topic.title}
              {topic.description && (
                <div className={`topic-description ${robotoCondensed.className}`}>
                  <span>{topic.description}</span>
                </div>
              )}

              {topic.cmsSpeakers && topic.cmsSpeakers.length > 0 && (
                <div className='topic-speaker-list'>
                  {topic.cmsSpeakers?.map((cmsSpeaker: RetailSpeaker, speakerIndex: number) => (
                    <div key={speakerIndex} className='topic-speaker-item'>
                      {cmsSpeaker.photo?.slug && (
                        <Image
                          alt={cmsSpeaker.name}
                          src={`${PUBLIC_FILE_URL}/${cmsSpeaker.photo?.slug}`}
                          className='topic-speaker-img'
                        />
                      )}
                    </div>
                  ))}
                  <div className={`topic-speaker-names ${robotoCondensed.className}`}>
                    {topic.cmsSpeakers &&
                      topic.cmsSpeakers?.length > 0 &&
                      topic.cmsSpeakers.map((cmsSpeaker, speakerIndex: number) => (
                        <span key={speakerIndex}>
                          {cmsSpeaker.firstName} {cmsSpeaker.lastName}
                          {topic.cmsSpeakers && speakerIndex < topic.cmsSpeakers.length - 1
                            ? ', '
                            : ''}
                        </span>
                      ))}
                  </div>
                </div>
              )}
            </Col>

            {/* {index < topics.length - 1 && (
              <Row className='topic-divider'>
                <Col>
                  <div className='divider' />
                </Col>
              </Row>
            )} */}
          </Row>
        ))}
      {topics.length === 0 && (
        <Row className={`mb-2 ${robotoCondensed.className} topic-item  d-flex justify-content-center`}>
          No records found
        </Row>
      )}
    </div>
  )
}

export default AgendaNavPane
