import {Layout} from '@/components/Layout'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {Button, Col, Container, Row, Spinner} from 'react-bootstrap'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {ProductCategory} from '@/data/types/ProductCategory'
import {GetProductsGroupByCategory} from '@/data/api/Products'
import {monumentExtendedBold, monumentExtendedRegular} from '@/utils/Fonts'
import ProductCategoryCard from '@/components/cards/ProductCategoryCard'
import {useCallback, useMemo, useState} from 'react'
import {MetaCustomHead} from '@/components/MetaHead'
import {BOOK_YOUR_TICKET_REF_CODES} from '@/data/types/Constant'
import {useRouter} from 'next/router'
import clsx from 'clsx'

interface PageProps {
  appData?: DefaulLayoutDataProps
  productCategories?: ProductCategory[]
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const productCategories = await GetProductsGroupByCategory({
      filters: {refCodes: BOOK_YOUR_TICKET_REF_CODES},
    })
    productCategories?.filter((item) => item.name !== 'TRACK ACCESS')
    return {
      props: {
        appData,
        productCategories: productCategories?.filter((item) => item.name !== 'TRACK ACCESS'),
      },
    }
  } catch (er) {
    return {props: {appData: {}, productCategories: []}}
  }
}

const Tickets = ({appData, productCategories}: PageProps) => {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('TICKETS')
  const [loading, setLoading] = useState(false)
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
  const renderProductCategory = useMemo(() => {
    return (
      productCategories?.length &&
      productCategories?.map((data, idx) => (
        <Col key={idx} lg={3} sm={6} xs={12} className='align-content-stretch'>
          <ProductCategoryCard
            productCategory={data}
            loading={loading}
            tabLoading={tabLoading}
            setLoading={setLoading}
          />
        </Col>
      ))
    )
  }, [loading, productCategories, tabLoading])

  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - Tickets'
        description='CHOOSE YOUR TICKET'
      />
      <main className='bg-linear'>
        <Layout appData={appData}>
          <Container fluid='xl' className='mb-5 pb-5'>
            <Row>
              <Col>
                <NavHeader />
              </Col>
            </Row>
            <Row>
              <Col>
                <h1
                  className={`text-white text-center ls-3 p-3 my-5 pt-5 ${monumentExtendedBold.className}`}
                >
                  CHOOSE YOUR TICKET
                </h1>
              </Col>
            </Row>
            <Row className={`${monumentExtendedRegular.className} ticket-tabs-container pb-5`}>
              {ticketTabs
                .filter((tab) => tab.isShown)
                .map((tab, i) => (
                  <Col key={i} lg={2} md={3} sm={3} xs={2} xl={2}>
                    <Button
                      size='sm'
                      onClick={() => handleSelectTab(tab)}
                      disabled={tabLoading}
                      className={clsx(
                        !tabLoading && 'me-5 ',
                        'ticket-btn d-flex align-items-center me-5 ticket-text',
                        activeTab === tab.code && 'active'
                      )}
                    >
                      {tabLoading && activeTab === tab.code && (
                        <Spinner
                          animation='grow'
                          size='sm'
                          variant='secondary'
                          className={activeTab === 'WORKSHOP' ? 'spinner-grow-sm-ws' : 'ms-1'}
                        />
                      )}
                      {tab.name}
                    </Button>
                  </Col>
                ))}
            </Row>
            <Row>
              <Col lg={12} sm={12} xs={12}>
                <Container fluid='xl' className='px-0 pt-5'>
                  <Row className='align-content-stretch gx-3 gy-3'>{renderProductCategory}</Row>
                </Container>
              </Col>
            </Row>
          </Container>
        </Layout>
      </main>
    </>
  )
}

export default Tickets

const ticketTabs = [
  {
    code: 'TICKETS',
    name: 'TICKETS',
    isShown: true,
    isLink: false,
  },
  {
    code: 'WORKSHOP',
    // name: 'WORKSHOPS / OFF-SUMMIT',
    name: 'OFF-SUMMIT',
    isShown: true,
    isLink: true,
    link: '/workshops?tab=true',
  },
  {
    code: 'OSEVENTS',
    name: 'OFF-SUMMIT EVENTS',
    isShown: false,
    isLink: true,
    link: '/off-summit-events?tab=true',
  },
]
