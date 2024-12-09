import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {Button, Col, Container, Row} from 'react-bootstrap'
import Marquee from 'react-fast-marquee'
import {useEffect, useMemo, useState} from 'react'
import {KTSVG} from '../icon/KSTVG'
import {Speaker} from '@/data/types/Speaker'
import {GetSpeakerList} from '@/data/api/Speakers'
import _ from 'lodash'

export const JUDGES_DATA: any[] = [
  {
    name: 'TAREK FOUAD',
    description: `Partner`,
    company: 'Shorooq Partners',
    image: `${PUBLIC_FILE_URL}/capsule-img4.png?fit=crop&w=300&h=400&auto=format`,
  },
  {
    name: 'ISSA AGHABI',
    description: `Founder`,
    company: 'Access Bridge Ventures',
    image: '/static/images/Judge1.png',
  },
  {
    name: 'SARA ENAN',
    description: `General Partner`,
    company: 'Salica Investment',
    image: '/static/images/Judge1.png',
  },
  {
    name: 'ANDY GAIES',
    description: `Co-Founder`,
    company: 'Audile',
    image: '/static/images/Judge1.png',
  },
]

interface SpeakersSectionProps {
  speakers?: Speaker[]
  totalSpeakers?: number
}

const SpeakersSection = ({speakers, totalSpeakers}: SpeakersSectionProps) => {
  const [speakerList, setSpeakerList] = useState<Speaker[]>(speakers || [])
  const [hasMore, setHasMore] = useState<boolean>(true)
  const [loading, setLoading] = useState<boolean>(false)
  const [page, setPage] = useState<number>(1)

  const loadMoreSpeakers = async () => {
    if (!hasMore) return

    setLoading(true)

    try {
      const nextPage = page + 1

      const newSpeakerData = await GetSpeakerList(nextPage)

      setSpeakerList((prevList) => {
        const updatedList = [...prevList, ...newSpeakerData.data]
        const uniqueList = _.uniqBy(updatedList, 'code')
        if (totalSpeakers && updatedList.length >= totalSpeakers) {
          setHasMore(false)
        }
        return uniqueList
      })

      setPage(nextPage)
    } catch (error) {
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (totalSpeakers && speakers && speakers.length >= totalSpeakers) {
      setHasMore(false)
    }
  }, [totalSpeakers, speakers])

  const renderCards = useMemo(() => {
    return speakerList?.map((item, index) => {
      const imageUrl = item?.photo
        ? `${PUBLIC_FILE_URL}/${item?.photo.slug}?fit=crop&w=278&h=280&auto=format&ar=278:280`
        : ''
      const followers = item.tags
        ? item?.tags
            .split(',')
            .find((_item) => _item.startsWith('FOLLOWERS'))
            ?.split(':')[1]
        : ''
      return (
        <Col sm={6} md={3} xs={12} className='mb-3 d-flex' key={`${item.name}-${index}`}>
          <div
            className=''
            style={{
              borderRadius: '20px',
              backgroundImage: `url(${imageUrl})`,
              backgroundPosition: 'center',
              width: '100%',
              position: 'relative',
              minHeight: '350px',
              maxHeight: '100%',
              backgroundRepeat: 'no-repeat',
            }}
          >
            <div className='d-flex flex-column text-center text-white h-100'>
              <span className={`${robotoCondensedBold.className} fs-22px mt-auto`}>
                {item.name?.toUpperCase()}
              </span>
              <span className={`${robotoCondensed.className} `}>{item.designation}</span>
              <div className='d-flex gap-2 justify-content-center'>
                <KTSVG path='/static/icons/followers.svg' className='' />
                <span className={`${robotoCondensed.className} `}>{followers}</span>
              </div>
            </div>
          </div>
        </Col>
      )
    })
  }, [speakerList])

  return (
    <Container
      fluid
      className='px-0'
      style={{
        background: '#17292D',
      }}
    >
      <Row>
        <Col style={{zIndex: '9', marginTop: '-20px'}}>
          <div className='bg-slider-follower-left text-black'>
            <Marquee autoFill={true} speed={70} direction='right'>
              <h6 className='py-3 m-0'>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>
                  BOOK TICKETS NOW
                </span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>
                  {' '}
                  BOOK TICKETS NOW
                </span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>
                  {' '}
                  BOOK TICKETS NOW
                </span>
              </h6>
            </Marquee>
          </div>

          <Container fluid='xl' className='px-4 py-5 mt-0 mt-sm-5'>
            <Row>
              <Col sm={12} className='text-center'>
                <h1 className={`${monumentExtendedRegular.className} text-white`}>
                  1B FOLLOWERS SUMMIT 2025
                </h1>
                <h1 className={`${monumentExtendedRegular.className} mb-4 follower-speak-heading `}>
                  SPEAKERS
                </h1>

                <h4 className={`${robotoCondensed.className} mb-5 text-white`}>
                  Meet the Visionaries Shaping the Future of Content Creation
                </h4>
              </Col>
            </Row>
            <Row>{renderCards}</Row>
            <Row>
              <Col>
                {hasMore && !loading && (
                  <div className='d-flex justify-content-center align-items-center py-3'>
                    <Button
                      onClick={loadMoreSpeakers}
                      className='speaker-button-follower border-0 text-white'
                      size='sm'
                    >
                      View More Speakers
                    </Button>
                  </div>
                )}
                {loading && (
                  <div className='d-flex justify-content-center align-items-center py-3'>
                    <h1 className='circle-loader text-primary' />
                  </div>
                )}
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default SpeakersSection
