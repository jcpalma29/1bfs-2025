import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import Image from 'next/image'
import {useMemo, useRef, useState} from 'react'
import {Col, Container, Row} from 'react-bootstrap'

const ExperienceSection = () => {
  return (
    <Container style={{background: '#F9F8F8'}} fluid className='px-0'>
      <Row>
        <Col>
          <Container className='p-4 my-5' fluid='xl'>
            <Row className='text-center'>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} text-black`}>
                  EXPERIENCE THE THRILL OF
                </h1>
              </Col>
            </Row>
            <Row className='text-center'>
              <Col>
                <h1
                  className={`${monumentExtendedRegular.className} mb-3 economy-gradient-heading`}
                >
                  LIVE PITCHES & CELEBRATE EXCELLENCE
                </h1>
              </Col>
            </Row>

            <Row className='text-center'>
              <Col>
                <h4 className={`${robotoCondensed.className} mb-5`}>
                  Get your ticket to experience these unforgettable moments and connect with the
                  best in the creator world.
                </h4>
              </Col>
            </Row>
            <Row className=''>
              <Col
                style={{
                  background: '#ffff',
                  borderRadius: '10px',
                  overflow: 'hidden',
                }}
                sm={12}
                className='d-flex flex-column position-relative p-4 '
              >
                <span
                  className={`${robotoCondensedBold.className} economy-gradient-heading fs-20px`}
                >
                  1B PITCHES
                </span>
                <span className={`${robotoCondensedBold.className} mb-2 text-black fs-20px`}>
                  WITNESS VISIONARIES IN ACTION
                </span>
                <span className={`${robotoCondensed.className} text-black`}>
                  Watch aspiring creators and entrepreneurs pitch their big ideas to top investors.
                  1B Pitches gives you a front-row seat to inspiring innovations and potential
                  success stories.
                </span>
                <Image
                  // src={`${PUBLIC_FILE_URL}/journey-step5-card-img.png?fit=crop&w=250&h=250`}
                  src={'/static/images/1b-followers/wintness-img3.png'}
                  height={250}
                  width={250}
                  className='img-fluid position-absolute br-15px'
                  alt={`Inspire`}
                  loading='lazy'
                  style={{
                    top: '17%',
                    right: '-10%',
                    // transform: 'translate(-50%, -50%)',
                    zIndex: 3,
                  }}
                />
                <Image
                  // src={`${PUBLIC_FILE_URL}/journey-step5-card-img.png?fit=crop&w=250&h=250`}
                  src={'/static/images/1b-followers/wintness-img3.png'}
                  height={250}
                  width={250}
                  className='img-fluid position-absolute br-15px'
                  alt={`Inspire`}
                  loading='lazy'
                  style={{
                    top: '27%',
                    right: '-3%',
                    zIndex: 2,
                  }}
                />
                <Image
                  // src={`${PUBLIC_FILE_URL}/journey-step5-card-img.png?fit=crop&w=250&h=250`}
                  src={'/static/images/1b-followers/wintness-img3.png'}
                  height={250}
                  width={250}
                  className='img-fluid position-absolute br-15px'
                  alt={`Inspire`}
                  loading='lazy'
                  style={{
                    top: '47%',
                    right: '-2%',
                    zIndex: 1,
                  }}
                />
              </Col>
            </Row>
            <Row></Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default ExperienceSection
