import {TableActionModalProps} from '@/hooks/useTableActionModal'
import {useMemo} from 'react'
import {robotoCondensed, robotoCondensedBold, monumentExtendedBold} from '@/utils/Fonts'

import {Col, Container, Image, Offcanvas, Row, Stack} from 'react-bootstrap'
import {PUBLIC_FILE_URL} from '@/config/env'
import {KTSVG} from '../icon/KSTVG'
import {Speaker} from '@/data/types/Speaker'
import Link from 'next/link'
import {DraftJsRenderer} from '@/utils/DraftJsRenderer'

export interface SpeakerModalProps extends TableActionModalProps {
  speaker?: Speaker
}

export const SpeakerModal = ({isOpen, onClose, speaker}: SpeakerModalProps) => {
  const imageUrl = useMemo(() => {
    if (speaker?.photo) {
      return `${PUBLIC_FILE_URL}/${speaker?.photo.slug}?fit=crop&w=278&h=280&auto=format&ar=278:280`
    }
    return ''
  }, [speaker?.photo])

  const followersTag = useMemo(() => {
    if (speaker?.tags) {
      const followers = speaker?.tags
        .split(',')
        .find((_item) => _item.startsWith('FOLLOWERS'))
        ?.split(':')[1]
      return followers
    }
  }, [speaker?.tags])

  return (
    <Offcanvas className={'py-0'} show={isOpen} placement='bottom' onHide={onClose}>
      <Offcanvas.Header closeButton className='py-0'>
        <Container className='mt-sm-5 mt-md-3 mt-3'>
          <Row className='p-0'>
            <Col lg={8} xl={8} md={10} sm={10} xs={12} className='mx-auto'>
              <h1 className={`mb-0 pt-1 ${robotoCondensedBold.className}`}>SPEAKER</h1>
            </Col>
          </Row>
        </Container>
      </Offcanvas.Header>
      <Offcanvas.Body className='mt-0'>
        <Row className='justify-content-between h-100'>
          <Col>
            <Container className='fluid-xl'>
              <Row>
                <Col
                  lg={8}
                  xl={8}
                  md={10}
                  sm={10}
                  xs={12}
                  className={`mx-auto mt-3 px-sm-0 px-md-0 px-lg-0 px-xl-0 ps-3 d-sm-flex gap-3 position-relative`}
                >
                  <div
                    style={{
                      minHeight: '180px',
                      minWidth: '250px',
                    }}
                    className='flex d-none d-sm-block bg-speaker-detail text-center position-relative mt-5'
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
                      }}
                      src={imageUrl}
                      height={280}
                      width={280}
                      className='img-fluid'
                      alt={`${speaker?.firstName} ${speaker?.lastName}`}
                      loading='lazy'
                    />
                  </div>

                  <div
                    style={{minHeight: '230px'}}
                    className='d-block d-sm-none bg-speaker-detail text-center mt-3'
                  >
                    <Image
                      style={{
                        minHeight: '250px',
                        color: 'transparent',
                        borderRadius: '5px',
                        position: 'absolute',
                        top: '28%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                      }}
                      src={imageUrl}
                      height={280}
                      width={280}
                      className='img-fluid'
                      alt={`${speaker?.firstName} ${speaker?.lastName}`}
                      loading='lazy'
                    />
                  </div>

                  <div className='flex-grow-1 d-flex flex-column'>
                    <div className='mt-sm-5 mt-3'>
                      <h4 className={`d-block ${robotoCondensedBold.className}`}>
                        {speaker?.name}
                      </h4>
                      <h6 className={`d-block ${robotoCondensed.className}`}>
                        {speaker?.designation}
                      </h6>
                    </div>
                    <div className='mt-auto'>
                      {followersTag && (
                        <div style={{color: '#52c6a9'}} className='d-flex gap-2'>
                          <h4
                            className={`py-0 mb-0 follower-title ${monumentExtendedBold.className}`}
                          >
                            {followersTag}
                          </h4>
                          <p
                            className={`py-0 pt-0 mb-0 follower-p align-content-center ${robotoCondensed.className}`}
                          >
                            Followers
                          </p>
                        </div>
                      )}
                      <Stack
                        direction='horizontal'
                        gap={2}
                        className='d-flex justify-content-start'
                      >
                        {speaker?.facebook && (
                          <Link
                            href={speaker?.facebook}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit Facebook Profile'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/fb-blck.svg' />
                          </Link>
                        )}

                        {speaker?.instagram && (
                          <Link
                            href={speaker?.instagram}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit Instagram Profile'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/instagram-blck.svg' />
                          </Link>
                        )}

                        {speaker?.twitter && (
                          <Link
                            href={speaker?.twitter}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit Twitter Profile'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/twitter-blck.svg' />
                          </Link>
                        )}

                        {speaker?.tiktok && (
                          <Link
                            href={speaker?.tiktok}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit Tiktok Profile'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/tiktok-blck.svg' />
                          </Link>
                        )}

                        {speaker?.linkedin && (
                          <Link
                            href={speaker?.linkedin}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit LinkedIn Profile'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/linkedIn-blck.svg' />
                          </Link>
                        )}

                        {speaker?.youtube && (
                          <Link
                            href={speaker?.youtube}
                            rel='noopener noreferrer'
                            target='_blank'
                            aria-label='1 Billion Followers Summit YouTube Channel'
                          >
                            <KTSVG path='/static/images/icons/socialMedia/youtube-blck.svg' />
                          </Link>
                        )}
                      </Stack>
                    </div>
                  </div>
                </Col>
              </Row>
              <Row className='mt-1'>
                <Col
                  lg={8}
                  xl={8}
                  md={10}
                  sm={10}
                  xs={12}
                  className={`mx-auto mt-3 px-sm-0 px-md-0 px-lg-0 px-xl-0 ps-3 speaker-bio ${robotoCondensed.className} `}
                >
                  <DraftJsRenderer>{speaker?.bio}</DraftJsRenderer>
                </Col>
              </Row>
            </Container>
          </Col>
        </Row>
      </Offcanvas.Body>
    </Offcanvas>
  )
}
