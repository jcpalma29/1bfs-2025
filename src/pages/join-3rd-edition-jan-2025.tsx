import {Layout} from '@/components/Layout'
import {ContainerWrapper} from '@/components/layouts/body/ContainerWrapper'
import {Col, Container, Row} from 'react-bootstrap'
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {PUBLIC_FILE_URL} from '@/config/env'
import {KTSVG} from '@/components/icon/KSTVG'
import AboutSection from '@/components/1b-followers/AboutSection'
import ExploreSection from '@/components/1b-followers/ExploreSection'
import SpeakersSection from '@/components/1b-followers/SpeakersSection'
import {Speaker} from '@/data/types/Speaker'
import {GetSpeakerListNewPage} from '@/data/api/Speakers'
import ExperienceSection from '@/components/1b-followers/ExperienceSection'
import WorkshopSection from '@/components/1b-followers/WorkshopSection'
import {BOOK_YOUR_TICKET_REF_CODES, WORKSHOP_REF_CODES} from '@/data/types/Constant'
import {GetProductsGroupByCategory} from '@/data/api/Products'
import {ProductModel} from '@/components/models/ProductModel'
import TopReasonsSection from '@/components/1b-followers/TopReasonsSection'
import VenueSection from '@/components/1b-followers/VenueSection'
import OurPartnersSection from '@/components/1b-followers/OurPartnersSection'

import MemoriesSection from '@/components/1b-followers/MemoriesSection'
import TicketSection from '@/components/1b-followers/TicketSection'
import FavouriteSection from '@/components/1b-followers/FavouriteSection'
import {ProductCategory} from '@/data/types/ProductCategory'
import FloatingTimer from '@/components/1b-followers/FloatingTimer'
import FloatingTimerMobile from '@/components/1b-followers/FloatingTimerMobile'
import {useMemo} from 'react'

interface PageProps {
  appData?: DefaulLayoutDataProps

  speakers?: Speaker[]
  workshops?: ProductModel[]
  totalSpeakers?: number

  productCategory?: ProductCategory[]
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const speakerData = await GetSpeakerListNewPage(1)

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
    // const findInd =
    //   productCategory.length && productCategory?.findIndex((item) => item.name === 'TRACK ACCESS')
    return {
      props: {
        appData,
        speakers: speakerData.data,
        totalSpeakers: speakerData.total,
        workshops:
          productCategories.length && productCategories[0].products.length
            ? productCategories[0].products
            : [],
        productCategory: productCategory,
      },
    }
  } catch (er) {
    return {}
  }
}

export default function FollowersSummitPage({
  appData,
  speakers,
  totalSpeakers,
  workshops,
  productCategory,
}: PageProps) {
  const imageUrl = useMemo(() => {
    return `${PUBLIC_FILE_URL}/bg-new-landing.png?fit=cover&w=360&h=130&auto=format`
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
      <Layout appData={appData} showMenu={false}>
        <ContainerWrapper height='60vh' src={'bg-new-landing.png'} showMenu={false}>
          <Container fluid='xl' className='mb-5 '>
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
                <div className='d-flex text-white d-sm-none flex-column fs-20px mt-4'>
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
        <OurPartnersSection />
        <MemoriesSection />
        <TicketSection productCategory={productCategory} />
        <FloatingTimer />
        <FloatingTimerMobile />
      </Layout>
    </>
  )
}
