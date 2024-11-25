import {Layout} from '@/components/Layout'
import {Col, Container, Row} from 'react-bootstrap'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {GetProductsGroupByCategory} from '@/data/api/Products'
import {OFF_SUMMIT_REF_CODES} from '@/data/types/Constant'
import {ProductCategoryModel} from '@/components/models/ProductCategoryModel'
import ProductCategory from '@/components/product-category/ProductCategory'
import moment from 'moment'
import {UTC_OFFSET} from '@/config/env'
import {ProductModel} from '@/components/models/ProductModel'
import _ from 'lodash'
import {GetAgendaList} from '@/data/api/Agenda'
import {AgendaModel} from '@/data/types/Agenda'

interface PageProps {
  appData?: DefaulLayoutDataProps
  productCategories?: ProductCategoryModel[]
  eventAgendaList: AgendaModel[]
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const eventAgenda = await GetAgendaList()

    const productCategories = await GetProductsGroupByCategory({
      filters: {refCodes: OFF_SUMMIT_REF_CODES},
    })
    if (productCategories && productCategories?.length > 0) {
      const category = productCategories[0]
      const categoryDate = moment(category.startedAt).utcOffset(UTC_OFFSET)
      const categoryEndDate = moment(category.endedAt).utcOffset(UTC_OFFSET)
      const filteredProducts: ProductModel[] = _.filter(
        category.products,
        (_product: ProductModel) => {
          const startDate = moment(_product.startedAt).utcOffset(UTC_OFFSET)
          const endDate = moment(_product.endedAt).utcOffset(UTC_OFFSET)
          if (
            startDate.isSame(categoryDate, 'day') &&
            endDate.isSameOrBefore(categoryEndDate, 'day')
          ) {
            return _product
          }
        }
      )
      category.products = _.orderBy(
        filteredProducts,
        ['order', 'price', 'name'],
        ['asc', 'desc', 'asc']
      )
    }

    return {props: {appData, productCategories, eventAgendaList: eventAgenda}}
  } catch (er) {
    return {
      redirect: {
        destination: `/tickets`,
        permanent: false,
      },
    }
  }
}

const OffSummitEventsPage = ({appData, productCategories, eventAgendaList}: PageProps) => {
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - Off Summit Events'
        description='SHARE YOUR VISION WITH THE WORLD - Are you a trailblazer in your field with groundbreaking ideas and insights? The 1 Billion Followers Summit 2025 is your platform to influence and engage with a global community of influencers, content creators, and digital innovators. Join us and leave your mark on the future of digital content and creativity.'
      />
      <div className='bg-linear'>
        <Layout appData={appData}>
          <Container fluid>
            <Row>
              <Col>
                <NavHeader agenda={eventAgendaList} />
              </Col>
            </Row>
            <Row>
              <Container className='mt-4'>
                <Row className='flex-grow-1'>
                  <ProductCategory
                    productCategories={productCategories}
                    refCodes={OFF_SUMMIT_REF_CODES}
                  />
                </Row>
              </Container>
            </Row>
          </Container>
        </Layout>
      </div>
    </>
  )
}

export default OffSummitEventsPage
