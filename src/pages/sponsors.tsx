import {Layout} from '@/components/Layout'
import {ContainerWrapper} from '@/components/layouts/body/ContainerWrapper'
import {Button, Col, Container, Row} from 'react-bootstrap'
import {monumentExtendedBold, monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import Link from 'next/link'
import {MetaCustomHead} from '@/components/MetaHead'
import {PUBLIC_FILE_URL} from '@/config/env'
import {useMemo} from 'react'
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

export default function Sponsors({appData, eventAgendaList}: PageProps) {
  const imageUrl = useMemo(() => {
    return `${PUBLIC_FILE_URL}/bg-partner.png?fit=cover&w=360&h=130&auto=format`
  }, [])
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - Sponsors'
        ogImage={imageUrl}
        description='UNLOCK UNMATCHED OPPORTUNITIES. - Join the world’s most influential gathering of digital content creators, industry pioneers, and thought leaders. Partnering with the 1 Billion Followers Summit places your brand at the forefront of innovation and creativity, offering unparalleled exposure and engagement opportunities.'
      />
      <Layout appData={appData}>
        <ContainerWrapper height='85vh' src={'bg-partner.png'} agenda={eventAgendaList}>
          <Container className='mb-5'>
            <Row>
              <Col md={8} lg={8} sm={10} xs={12}>
                <h1 className={`text-white ${monumentExtendedBold.className} mb-5 sponsor-text`}>
                  UNLOCK UNMATCHED OPPORTUNITIES
                </h1>
                <h3 className={`text-white ${robotoCondensed.className} mb-4`}>
                  {`Join the world’s most influential gathering of digital content
                  creators, industry pioneers, and thought leaders. Partnering
                  with the 1 Billion Followers Summit places your brand at the
                  forefront of innovation and creativity, offering unparalleled
                  exposure and engagement opportunities.`}
                </h3>
                <Link
                  href={'https://1bfs.typeform.com/to/HR2dQTLJ'}
                  target='_blank'
                  className={monumentExtendedRegular.className}
                >
                  <Button className='header-button border-0 text-white' size='lg'>
                    APPLY NOW
                  </Button>
                </Link>
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>
        <FloatingButton />
      </Layout>
    </>
  )
}
