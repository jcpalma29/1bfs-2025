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
    name: 'Yango',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/yango.png',
    },
    link: 'https://www.youtube.com/',
  },
  {
    name: 'Tiktok',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/tiktok.png',
    },
    link: 'https://www.tiktok.com/en/',
  },
  {
    name: 'X',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/x.png',
    },
    link: 'https://x.com/?lang=en',
  },
  {
    name: 'META',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/meta.png',
    },
    link: 'https://about.meta.com/',
  },
  {
    name: 'IG',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/ig.png',
    },
    link: 'https://www.instagram.com/',
  },
  {
    name: 'Snapchat',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/snap.png',
    },
    link: 'https://www.snapchat.com/',
  },
  //   {
  //     name: 'Youtube',
  //     photo: {
  //       slug: 'https://cdn-1bfs.imgix.net/youtube.png',
  //     },
  //     link: 'https://www.youtube.com/',
  //   },
  //   {
  //     name: 'LinkedIn',
  //     photo: {
  //       slug: 'https://cdn-1bfs.imgix.net/linkedin.png',
  //     },
  //     link: 'https://www.youtube.com/',
  //   },
]
//  src={`https://cdn-1bfs.imgix.net/yango.png?w=350&h=300&auto=format`}
const OurPartnersSection = ({partners}: SectionProps) => {
  // gsap.registerPlugin(ScrollTrigger);
  // const [partnerContainerRef, setPartnerContainerRef] =
  //   useState<HTMLElement | null>(null);

  const renderStrategicPartners = useMemo(() => {
    return STRATEGIC_PARTNERS.map((data, index) => (
      <Col
        key={data.name}
        className='align-content-center align-self-center text-center'
        sm={2}
        xs={3}
      >
        <Link href={'/'}>
          <Image
            alt={data.name}
            src={`${data?.photo?.slug}?w=150&h=150&auto=format`}
            className={`img-fluid ${clsx(`${index % 2 ? 'top-bottom-logo' : 'left-right-logo'}`)}`}
            width={150}
            height={150}
            loading='lazy'
          />
        </Link>
      </Col>
    ))
  }, [])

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
      <Row className='d-flex justify-content-center'>{renderStrategicPartners}</Row>
      <Row className='d-flex justify-content-center'>{renderPartners}</Row>
    </Container>
  )
}

export default OurPartnersSection
