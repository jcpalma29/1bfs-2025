'use client'
import {Layout} from '@/components/Layout'
import {ContainerWrapper} from '@/components/layouts/body/ContainerWrapper'
import {
  PUBLIC_DESKTOP_THUMBNAIL,
  PUBLIC_MOBILE_THUMBNAIL,
  PUBLIC_STREAMING_MOBILE_URL,
  PUBLIC_STREAMING_URL,
} from '@/config/env'
import {Button, Col, Container, Row, Spinner} from 'react-bootstrap'
import {monumentExtendedBold, monumentExtendedRegular} from '@/utils/Fonts'
import {useBreakpoint} from '@/hooks/useBreakPoints'
import Link from 'next/link'
import StatsSection from '@/components/home/StatsSection'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import AboutUs from '@/components/home/AboutUs'
import OurPartners from '@/components/home/OurPartners'
import {GetPartners} from '@/data/api/Partners'
import {Partner} from '@/data/types/Partner'
import FeaturedLocation from '@/components/home/FeaturedLoction'
import {GetLocations} from '@/data/api/Locations'
import {Location} from '@/data/types/Location'
import {GetAboutUs} from '@/data/api/Pages'
import {PageModel} from '@/data/types/Pages'
import {GetFeaturedSpeakers} from '@/data/api/Speakers'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/dist/ScrollTrigger'
import {Speaker} from '@/data/types/Speaker'
import FeaturedSpeaker from '@/components/home/FeaturedSpeaker'
import {MetaCustomHead} from '@/components/MetaHead'
import {useState} from 'react'
import { AgendaModel } from '@/data/types/Agenda'
import { GetAgendaList } from '@/data/api/Agenda'

interface PageProps {
  appData?: DefaulLayoutDataProps
  partners?: Partner[]
  locations?: Location[]
  aboutUs?: PageModel
  speakers?: Speaker[]
  eventAgendaList: AgendaModel[]
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const eventAgenda = await GetAgendaList()
    const partners = await GetPartners()
    const locations = await GetLocations()
    const aboutUs = await GetAboutUs()
    const speakers = await GetFeaturedSpeakers()
    return {props: {appData, partners, locations, speakers, aboutUs,   eventAgendaList: eventAgenda,}}
  } catch (er) {
    return {}
  }
}

export default function Home({appData, partners, locations, aboutUs, speakers,eventAgendaList}: PageProps) {
  const {isMobile} = useBreakpoint()
  const [loading, setIsLoading] = useState<boolean>(false)
  gsap.registerPlugin(ScrollTrigger)
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit'
        description='JOIN THE LARGEST CONTENT CREATOR EXPO! - JAN 11, 12 & 13, 2025 DUBAI'
      />

      <Layout appData={appData}>
        <ContainerWrapper
          height='750px'
          isVideo={true}
          src={isMobile ? PUBLIC_STREAMING_MOBILE_URL : PUBLIC_STREAMING_URL}
          thumbnail={isMobile ? PUBLIC_MOBILE_THUMBNAIL : PUBLIC_DESKTOP_THUMBNAIL}
          agenda={eventAgendaList}
        >
          <Container className='mb-5'>
            <Row className='mb-2'>
              <Col md={8} lg={10} xl={10} sm={10} xs={12}>
                <h1 className={`mb-10 text-white ${monumentExtendedRegular.className} fs-h-45px`}>
                  JOIN THE LARGEST CONTENT CREATOR EXPO!
                </h1>
              </Col>
            </Row>
            <Row className='mb-3'>
              <Col>
                <h1
                  className={`mb-10 ${isMobile ? 'mobile-gradient-heading' : 'gradient-heading'}  ${
                    monumentExtendedBold.className
                  }  home-tagline-text`}
                >
                  JAN 11, 12 & 13, 2025 DUBAI
                </h1>
              </Col>
            </Row>
            <Row>
              <Col>
                <Link href={'/tickets'} className={monumentExtendedRegular.className}>
                  <Button
                    className='header-button border-0 text-white'
                    size='lg'
                    onClick={() => {
                      setIsLoading(true)
                    }}
                  >
                    {loading && (
                      <Spinner className='me-2' animation='grow' size='sm' variant='secondary' />
                    )}
                    BOOK YOUR TICKET
                  </Button>
                </Link>
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>

        <StatsSection />
        {aboutUs && <AboutUs content={aboutUs} />}
        {speakers && speakers.length > 0 && <FeaturedSpeaker speakers={speakers} />}
        {locations && locations?.length > 0 && <FeaturedLocation locations={locations} />}

        {partners && partners?.length > 0 && <OurPartners partners={partners} />}
        <FloatingButton />
      </Layout>
    </>
  )
}
