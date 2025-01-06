import {PUBLIC_FILE_URL} from '@/config/env'
import {Partner, PartnerStatic} from '@/data/types/Partner'
import {monumentExtendedRegular} from '@/utils/Fonts'
import Link from 'next/link'
import {useMemo} from 'react'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'
import clsx from 'clsx'

interface SectionProps {
  partners?: Partner[]
}

export const STRATEGIC_PARTNERS: PartnerStatic[] = [
  {
    name: 'X',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/x.png?w=150&h=150&auto=format',
    },
    link: 'https://x.com/?lang=en',
  },
  {
    name: 'Snapchat',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/snapchat.png?w=100&h=150&auto=format',
    },
    link: 'https://www.snapchat.com/',
  },
  {
    name: 'Youtube',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/youtube.png?w=150&h=150&auto=format',
    },
    link: 'https://www.youtube.com/',
  },
  {
    name: 'LinkedIn',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/linkedin.png?w=150&h=150&auto=format',
    },
    link: 'https://www.youtube.com/',
  },
  {
    name: 'Tiktok',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/tiktok.png?w=150&h=150&auto=format',
    },
    link: 'https://www.tiktok.com/en/',
  },
  {
    name: 'IG',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/ig.png?w=150&h=150&auto=format',
    },
    link: 'https://www.instagram.com/',
  },
  {
    name: 'META',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/meta.png?w=150&h=150&auto=format',
    },
    link: 'https://about.meta.com/',
  },
]

export const OFFICIAL_SUPPORTERS: PartnerStatic[] = [
  {
    name: 'Dubai Police',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/dubai-police.png',
    },
    link: '',
  },
  {
    name: 'Dubai Civil Defense',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/dcd-logo.png',
    },
    link: '',
  },
]

const smallLogo = ['Snapchat']
const bigLogo = ['Youtube']
const instX = ['X', 'IG']

const OurPartners = ({partners}: SectionProps) => {
  const renderStrategicPartners = useMemo(() => {
    return STRATEGIC_PARTNERS.map((data, index) => (
      <Col
        key={data.name}
        className='align-content-center align-self-center text-center'
        sm={3}
        xs={3}
      >
        <Link href={'/'}>
          <Image
            alt={data.name}
            src={`${data?.photo?.slug}`}
            className={`img-fluid ${clsx(`${index % 2 ? 'top-bottom-logo' : 'left-right-logo'}`)}`}
            width={
              smallLogo.includes(data.name)
                ? 70
                : bigLogo.includes(data.name)
                ? 170
                : instX.includes(data.name)
                ? 80
                : 150
            }
            height={150}
            loading='lazy'
          />
        </Link>
      </Col>
    ))
  }, [])

  const renderSupporters = useMemo(() => {
    return partners
      ?.filter((item) => item.partnerCategory?.slug === 'Supporters')
      .map((data) => (
        <Col
          key={data.name}
          className='align-content-center align-self-center text-center'
          sm={3}
          xs={3}
        >
          <Link href={'/'}>
            <Image
              alt={data.name}
              // src={`${data?.photo?.slug}?w=150&h=150&auto=format`}
              src={`${PUBLIC_FILE_URL}/${data?.photo?.slug}?w=800&h=800&auto=format`}
              className={`img-fluid`}
              width={150}
              height={150}
              loading='lazy'
            />
          </Link>
        </Col>
      ))
  }, [partners])

  // const renderStrategicBig = useMemo(() => {
  //   return partners
  //     ?.filter((item) => item.partnerCategory?.slug === 'Strategic Partners')
  //     .map((data) => (
  //       <Col xs={4} className='align-content-center align-self-center text-center '>
  //         <Link href={''}>
  //           <Image
  //             alt={`${data.name}`}
  //             src={`${PUBLIC_FILE_URL}/${data?.photo?.slug}?w=350&h=200`}
  //             className={`img-fluid`}
  //             width={350}
  //             height={150}
  //             loading='lazy'
  //           />
  //         </Link>
  //       </Col>
  //     ))
  // }, [partners])

  const renderPartners = useMemo(() => {
    return partners
      ?.filter((item) => item.partnerCategory?.slug === 'Partners')
      .map((data, index) => (
        <Col
          key={data.code}
          className='align-content-center align-self-center text-center'
          sm={1}
          xs={3}
        >
          {data?.link ? (
            <Link href={data?.link} target='_blank'>
              <Image
                alt={data.name}
                src={`${PUBLIC_FILE_URL}/${data?.photo?.slug}?w=600&h=600&auto=format`}
                className={`img-fluid ${clsx(
                  `${index % 2 ? 'top-bottom-logo' : 'left-right-logo'}`
                )}`}
                width={600}
                height={600}
                loading='lazy'
              />
            </Link>
          ) : (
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
          )}
        </Col>
      ))
  }, [partners])

  return (
    <Container
      fluid
      className='partner-animation px-0'
      // ref={setPartnerContainerRef}
    >
      <Row>
        <Col>
          <Container fluid='xl' className='p-4 mt-5'>
            <Row>
              <Col className='text-center'>
                <h1 className={`${monumentExtendedRegular.className} partner-header`}>
                  OUR STRATEGIC PARTNERS
                </h1>
              </Col>
            </Row>
            <Row className='mb-sm-5 mb-3 d-flex justify-content-center'>
              <Col
                sm={3}
                xs={4}
                className='align-content-center align-self-center text-center px-sm-3'
              >
                <Link href={''}>
                  <Image
                    alt={'WCW'}
                    src={`https://cdn-1bfs.imgix.net/ajamal-shitaa.png?w=350&h=200&auto=format`}
                    className={`img-fluid`}
                    width={200}
                    height={200}
                    loading='lazy'
                  />
                </Link>
              </Col>
              <Col
                sm={3}
                xs={4}
                className='align-content-center align-self-center text-center px-sm-3'
              >
                <Image
                  alt={'Etihad'}
                  src={`https://cdn-1bfs.imgix.net/etihad.png?w=350&h=200&auto=format`}
                  className={`img-fluid`}
                  width={200}
                  height={200}
                  loading='lazy'
                />
              </Col>
              <Col
                sm={3}
                xs={4}
                className='align-content-center align-self-center text-center px-sm-3'
              >
                <Image
                  alt={'Dubai Chamber'}
                  src={`https://cdn-1bfs.imgix.net/dc.png?w=350&h=200&auto=format`}
                  className={`img-fluid`}
                  width={200}
                  height={200}
                  loading='lazy'
                />
              </Col>
              <Col
                sm={3}
                xs={4}
                className='align-content-center align-self-center text-center px-sm-3'
              >
                <Image
                  alt={'DIFC'}
                  src={`https://cdn-1bfs.imgix.net/difc.png?w=350&h=200&auto=format`}
                  className={`img-fluid`}
                  width={200}
                  height={200}
                  loading='lazy'
                />
              </Col>
              <Col
                sm={3}
                xs={4}
                className='align-content-center align-self-center text-center px-sm-3'
              >
                <Image
                  alt={'Museum of the Future'}
                  src={`https://cdn-1bfs.imgix.net/museum.png?w=350&h=200&auto=format`}
                  className={`img-fluid`}
                  width={200}
                  height={200}
                  loading='lazy'
                />
              </Col>

              <Col
                sm={3}
                xs={4}
                className='align-content-center align-self-center text-center px-sm-3'
              >
                <Image
                  alt={'UAE media council'}
                  src={`https://cdn-1bfs.imgix.net/uaemc-01.png?w=350&h=200&auto=format`}
                  className={`img-fluid`}
                  width={200}
                  height={220}
                  loading='lazy'
                />
              </Col>
              <Col
                sm={3}
                xs={4}
                className='align-content-center align-self-center text-center px-sm-3'
              >
                <Image
                  alt={'Monify'}
                  src={`https://cdn-1bfs.imgix.net/moniify.png?w=350&h=200&auto=format`}
                  className={`img-fluid`}
                  width={200}
                  height={200}
                  loading='lazy'
                />
              </Col>
              <Col
                sm={3}
                xs={4}
                className='align-content-center align-self-center text-center px-sm-3'
              >
                <Image
                  alt={'Yango Play'}
                  src={`https://cdn-1bfs.imgix.net/yango.png?w=350&h=300&auto=format`}
                  className={`img-fluid`}
                  width={130}
                  height={200}
                  loading='lazy'
                />
              </Col>
              <Col
                sm={3}
                xs={4}
                className='align-content-center align-self-center text-center px-sm-3'
              >
                <Image
                  alt={'Emaar'}
                  src={`https://cdn-1bfs.imgix.net/emaar.png?w=350&h=300&auto=format`}
                  className={`img-fluid`}
                  width={200}
                  height={200}
                  loading='lazy'
                />
              </Col>
              <Col
                sm={3}
                xs={4}
                className='mt-sm-0 align-content-center align-self-center text-center px-sm-3'
              >
                <Image
                  alt={'IMI'}
                  src={`https://cdn-1bfs.imgix.net/imi-logo.png?w=150&h=200&auto=format`}
                  className={`img-fluid`}
                  width={130}
                  height={150}
                  loading='lazy'
                />
              </Col>
              <Col
                sm={3}
                xs={4}
                className='mt-sm-0 mt-3 align-content-center align-self-center text-center px-sm-3'
              >
                <Image
                  alt={'Redbull'}
                  src={`https://cdn-1bfs.imgix.net/redbull.png?w=350&h=300&auto=format`}
                  className={`img-fluid`}
                  width={200}
                  height={200}
                  loading='lazy'
                />
              </Col>
              <Col
                sm={3}
                xs={4}
                className='mt-sm-0 mt-3 align-content-center align-self-center text-center px-sm-3'
              >
                <Image
                  alt={'Redbull'}
                  src={`https://cdn-1bfs.imgix.net/rta.png?w=350&h=300&auto=format`}
                  className={`img-fluid`}
                  width={200}
                  height={200}
                  loading='lazy'
                />
              </Col>
              {/* {renderStrategicBig} */}
            </Row>
            <Row
              style={{
                paddingLeft: '110px',
                paddingRight: '130px',
              }}
              className='d-flex justify-content-center '
            >
              <div className='border-top border-3 d-none d-md-block' />
            </Row>
            <Row
              style={{
                paddingLeft: '40px',
                paddingRight: '40px',
              }}
              className='d-flex justify-content-center d-block d-sm-none'
            >
              <div className='border-top border-3' />
            </Row>
            <Row className='d-flex justify-content-center'>{renderStrategicPartners}</Row>
          </Container>
        </Col>
      </Row>
      <Row>
        <Col>
          <Container fluid='xl' className='p-4 mb-5'>
            <Row>
              <Col className='text-center'>
                <h1 className={`${monumentExtendedRegular.className} my-5 partner-header`}>
                  OUR PARTNERS
                </h1>
              </Col>
            </Row>
            <Row className='d-flex justify-content-center'>{renderPartners}</Row>
          </Container>
        </Col>
      </Row>
      <Row>
        <Col>
          <Container fluid='xl' className='p-4 mb-5'>
            <Row>
              <Col className='text-center'>
                <h1 className={`${monumentExtendedRegular.className} mb-4 partner-header`}>
                  OFFICIAL SUPPORTERS
                </h1>
              </Col>
            </Row>
            <Row className='d-flex justify-content-center'>{renderSupporters}</Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default OurPartners
