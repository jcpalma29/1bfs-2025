import {monumentExtendedBold, monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import {Button, Col, Container, Row, Spinner} from 'react-bootstrap'
import {useCallback, useState} from 'react'
import {KTSVG} from '../icon/KSTVG'
import {workshopTabs} from './DateTabs'
import {useRouter} from 'next/router'

interface SectionProps {
  fromTicketPage?: boolean
}

const NoWorkshops = ({fromTicketPage = true}: SectionProps) => {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('WORKSHOP')
  const [tabLoading, setTabLoading] = useState(false)

  const handleSelectTab = useCallback(
    (tab: any) => {
      setActiveTab(tab.code)
      if (tab.isLink && tab.link) {
        setTabLoading(true)
        router.push(tab.link)
      }
    },
    [router]
  )

  return (
    <Container
      style={{minHeight: '68vh'}}
      fluid
      className={fromTicketPage ? 'px-0 pt-5 pb-5' : 'px-0 pb-5 bg-white'}
    >
      <Row className='justify-content-center'>
        <Col xs='auto'>
          <h1 className={`text-white text-center ls-3 p-3 my-3 ${monumentExtendedBold.className}`}>
            CHOOSE YOUR TICKET
          </h1>
        </Col>
      </Row>
      
      <Container
    className={
        fromTicketPage
          ? 'px-2 px-sm-4 px-lg-4 px-md-4 px-xl-4 my-4'
          : 'px-2 px-sm-4 px-lg-4 px-md-4 px-xl-4 my-5 pt-3'
      }
      fluid={'xl'}
    >
      <Row
        className={`${monumentExtendedRegular.className} ticket-tabs-container ws-container pb-5`}
      >
        {workshopTabs
          .filter((tab) => tab.isShown)
          .map((tab, i) => (
            <Col key={i} lg={2} md={3} sm={3} xs={1} xl={2}>
              <Container>
                <Button
                  size='sm'
                  onClick={() => handleSelectTab(tab)}
                  disabled={tabLoading}
                  className={`ticket-btn py-2 d-flex align-items-center ticket-text me-5 ${
                    activeTab === tab.code ? 'active' : ''
                  }`}
                >
                  {tabLoading && activeTab === tab.code && (
                    <Spinner className='me-2' animation='grow' size='sm' variant='secondary' />
                  )}
                  {tab.name}
                </Button>
              </Container>
            </Col>
          ))}
      </Row>
      </Container>
      <Row>
        <Col>
          <Container className='pt-3 pb-5'>
            <Row className='justify-content-center align-items-center'>
              <Col className='justify-content-center align-items-center d-flex mt-5'>
                <KTSVG path='/static/icons/empty-ticket-white.svg' svgClassName='text-center' />
              </Col>
            </Row>
            <Row>
              <Col>
                <h1 className={`${robotoCondensed.className} text-white text-center py-2`}>
                  No Workshops Available
                </h1>
              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </Container>
  )
}

export default NoWorkshops
