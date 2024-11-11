import {Layout} from '@/components/Layout'
import {ContainerWrapper} from '@/components/layouts/body/ContainerWrapper'
import {Button, Col, Container, Row} from 'react-bootstrap'
import {monumentExtendedBold, monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import Link from 'next/link'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {useMemo} from 'react'
import {PUBLIC_FILE_URL} from '@/config/env'
import SeekingSection from '@/components/1b-awards/SeekingSection'
import JourneySection from '@/components/1b-awards/JourneySection'
import UnlockCardSection from '@/components/1b-awards/UnlockCardSection'
import FaqSection from '@/components/1b-awards/Faq'
import {GetFaqByEventCode} from '@/data/api/Faqs'
import {FaqModel} from '@/data/types/Faq'

interface PageProps {
  appData?: DefaulLayoutDataProps
  faq?: FaqModel[]
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const faq = await GetFaqByEventCode()
    return {props: {appData, faq}}
  } catch (er) {
    return {}
  }
}

export default function Awards({appData, faq}: PageProps) {
  const imageUrl = useMemo(() => {
    return `${PUBLIC_FILE_URL}/bg-1m-dollar.jpg?fit=cover&w=360&h=130&auto=format`
  }, [])
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - 1B - AWARDS'
        ogImage={imageUrl}
        description='With a prize of US $1 million, the 1B Award stands as the world’s most 
                  prestigious and valuable award in the world of content creation. It honors creators whose scientific, 
                  cultural, humanitarian, educational, edutainment, etc. work drives positive change and progress within communities. This is the ultimate recognition for those shaping a better future through the power of content.'
      />
      <Layout appData={appData}>
        <ContainerWrapper height='85vh' src={'bg-1m-dollar.jpg'}>
          <Container className='mb-5'>
            <Row>
              <Col md={8} lg={8} sm={10} xs={12}>
                <h1
                  className={`text-white ${monumentExtendedBold.className} mb-5 fs-45px fs-m-23px`}
                >
                  The most prestigious and valuable award in the world for content creators
                </h1>
                <h3 className={`text-white ${robotoCondensed.className} mb-4`}>
                  {`With a prize of US $1 million, the 1B Award stands as the world’s most 
                  prestigious and valuable award in the world of content creation. It honors creators whose scientific, 
                  cultural, humanitarian, educational, edutainment, etc. work drives positive change and progress within communities. This is the ultimate recognition for those shaping a better future through the power of content.`}
                </h3>
                <Container className='d-flex gap-2'>
                  <Link
                    href={'https://1bfs.typeform.com/to/rblNM6cC'}
                    target='_blank'
                    className={monumentExtendedRegular.className}
                  >
                    <Button className='pitches-ticket-button border-0 text-white' size='lg'>
                      APPLY NOW
                    </Button>
                  </Link>
                  <Link href='/faq'>
                    <Button className='faq-ticket-button' size='lg'>
                      <span className={`${monumentExtendedRegular.className}`}>FAQ</span>
                    </Button>
                  </Link>
                </Container>
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>
        <SeekingSection />
        <JourneySection faq={faq} />
        <FloatingButton />
      </Layout>
    </>
  )
}
