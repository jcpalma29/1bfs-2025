import {Layout} from '@/components/Layout'
import {ContainerWrapper} from '@/components/layouts/body/ContainerWrapper'
import {Button, Col, Container, Row} from 'react-bootstrap'
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import Link from 'next/link'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {useMemo} from 'react'
import {PUBLIC_FILE_URL} from '@/config/env'
import PrestigiousSection from '@/components/1b-awards/PrestigiousSection'
import SeekingSection from '@/components/1b-awards/SeekingSection'
import JourneySection from '@/components/1b-awards/JourneySection'
import {GetFaqByEventCode} from '@/data/api/Faqs'
import {FaqModel} from '@/data/types/Faq'
import { AgendaModel } from '@/data/types/Agenda'
import { GetAgendaList } from '@/data/api/Agenda'

interface PageProps {
  appData?: DefaulLayoutDataProps
  faq?: FaqModel[]
  eventAgendaList: AgendaModel[]
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const eventAgenda = await GetAgendaList()
    const faq = await GetFaqByEventCode()
    return {props: {appData, faq,   eventAgendaList: eventAgenda,}}
  } catch (er) {
    return {}
  }
}

export default function Awards({appData, faq, eventAgendaList}: PageProps) {
  const BTN_TEXT: string = 'SUBMIT NOMINATION NOW'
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
        <ContainerWrapper height='60vh' src={'bg-1m-dollar.jpg'} agenda={eventAgendaList}>
          <Container fluid='xl' className='mb-5'>
            <Row>
              <Col md={8} lg={8} sm={10} xs={12}>
                <h1
                  className={`text-white ${monumentExtendedRegular.className} mb-5 fs-45px fs-m-23px ls-2`}
                >
                  WE RECOGNIZE CONTENT THAT{' '}
                  <span className='text-color-blue'>TRANSFORMS COMMUNITIES</span>
                </h1>
                <h3
                  className={`text-white ${robotoCondensed.className} mb-4 text-color-blue-gradient`}
                >
                  Stand Out with the 1B Award and Win $1 Million for your Impactful Content.
                </h3>
                <Link
                  href={'https://1bfs.typeform.com/to/rblNM6cC'}
                  target='_blank'
                  className={monumentExtendedRegular.className}
                >
                  <Button className='pitches-ticket-button border-0 text-white fs-14px' size='lg'>
                    {BTN_TEXT}
                  </Button>
                </Link>
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>
        <PrestigiousSection />
        <SeekingSection />
        <JourneySection faq={faq} />
      </Layout>
    </>
  )
}
