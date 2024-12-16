import {PUBLIC_FILE_URL} from '@/config/env'
import {Partner, PartnerStatic} from '@/data/types/Partner'
import {monumentExtendedRegular} from '@/utils/Fonts'
import Link from 'next/link'
import {useMemo} from 'react'
import Image from 'next/image'
import {Col, Container, Row} from 'react-bootstrap'
// import gsap from "gsap";
import clsx from 'clsx'
// import useIsomorphicLayoutEffect from "@/hooks/useIsomorphicLayoutEffect";
// import ScrollTrigger from "gsap/dist/ScrollTrigger";

interface SectionProps {
  partners?: Partner[]
}

export const STRATEGIC_PARTNERS: PartnerStatic[] = [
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
  {
    name: 'Youtube',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/youtube.png',
    },
    link: 'https://www.youtube.com/',
  },
  {
    name: 'LinkedIn',
    photo: {
      slug: 'https://cdn-1bfs.imgix.net/linkedin.png',
    },
    link: 'https://www.youtube.com/',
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

const OurPartners = ({partners}: SectionProps) => {
  // gsap.registerPlugin(ScrollTrigger);
  // const [partnerContainerRef, setPartnerContainerRef] =
  //   useState<HTMLElement | null>(null);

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

  const renderSupporters = useMemo(() => {
    return OFFICIAL_SUPPORTERS.map((data, index) => (
      <Col
        key={data.name}
        className='align-content-center align-self-center text-center'
        sm={3}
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

  // useIsomorphicLayoutEffect(() => {
  //   const timeline = gsap
  //     .timeline({
  //       scrollTrigger: {
  //         trigger: ".partner-animation",
  //         start: "top-=20px bottom-=150px",
  //         end: "top+=20px bottom-=150px",
  //         scrub: true,
  //       },
  //     })
  //     .fromTo(
  //       ".partner-header",
  //       {
  //         x: "-2000",
  //         opacity: 0,
  //         transformOrigin: "right",
  //         transition: "all 1s",
  //         delay: 2,
  //         width: "0%",
  //       },
  //       {
  //         x: "0",
  //         width: "100%",
  //         opacity: 1,
  //         transition: "all 1s",
  //         delay: 2,
  //       }
  //     )
  //     .fromTo(
  //       ".left-right-logo",
  //       {
  //         x: "100",
  //         opacity: 0,
  //         transition: "all 2s",
  //         duration: 2,
  //       },
  //       {
  //         x: "0",
  //         opacity: 1,
  //         transition: "all 2s",
  //         duration: 2,
  //       }
  //     )
  //     .fromTo(
  //       ".top-bottom-logo",
  //       {
  //         y: "100",
  //         opacity: 0,
  //         transition: "all 2s",
  //         duration: 0.5,
  //       },
  //       {
  //         y: "0",
  //         opacity: 1,
  //         transition: "all 2s",
  //         duration: 0.5,
  //       }
  //     );
  //   return () => {
  //     timeline.kill();
  //   };
  // }, [partnerContainerRef]);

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
                <h1 className={`${monumentExtendedRegular.className} mb-5 partner-header`}>
                  OUR STRATEGIC PARTNERS
                </h1>
              </Col>
            </Row>
            <Row className='mb-3'>
              <Col className='align-content-center align-self-center text-center d-none d-md-flex gap-5 justify-content-center'>
                <Link href={''}>
                  <Image
                    alt={'Etihad'}
                    src={`https://cdn-1bfs.imgix.net/etihad.png?w=350&h=200&auto=format`}
                    // src={`https://logos-world.net/wp-content/uploads/2023/01/Etihad-Airways-Logo.png`}
                    // className={`me-md-5`}
                    style={{
                      minHeight: '180px',
                    }}
                    width={350}
                    height={150}
                    loading='lazy'
                  />
                </Link>
                <Link href={''}>
                  <Image
                    alt={'Yango Play'}
                    src={`https://cdn-1bfs.imgix.net/yango.png?w=350&h=300&auto=format`}
                    // className={`ms-md-5`}
                    style={{
                      minHeight: '200px',
                    }}
                    width={350}
                    height={150}
                    loading='lazy'
                  />
                </Link>
              </Col>
              <Col className='align-content-center align-self-center text-center d-md-none'>
                <Link href={''}>
                  <Image
                    alt={'Etihad'}
                    src={`https://cdn-1bfs.imgix.net/etihad.png?w=350&h=200&auto=format`}
                    className={`img-fluid`}
                    width={350}
                    height={150}
                    loading='lazy'
                  />
                </Link>
              </Col>
              <Col className='align-content-center align-self-center text-center  d-md-none'>
                <Link href={''}>
                  <Image
                    alt={'Yango Play'}
                    src={`https://cdn-1bfs.imgix.net/yango.png?w=350&h=300&auto=format`}
                    className={`img-fluid`}
                    width={350}
                    height={150}
                    loading='lazy'
                  />
                </Link>
              </Col>
              {/* <Col className='align-content-center align-self-center text-center ps-0 pe-5'>
                <Link href={''}>
                  <Image
                    alt={'Etihad'}
                    src={`https://cdn-1bfs.imgix.net/etihad.png?w=350&h=250&auto=format`}
                    className={`img-fluid`}
                    width={350}
                    height={150}
                    loading='lazy'
                  />
                </Link>
              </Col>
              <Col className='align-content-center align-self-center text-center ps-0 pe-5'>
                <Link href={''}>
                  <Image
                    alt={'Yango Play'}
                    src={`https://cdn-1bfs.imgix.net/yango.png?w=350&h=250&auto=format`}
                    className={`img-fluid`}
                    width={350}
                    height={150}
                    loading='lazy'
                  />
                </Link>
              </Col> */}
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
                <h1 className={`${monumentExtendedRegular.className} mb-5 partner-header`}>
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
