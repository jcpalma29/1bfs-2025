import {PUBLIC_FILE_URL} from '@/config/env'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {Button, Col, Container, Row} from 'react-bootstrap'
import Marquee from 'react-fast-marquee'
import {useEffect, useMemo, useState} from 'react'
import {KTSVG} from '../icon/KSTVG'
import {Speaker} from '@/data/types/Speaker'
import {GetSpeakerListNewPage} from '@/data/api/Speakers'
import _ from 'lodash'
import Image from 'next/image'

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

      const newSpeakerData = await GetSpeakerListNewPage(nextPage)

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
  //   background: linear-gradient(45deg, #55cea4 15%, #0babb1 50%, #0783e4);
  // border-radius: 230px;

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
        <Col
          xs={12}
          md={6}
          sm={6}
          lg={4}
          xl={3}
          className='mb-3 d-flex justify-content-center '
          key={`${item.name}-${index}`}
        >
          <div
            style={{
              minHeight: '180px',
              minWidth: '250px',
              background: 'linear-gradient(45deg, #55cea4 15%, #0babb1 50%, #0783e4)',
              borderRadius: '5px',
            }}
            className='text-center position-relative my-5'
          >
            <Image
              style={{
                minHeight: '250px',
                color: 'transparent',
                borderRadius: '5px',
                position: 'absolute',
                top: '30%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 1,
              }}
              src={imageUrl}
              height={280}
              width={280}
              className='img-fluid'
              alt={`${item?.firstName} ${item?.lastName}`}
              loading='lazy'
            />
            <div
              style={{zIndex: 2}}
              className='d-flex flex-column text-center text-white h-100 position-relative '
            >
              <span
                style={{
                  background: 'rgb(0, 0, 0, 50%)',
                }}
                className={`${robotoCondensedBold.className} fs-22px mt-auto`}
              >
                {item.name?.toUpperCase()}
              </span>
              <span
                style={{
                  background: 'rgb(0, 0, 0, 50%)',
                }}
                className={`${robotoCondensed.className} `}
              >
                {item.designation}
              </span>
              <div
                style={{
                  background: 'rgb(0, 0, 0, 50%)',
                }}
                className='d-flex gap-2 justify-content-center'
              >
                <KTSVG path='/static/icons/followers.svg' className='' />
                <span className={`${robotoCondensed.className} fw-bold`}>
                  {followers} Followers
                </span>
              </div>
            </div>
          </div>
          {/* <div
            className=''
            style={{
              borderRadius: '20px',
              backgroundImage: `url(${imageUrl})`,
              backgroundPosition: 'center',
              width: '100%',
              position: 'relative',
              minHeight: '300px',
              maxHeight: '100%',
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'contain',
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
          </div> */}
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
                  BOOK YOUR TICKET NOW
                </span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>
                  {' '}
                  BOOK YOUR TICKET NOW
                </span>
                <span className='px-3'>&#10023;</span>
                <span className={`${monumentExtendedRegular.className} ls-3`}>
                  {' '}
                  BOOK YOUR TICKET NOW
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
                      className='speaker-button-follower border-1 text-white'
                      size='sm'
                      style={{
                        borderColor: '#2977A9',
                      }}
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
