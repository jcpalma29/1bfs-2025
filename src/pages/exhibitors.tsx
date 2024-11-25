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

export default function Exhibitors({appData, eventAgendaList}: PageProps) {
  const imageUrl = useMemo(() => {
    return `${PUBLIC_FILE_URL}/bg-exhibit.png?fit=cover&w=360&h=130&auto=format`
  }, [])
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - Exhibitors'
        description='SHOWCASE YOUR BRAND TO A GLOBAL AUDIENCE - Join us at the 1 Billion Followers Summit and take advantage of an unparalleled platform to showcase your brand, products, and services to over 30,000 influencers, content creators, and industry leaders from around the world.'
        ogImage={imageUrl}
      />
      <Layout appData={appData}>
        <ContainerWrapper height='85vh' src={'bg-exhibit.png'} agenda={eventAgendaList}>
          <Container className='mb-5'>
            <Row>
              <Col md={8} lg={8} sm={10} xs={12}>
                <h1
                  className={`text-white ${monumentExtendedBold.className} mb-5 fs-45px fs-m-23px`}
                >
                  SHOWCASE YOUR BRAND TO A GLOBAL AUDIENCE
                </h1>
                <h3 className={`text-white ${robotoCondensed.className} mb-4`}>
                  {`Join us at the 1 Billion Followers Summit and take advantage
                  of an unparalleled platform to showcase your brand, products,
                  and services to over 30,000 influencers, content creators, and
                  industry leaders from around the world.`}
                </h3>
                <Link
                  href={'https://1bfs.typeform.com/to/Rt3JVYMk'}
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
