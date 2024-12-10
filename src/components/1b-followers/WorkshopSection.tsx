import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'
import Marquee from 'react-fast-marquee'
import dynamic from 'next/dynamic'
const ReactPlayer = dynamic(() => import('react-player/lazy'), {ssr: false})
import {useCallback, useMemo, useRef, useState} from 'react'
import {SelectInput, SelectInputItem} from '../inputs/SelectInput'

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

const WorkshopSection = () => {
  const [notifModelCode, setNotifModelCode] = useState<any>('')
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

  const handleChangeAttribute = useCallback((e: any) => {
    setNotifModelCode(e)
  }, [])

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
            <Row></Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default WorkshopSection
