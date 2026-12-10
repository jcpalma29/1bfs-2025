import {Layout} from '@/components/Layout'
import {ContainerWrapper} from '@/components/layouts/body/ContainerWrapper'
import {Button, Col, Container, Row} from 'react-bootstrap'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {PUBLIC_STREAMING_MOBILE_URL, PUBLIC_STREAMING_URL} from '@/config/env'
import {KTSVG} from '@/components/icon/KSTVG'
import AboutSection from '@/components/1b-followers/AboutSection'
import ScrollReveal from '@/components/motion/ScrollReveal'
import ExploreSection from '@/components/1b-followers/ExploreSection'
import SpeakersSection from '@/components/1b-followers/SpeakersSection'
import {Speaker} from '@/data/types/Speaker'
import {GetSpeakerListNewPage} from '@/data/api/Speakers'
import WorkshopSection from '@/components/1b-followers/WorkshopSection'
import {BOOK_YOUR_TICKET_REF_CODES, WORKSHOP_REF_CODES} from '@/data/types/Constant'
import {GetProductsGroupByCategory} from '@/data/api/Products'
import {ProductModel} from '@/components/models/ProductModel'
import TopReasonsSection from '@/components/1b-followers/TopReasonsSection'
import VenueSection from '@/components/1b-followers/VenueSection'
// import MemoriesSection from '@/components/1b-followers/MemoriesSection'
// import TicketSection from '@/components/1b-followers/TicketSection'
import FavouriteSection from '@/components/1b-followers/FavouriteSection'
import {ProductCategory} from '@/data/types/ProductCategory'
// import FloatingTimer from '@/components/1b-followers/FloatingTimer'
// import FloatingTimerMobile from '@/components/1b-followers/FloatingTimerMobile'
import {useCallback, useEffect, useMemo, useState} from 'react'
import moment from 'moment-timezone'
import OurPartners from '@/components/home/OurPartners'
import {Partner} from '@/data/types/Partner'
import {GetPartners} from '@/data/api/Partners'
import {useBreakpoint} from '@/hooks/useBreakPoints'

const HERO_THUMBNAIL = '/static/images/site/creators-market-entrance.jpg'

interface PageProps {
  appData?: DefaulLayoutDataProps
  partners?: Partner[]
  speakers?: Speaker[]
  workshops?: ProductModel[]
  totalSpeakers?: number
  productCategory?: ProductCategory[]
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const speakerData = await GetSpeakerListNewPage(1)
    const partners = await GetPartners()
    const productCategories = await GetProductsGroupByCategory({
      filters: {
        refCodes: WORKSHOP_REF_CODES,
        //  excludeFree: fromTicketPage,
        isFree: true,
      },
    })
    const productCategory = await GetProductsGroupByCategory({
      filters: {refCodes: BOOK_YOUR_TICKET_REF_CODES},
    })
    return {
      props: {
        appData,
        speakers: Array.isArray(speakerData.data) ? speakerData.data : [],
        partners: Array.isArray(partners) ? partners : [],
        totalSpeakers: speakerData.total ? speakerData.total : 0,
        workshops:
          Array.isArray(productCategories) &&
          productCategories.length &&
          productCategories[0].products.length
            ? productCategories[0].products
            : [],
        productCategory: Array.isArray(productCategory) ? productCategory : [],
      },
    }
  } catch (er) {
    return {
      props: {
        appData: null,
        speakers: [],
        partners: [],
        totalSpeakers: 0,
        workshops: [],
        productCategory: [],
      },
    }
  }
}

export default function FollowersSummitPage({
  appData,
  speakers,
  partners,
  totalSpeakers,
  workshops,
}: PageProps) {
  const {isMobile} = useBreakpoint()
  const imageUrl = useMemo(() => {
    return `/static/images/site/event-expo-stage.jpg`
  }, [])

  const BTN_TEXT: string = 'SOLD OUT'
  const [duratn, setDuratn] = useState<any>()

  const handleGotoTickets = useCallback(() => {
    const yOffset = -100
    const element = document.getElementById('tickets')
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({top: y, behavior: 'smooth'})
    }
  }, [])

  useEffect(() => {
    const targetDate = moment.tz('2025-01-11 10:00:00', 'Asia/Dubai')
    const interval = 1000

    setInterval(() => {
      const now = moment.tz('Asia/Dubai')
      const diffTime = moment.duration(targetDate.diff(now))
      setDuratn({
        days: Math.floor(diffTime.days()),
        hours: diffTime.hours(),
        mins: diffTime.minutes(),
        seconds: diffTime.seconds(),
      })
    }, interval)
  }, [])

  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - JOIN 3RD EDITION'
        ogImage={imageUrl}
        description='JOIN THE LARGEST CONTENT CREATOR EXPO! - JAN 11, 12 & 13, 2025 DUBAI'
      />
      <Layout appData={appData} showMenu={true} isBlack>
        <ContainerWrapper
          // height='60vh'
          // src={'/static/images/site/event-expo-stage.jpg'}
          showMenu={true}
          isBlack={true}
          height='750px'
          className='hero-cinematic'
          isVideo={true}
          src={isMobile ? PUBLIC_STREAMING_MOBILE_URL : PUBLIC_STREAMING_URL}
          thumbnail={HERO_THUMBNAIL}
        >
          <Container fluid='xl' className='mb-5 '>
            <Row>
              <Col sm={12} xs={12} className='text-center hero-intro'>
                <h1
                  className={` ${monumentExtendedRegular.className} mb-5 fs-45px fs-m-23px ls-2 join-head-txt`}
                >
                  1B FOLLOWERS SUMMIT
                </h1>
                <h2 className={` ${monumentExtendedRegular.className} text-white`}>
                  JOIN THE LARGEST
                </h2>
                <h2 className={` ${monumentExtendedRegular.className} text-white`}>
                  CONTENT CREATOR EXPO
                </h2>
                <div className='d-none text-white d-sm-flex justify-content-center gap-3 fs-20px'>
                  <div className=''>
                    <KTSVG path='/static/icons/calendar.svg' svgClassName='mb-1' />
                    <span className={`${robotoCondensed.className} ms-2 pt-1`}>
                      11, 12 & 13 Jan 2025
                    </span>
                  </div>
                  <div>
                    <KTSVG path='/static/icons/location.svg' svgClassName='mb-1' />
                    <span className={`${robotoCondensed.className} ms-2 pt-1`}>
                      Dubai - Emirates Towers, Museum of the Future & DIFC
                    </span>
                  </div>
                </div>
                <div className='d-flex text-white d-sm-none flex-column fs-20px mt-4'>
                  <div className=''>
                    <KTSVG path='/static/icons/calendar.svg' svgClassName='mb-1' />
                    <span className={`${robotoCondensed.className} ms-2 pt-1`}>
                      11, 12 & 13 Jan 2025
                    </span>
                  </div>
                  <div>
                    <KTSVG path='/static/icons/location.svg' svgClassName='mb-1' />
                    <span className={`${robotoCondensed.className} ms-2 pt-1`}>
                      Dubai - Emirates Towers, Museum of the Future & DIFC
                    </span>
                  </div>
                </div>
              </Col>
              <Col sm={12} xs={12} className='d-none d-sm-none justify-content-center px-0 mt-5'>
                <div
                  className='text-white d-flex align-items-center p-2 mt-5'
                  style={{
                    background: '#222222CC',
                    borderRadius: '15px',
                    minWidth: '600px',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    className={`${robotoCondensed.className} d-flex flex-column align-items-center fs-12px`}
                  >
                    <span className='fs-16px'>EVENT</span>
                    <span className='fs-16px'>STARTS IN</span>
                  </div>

                  <div className='d-flex gap-2'>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
                        {duratn?.days > 0 ? duratn?.days : '0'}
                      </h3>
                      <span className='fs-15px'> {duratn?.days > 1 ? 'DAYS' : 'DAY'}</span>
                    </div>
                    <div className=' fs-20px'>:</div>

                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
                        {duratn?.hours > 0 ? duratn?.hours : '00'}
                      </h3>
                      <span className='fs-15px'>HOURS</span>
                    </div>
                    <div className=' fs-20px'>:</div>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
                        {duratn?.mins > 0 ? duratn?.mins : '00'}
                      </h3>
                      <span className='fs-15px'>MINUTES</span>
                    </div>
                    <div className=' fs-20px'>:</div>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
                        {duratn?.seconds > 0 ? duratn?.seconds : '00'}
                      </h3>
                      <span className='fs-15px'>SECONDS</span>
                    </div>
                  </div>
                  <div>
                    <Button
                      style={{height: '50px', borderColor: '#2977A9'}}
                      className={`join-ticket-button border-1 text-white fs-14px ${monumentExtendedRegular.className}`}
                      size='lg'
                      onClick={handleGotoTickets}
                      disabled
                    >
                      {BTN_TEXT}
                    </Button>
                  </div>
                </div>
              </Col>

              <Col
                sm={12}
                xs={12}
                className='d-none d-sm-none justify-content-center flex-column px-3 mt-5'
              >
                <div
                  className='text-white d-flex p-2'
                  style={{
                    background: '#222222CC',
                    borderRadius: '15px',
                    justifyContent: 'space-evenly',
                  }}
                >
                  <div
                    className={`${robotoCondensed.className} d-flex flex-column align-items-center fs-12px`}
                  >
                    <span className='fs-16px'>EVENT</span>
                    <span className='fs-16px'>STARTS IN</span>
                  </div>

                  <div className='d-flex gap-1'>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
                        {duratn?.days > 0 ? duratn?.days : '0'}
                      </h3>
                      <span className='fs-12px'> {duratn?.days > 1 ? 'DAYS' : 'DAY'}</span>
                    </div>
                    <div className=' fs-20px'>:</div>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
                        {duratn?.hours > 0 ? duratn?.hours : '00'}
                      </h3>
                      <span className='fs-12px'>HOURS</span>
                    </div>
                    <div className=' fs-20px'>:</div>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
                        {duratn?.mins > 0 ? duratn?.mins : '00'}
                      </h3>
                      <span className='fs-12px'>MINUTES</span>
                    </div>
                    <div className=' fs-20px'>:</div>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
                        {duratn?.seconds > 0 ? duratn?.seconds : '00'}
                      </h3>
                      <span className='fs-12px'>SECONDS</span>
                    </div>
                  </div>
                </div>
                <div className={`align-self-center mt-1 ${monumentExtendedRegular.className}`}>
                  <Button
                    style={{height: '50px', borderColor: '#2977A9'}}
                    className='join-ticket-button border-1 text-white fs-14px'
                    size='lg'
                    onClick={handleGotoTickets}
                    disabled
                  >
                    {BTN_TEXT}
                  </Button>
                </div>
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>
        <ScrollReveal theme='editorial' granular>
          <AboutSection />
        </ScrollReveal>
        <ScrollReveal theme='unfold'>
          <ExploreSection />
        </ScrollReveal>
        <ScrollReveal theme='spotlight'>
          <SpeakersSection speakers={speakers} totalSpeakers={totalSpeakers} />
        </ScrollReveal>
        <ScrollReveal theme='converge'>
          <FavouriteSection />
        </ScrollReveal>
        <ScrollReveal theme='glide'>
          <WorkshopSection workshops={workshops} />
        </ScrollReveal>
        <ScrollReveal theme='cascade'>
          <TopReasonsSection />
        </ScrollReveal>
        <ScrollReveal theme='panorama' granular>
          <VenueSection />
        </ScrollReveal>
        <ScrollReveal theme='shimmer'>
          <OurPartners partners={partners} />
        </ScrollReveal>
        {/* <MemoriesSection /> */}
        {/* <TicketSection productCategory={productCategory} /> */}
        {/* <FloatingTimer />
        <FloatingTimerMobile /> */}
      </Layout>
    </>
  )
}
