import {Layout} from '@/components/Layout'
import {Col, Container, Row} from 'react-bootstrap'
import {monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'

import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {NavHeader} from '@/components/layouts/header/NavHeader'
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

export default function ThankYou({appData, eventAgendaList}: PageProps) {
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - 1B-PITCHES - THANK YOU'
        description='SHOWCASE YOUR BRAND TO A GLOBAL AUDIENCE - Join us at the 1 Billion Followers Summit and take advantage of an unparalleled platform to showcase your brand, products, and services to over 30,000 influencers, content creators, and industry leaders from around the world.'
      />
      <div className='bg-linear'>
        <Layout appData={appData}>
          <Container fluid={'xl'}>
            <Row>
              <Col>
                <NavHeader agenda={eventAgendaList} />
              </Col>
            </Row>
            <Row className='mt-5 pt-5 '>
              <Col>
                <h1 className={`${monumentExtendedRegular.className} text-center ls-3 text-white`}>
                  THANK YOU!
                </h1>
              </Col>
            </Row>
            <Row className='justify-content-center mt-5'>
              <Col xs={10} sm={8}>
                <h3 className={`${robotoCondensed.className} text-center text-white`}>
                  {`We appreciate your time and effort in sharing your innovative idea with us. Every
                  pitch brings us one step closer to discovering the next big thing! Our team will
                  review your submission carefully, and if selected, we'll be in touch soon.`}
                </h3>
              </Col>
            </Row>
            <Row className='justify-content-center my-5 pb-5'>
              <Col xs={10} sm={8}>
                <h3 className={`${robotoCondensed.className}   text-center text-white`}>
                  Stay tuned and keep innovating—the world is ready for your idea!
                </h3>
              </Col>
            </Row>
          </Container>
        </Layout>
      </div>
    </>
  )
}
