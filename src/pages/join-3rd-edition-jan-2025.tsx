import {Layout} from '@/components/Layout'
import {ContainerWrapper} from '@/components/layouts/body/ContainerWrapper'
import {Button, Col, Container, Row} from 'react-bootstrap'
import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import Link from 'next/link'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {useEffect, useMemo, useState} from 'react'
import {PUBLIC_FILE_URL} from '@/config/env'
import {GetFaqByEventCode} from '@/data/api/Faqs'
import {FaqModel} from '@/data/types/Faq'
import moment from 'moment'
import {KTSVG} from '@/components/icon/KSTVG'
import AboutSection from '@/components/1b-followers/AboutSection'
import ExploreSection from '@/components/1b-followers/ExploreSection'
import SpeakersSection from '@/components/1b-followers/SpeakersSection'
import {Speaker} from '@/data/types/Speaker'
import {GetSpeakerList, GetSpeakerListNewPage} from '@/data/api/Speakers'
import ExperienceSection from '@/components/1b-followers/ExperienceSection'
import WorkshopSection from '@/components/1b-followers/WorkshopSection'
import {BOOK_YOUR_TICKET_REF_CODES, WORKSHOP_REF_CODES} from '@/data/types/Constant'
import {GetProductsGroupByCategory} from '@/data/api/Products'
import {ProductModel} from '@/components/models/ProductModel'
import TopReasonsSection from '@/components/1b-followers/TopReasonsSection'
import VenueSection from '@/components/1b-followers/VenueSection'
import OurPartnersSection from '@/components/1b-followers/OurPartnersSection'
import {GetPartners} from '@/data/api/Partners'
import {Partner} from '@/data/types/Partner'
import MemoriesSection from '@/components/1b-followers/MemoriesSection'
import TicketSection from '@/components/1b-followers/TicketSection'
import FavouriteSection from '@/components/1b-followers/FavouriteSection'
import {ProductCategory} from '@/data/types/ProductCategory'

interface PageProps {
  appData?: DefaulLayoutDataProps
  faq?: FaqModel[]
  speakers?: Speaker[]
  workshops?: ProductModel[]
  totalSpeakers?: number
  partners?: Partner[]
  productCategory?: ProductCategory[]
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const faq = await GetFaqByEventCode()
    const speakerData = await GetSpeakerListNewPage(1)
    const partners = await GetPartners()

    const productCategories = await GetProductsGroupByCategory({
      filters: {
        refCodes: WORKSHOP_REF_CODES,
        //  excludeFree: fromTicketPage,
        //  isFree: !fromTicketPage,
      },
    })
    const productCategory = await GetProductsGroupByCategory({
      filters: {refCodes: BOOK_YOUR_TICKET_REF_CODES},
    })
    const findInd =
      productCategory.length && productCategory?.findIndex((item) => item.name === 'TRACK ACCESS')
    return {
      props: {
        appData,
        faq,
        speakers: speakerData.data,
        totalSpeakers: speakerData.total,
        workshops:
          productCategories.length && productCategories[0].products.length
            ? productCategories[0].products
            : [],
        partners,
        productCategory: findInd > -1 ? [productCategory[findInd]] : [],
      },
    }
  } catch (er) {
    return {}
  }
}

export default function FollowersSummitPage({
  appData,
  faq,
  speakers,
  totalSpeakers,
  workshops,
  partners,
  productCategory,
}: PageProps) {
  const BTN_TEXT: string = 'BOOK YOUR TICKET NOW'
  const [duratn, setDuratn] = useState<any>()
  const imageUrl = useMemo(() => {
    return `${PUBLIC_FILE_URL}/bg-1m-dollar.jpg?fit=cover&w=360&h=130&auto=format`
  }, [])

  const daysLeft = useMemo(() => {
    const currentDate = moment(new Date()).format('YYYY-MM-DD')
    const lastPriceDate = moment('2025-1-15 00:00:00')
    return lastPriceDate.diff(currentDate, 'days')
  }, [])

  useEffect(() => {
    const currentDate = moment().unix()
    const lastPriceDate = moment('2025-01-15 00:00:00').unix()
    const diffTime = lastPriceDate - currentDate
    let duration: any = moment.duration(diffTime * 1000, 'milliseconds')
    const interval = 1000

    setInterval(() => {
      duration = moment.duration(duration - interval, 'milliseconds')
      setDuratn({
        hours: duration.hours(),
        mins: duration.minutes(),
        seconds: duration.seconds(),
      })
    }, interval)
  }, [])

  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - JOIN 3RD EDITION'
        ogImage={imageUrl}
        description='With a prize of US $1 million, the 1B Award stands as the world’s most 
                  prestigious and valuable award in the world of content creation. It honors creators whose scientific, 
                  cultural, humanitarian, educational, edutainment, etc. work drives positive change and progress within communities. This is the ultimate recognition for those shaping a better future through the power of content.'
      />
      <Layout appData={appData}>
        <ContainerWrapper height='60vh' src={'bg-1m-dollar.jpg'}>
          <Container fluid='xl' className='mb-5'>
            <Row>
              <Col sm={12} xs={12} className='text-center'>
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
                <div className='d-none text-white d-sm-flex justify-content-center gap-4 fs-20px'>
                  <div className=''>
                    <KTSVG path='/static/icons/calendar.svg' />

                    <span className={`${robotoCondensed.className} ms-2 pt-1`}>
                      Jan 11 - 13, 2025
                    </span>
                  </div>
                  <div>
                    <KTSVG path='/static/icons/location.svg' />
                    <span className={`${robotoCondensed.className} ms-2 pt-1`}>
                      Dubai - Emirates Tower, Museum of the Future & DIFC
                    </span>
                  </div>
                </div>
                <div className='d-flex text-white d-sm-none justify-content-center flex-column fs-15px'>
                  <div className=''>
                    <KTSVG path='/static/icons/calendar.svg' />

                    <span className={`${robotoCondensed.className} ms-2 pt-1`}>
                      Jan 11 - 13, 2025
                    </span>
                  </div>
                  <div>
                    <KTSVG path='/static/icons/location.svg' />
                    <span className={`${robotoCondensed.className} ms-2 pt-1`}>
                      Dubai - Emirates Tower, Museum of the Future & DIFC
                    </span>
                  </div>
                </div>
              </Col>
            </Row>
            <Row className='d-flex align-items-center'>
              <Col sm={12} xs={12} className='d-none d-md-flex justify-content-center'>
                <div
                  className='text-white d-flex align-items-center justify-content-center gap-5 p-2'
                  style={{background: '#323438', borderRadius: '15px', marginTop: '100px'}}
                >
                  <div
                    className={`${robotoCondensed.className} d-flex flex-column align-items-center fs-12px`}
                  >
                    <span>HURRY UP!</span>
                    <span>TIME IS</span>
                    <span>RUNNING</span>
                  </div>

                  <div className='d-flex gap-2'>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{daysLeft}</h3>
                      <span className='fs-15px'>DAYS</span>
                    </div>
                    <div className=' fs-20px'>:</div>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.hours}</h3>
                      <span className='fs-15px'>HOURS</span>
                    </div>
                    <div className=' fs-20px'>:</div>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.mins}</h3>
                      <span className='fs-15px'>MINUTES</span>
                    </div>
                    <div className=' fs-20px'>:</div>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.seconds}</h3>
                      <span className='fs-15px'>SECONDS</span>
                    </div>
                  </div>
                  <div>
                    <Link href={'/tickets'} className={monumentExtendedRegular.className}>
                      <Button
                        style={{height: '40px', borderColor: '#2977A9'}}
                        className='join-ticket-button border-1 text-white fs-14px'
                        size='lg'
                      >
                        {BTN_TEXT}
                      </Button>
                    </Link>
                  </div>
                </div>
              </Col>

              <Col sm={12} xs={12} className='d-md-none d-sm-flex justify-content-center timer-bg'>
                <div
                  className='text-white d-flex align-items-center justify-content-center gap-3 p-sm-2 p-1 fs-12px mt-5 fs-10px '
                  style={{background: '#323438', borderRadius: '15px'}}
                >
                  <div
                    className={`${robotoCondensed.className} d-flex flex-column align-items-center `}
                  >
                    <span>HURRY UP!</span>
                    <span>TIME IS</span>
                    <span>RUNNING</span>
                  </div>

                  <div className='d-flex gap-1'>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      {daysLeft && (
                        <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{daysLeft}</h3>
                      )}
                      <span>DAYS</span>
                    </div>
                    <div className=' fs-20px'>:</div>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.hours}</h3>
                      <span>HOURS</span>
                    </div>
                    <div className=' fs-20px'>:</div>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.mins}</h3>
                      <span>MINUTES</span>
                    </div>
                    <div className=' fs-20px'>:</div>
                    <div
                      className={`${robotoCondensed.className} d-flex flex-column align-items-center`}
                    >
                      <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.seconds}</h3>
                      <span>SECONDS</span>
                    </div>
                  </div>
                  <div className='d-none d-sm-block'>
                    <Link href={'/tickets'} className={monumentExtendedRegular.className}>
                      <Button
                        style={{height: '40px', borderColor: '#2977A9'}}
                        className='join-ticket-button border-1 text-white fs-12px'
                        size='lg'
                      >
                        {BTN_TEXT}
                      </Button>
                    </Link>
                  </div>
                </div>
              </Col>
              <Col sm={12} xs={12} className='d-sm-none d-block text-center'>
                <Link href={'/tickets'} className={monumentExtendedRegular.className}>
                  <Button
                    style={{height: '40px', borderColor: '#2977A9'}}
                    className='join-ticket-button border-1 text-white fs-12px mt-2'
                    size='lg'
                  >
                    {BTN_TEXT}
                  </Button>
                </Link>
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>
        <AboutSection />
        <ExploreSection />
        <SpeakersSection speakers={speakers} totalSpeakers={totalSpeakers} />
        <ExperienceSection />
        <WorkshopSection workshops={workshops} />
        <FavouriteSection />
        <TopReasonsSection />
        <VenueSection />
        <OurPartnersSection partners={partners} />
        <MemoriesSection />
        <TicketSection productCategory={productCategory} />
      </Layout>
    </>
  )
}
