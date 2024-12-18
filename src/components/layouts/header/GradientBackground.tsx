import React, {ReactNode} from 'react'
import {Col, Container, Row} from 'react-bootstrap'

interface GradientLayoutProps {
  children: ReactNode
  className?: string
  showMenu?: boolean
}

export const GradientBackground = ({children, showMenu = true}: GradientLayoutProps) => {
  return (
    <Container
      fluid
      className={`${
        showMenu
          ? `z-2 p-0 gradient-bg flex-grow-1 d-flex flex-column`
          : `z-2 p-0 gradient-bg-join flex-grow-1 d-flex flex-column`
      }`}
    >
      <Row className='flex-grow-1'>
        <Col className='d-flex flex-column'>{children}</Col>
      </Row>
    </Container>
  )
}
