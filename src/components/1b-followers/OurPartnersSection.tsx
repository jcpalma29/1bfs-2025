import {PUBLIC_FILE_URL} from '@/config/env'
import {Partner} from '@/data/types/Partner'
import {monumentExtendedRegular} from '@/utils/Fonts'
import Link from 'next/link'
import {useMemo} from 'react'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'
import clsx from 'clsx'
import {KTSVG} from '../icon/KSTVG'

interface SectionProps {
  partners?: Partner[]
}

const OurPartnersSection = ({partners}: SectionProps) => {
  const renderPartners = useMemo(() => {
    return partners?.map((data, index) => (
      <Col
        key={data.code}
        className='align-content-center align-self-center text-center'
        sm={2}
        xs={3}
      >
        {data?.link ? (
          <Link href={data?.link} target='_blank'>
            <Image
              alt={data.name}
              src={`${PUBLIC_FILE_URL}/${data?.photo?.slug}?w=150&h=150&auto=format`}
              className={`img-fluid ${clsx(
                `${index % 2 ? 'top-bottom-logo' : 'left-right-logo'}`
              )}`}
              width={150}
              height={150}
              loading='lazy'
            />
          </Link>
        ) : (
          <Image
            alt={data.name}
            src={`${PUBLIC_FILE_URL}/${data?.photo?.slug}?w=150&h=150&auto=format`}
            className={`img-fluid ${clsx(`${index % 2 ? 'top-bottom-logo' : 'left-right-logo'}`)}`}
            width={150}
            height={150}
            loading='lazy'
          />
        )}
      </Col>
    ))
  }, [partners])

  return (
    <Container
      fluid
      className='partner-animation px-0'
      style={{
        background: '#17292D',
      }}
    >
      <Row>
        <Col className='text-center'>
          <h1
            className={`${monumentExtendedRegular.className} mb-5 partner-header text-white mt-5`}
          >
            OUR PARTNERS
          </h1>
        </Col>
      </Row>
      <Container className='my-5'>
        <Row className='d-flex justify-content-center'>
          <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/Yango.svg' />
          </Col>
          <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/Tiktok-Big.svg' />
          </Col>
          <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/X-big.svg' />
          </Col>
          <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/Meta.svg' />
          </Col>
          <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/instagram-line.svg' />
          </Col>
          <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
            <KTSVG path='/static/images/icons/socialMedia/snapchat-line.svg' />
          </Col>
        </Row>
      </Container>
      <Row className='d-flex justify-content-center py-5'>
        <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/redbull-1.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/2nd-btm.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/alfan.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/studio.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/roster.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/abtalks.svg' />
        </Col>
        <Col className='align-content-center align-self-center text-center mt-5' sm={2} xs={3}>
          <KTSVG path='/static/images/icons/socialMedia/science.svg' />
        </Col>
      </Row>
    </Container>
  )
}

export default OurPartnersSection
