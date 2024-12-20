import {VideoPlayer} from '@/components/video/VideoPlayer'
import React, {ReactNode, useMemo} from 'react'
import {Col, Container, Row} from 'react-bootstrap'
import {GradientBackground} from '../header/GradientBackground'
import {NavHeader} from '../header/NavHeader'
import {PUBLIC_FILE_URL} from '@/config/env'

interface ContainerWrapperProps {
  children: ReactNode
  height: string
  className?: string
  isVideo?: boolean
  src?: string
  thumbnail?: string
  showMenu?: boolean
  isBlack?: boolean
}

export const ContainerWrapper = ({
  children,
  height,
  isVideo,
  src,
  thumbnail,
  showMenu,
  isBlack,
}: ContainerWrapperProps) => {
  const imageUrl = useMemo(() => {
    return `${PUBLIC_FILE_URL}/${src}?auto=format`
  }, [src])
  return (
    <Container fluid className='p-0 '>
      <Row>
        <Col style={{minHeight: height, overflow: 'hidden'}} className={`d-flex position-relative`}>
          {isVideo ? (
            <VideoPlayer src={src || ''} height={height} thumbnail={thumbnail || ''} />
          ) : src ? (
            <div
              style={{
                backgroundImage: `url(${imageUrl})`,
                backgroundPosition: src === 'bg-1m-dollar.jpg' ? 'bottom' : '',
              }}
              className='bg-image'
            />
          ) : null}
          <GradientBackground isBlack={isBlack}>
            <NavHeader showMenu={showMenu} />
            <Container fluid={'xl'}>
              <Row className='my-5'>
                <Col className='my-5'>{children}</Col>
              </Row>
            </Container>
          </GradientBackground>
        </Col>
      </Row>
    </Container>
  )
}
