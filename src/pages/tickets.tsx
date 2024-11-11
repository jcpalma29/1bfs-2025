import {Layout} from '@/components/Layout'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {Button, Col, Container, Row} from 'react-bootstrap'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {ProductCategory} from '@/data/types/ProductCategory'
import {GetProductsGroupByCategory} from '@/data/api/Products'
import {monumentExtendedBold, monumentExtendedRegular} from '@/utils/Fonts'
import ProductCategoryCard from '@/components/cards/ProductCategoryCard'
import {useCallback, useMemo, useState} from 'react'
import {MetaCustomHead} from '@/components/MetaHead'
import {BOOK_YOUR_TICKET_REF_CODES} from '@/data/types/Constant'
import {useRouter} from 'next/router'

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
    return {props: {appData, productCategories}}
  } catch (er) {
    return {}
  }
}

const Tickets = ({appData, productCategories}: PageProps) => {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('TICKETS')
  const [loading, setLoading] = useState(false)

  const handleSelectTab = useCallback(
    (tab: any) => {
      setActiveTab(tab.code)
      if (tab.isLink && tab.link) {
        router.push(tab.link)
      }
    },
    [router]
  )

  const renderProductCategory = useMemo(() => {
    return productCategories?.map((data, idx) => (
      <Col key={idx} lg={4} sm={6} xs={12} className='align-content-stretch'>
        <ProductCategoryCard productCategory={data} loading={loading} setLoading={setLoading} />
      </Col>
    ))
  }, [loading, productCategories])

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
                  className={`text-white text-center ls-3 p-3 my-5 ${monumentExtendedBold.className}`}
                >
                  CHOOSE YOUR TICKET
                </h1>
              </Col>
            </Row>
            <Row className='ticket-tabs-container justify-content-start pb-5'>
              {ticketTabs
                .filter((tab) => tab.isShown)
                .map((tab, i) => (
                  <Col key={i} lg={2} md={3} sm={3} xs={2} xl={2}>
                    <Button
                      size='sm'
                      onClick={() => handleSelectTab(tab)}
                      className={`ticket-btn py-2 ${activeTab === tab.code ? 'active' : ''}`}
                    >
                      <h5 className={`${monumentExtendedRegular.className} pt-2 ticket-text`}>
                        {tab.name}
                      </h5>
                    </Button>
                  </Col>
                ))}
            </Row>
            <Row>
              <Col>
                <Container fluid='xl' className='px-0'>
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
    name: 'WORKSHOP',
    isShown: true,
    isLink: true,
    link: '/workshops?q=true',
  },
  {
    code: 'OSEVENTS',
    name: 'OFF-SUMMIT EVENTS',
    isShown: false,
    isLink: true,
    link: '/off-summit-events?q=true',
  },
]
