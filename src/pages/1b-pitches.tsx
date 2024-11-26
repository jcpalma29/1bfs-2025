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
import {AgendaModel} from '@/data/types/Agenda'
import {GetAgendaList} from '@/data/api/Agenda'

interface PageProps {
  appData?: DefaulLayoutDataProps
  eventAgendaList: AgendaModel[]
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const eventAgenda = await GetAgendaList()
    return {props: {appData, eventAgendaList: eventAgenda}}
  } catch (er) {
    return {}
  }
}

export default function OneBPitches({appData, eventAgendaList}: PageProps) {
  const imageUrl = useMemo(() => {
    return `${PUBLIC_FILE_URL}/bg-1b-pitches.png?fit=cover&w=360&h=130&auto=format`
  }, [])
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - 1B Pitches'
        ogImage={imageUrl}
        description='PITCH YOUR IDEAS TO THE WORLD - The 1 Billion Pitches competition is an exciting opportunity for innovators,
                  entrepreneurs, and creators to present their groundbreaking ideas to a global
                  audience. Join us at the 1 Billion Followers Summit 2025 and showcase your vision
                  to top influencers, industry leaders, and potential investors.'
      />
      <Layout appData={appData}>
        <ContainerWrapper height='85vh' src={'bg-1b-pitches.png'} agenda={eventAgendaList}>
          <Container className='mb-5'>
            <Row>
              <Col md={8} lg={8} sm={10} xs={12}>
                <h1 className={`text-white ${monumentExtendedBold.className} mb-5 fs-45px`}>
                  PITCH YOUR IDEAS TO THE WORLD
                </h1>
                <h3 className={`text-white ${robotoCondensed.className} mb-4`}>
                  The 1 Billion Pitches competition is an exciting opportunity for innovators,
                  entrepreneurs, and creators to present their groundbreaking ideas to a global
                  audience. Join us at the 1 Billion Followers Summit 2025 and showcase your vision
                  to top influencers, industry leaders, and potential investors.
                </h3>
                <Container className='d-flex gap-2'>
                  <Link
                    href={'https://1bfs.typeform.com/to/UWSHJ7ZL'}
                    target='_blank'
                    className={monumentExtendedRegular.className}
                  >
                    <Button className='pitches-ticket-button border-0 text-white' size='lg'>
                      APPLY NOW
                    </Button>
                  </Link>
                  {/* <Link href='/faq'>
                    <Button className='faq-ticket-button' size='lg'>
                      <span className={`${monumentExtendedRegular.className}`}>FAQ</span>
                    </Button>
                  </Link> */}
                </Container>
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>
        <FloatingButton />
      </Layout>
    </>
  )
}
