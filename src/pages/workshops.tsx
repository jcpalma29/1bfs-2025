import {Layout} from '@/components/Layout'
import {Col, Container, Row} from 'react-bootstrap'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {NavHeader} from '@/components/layouts/header/NavHeader'
import {GetProductsGroupByCategory} from '@/data/api/Products'
import {WORKSHOP_REF_CODES, OFF_SUMMIT_REF_CODES} from '@/data/types/Constant'
import {ProductCategoryModel} from '@/components/models/ProductCategoryModel'
import ProductCategory from '@/components/product-category/ProductCategory'
import moment from 'moment'
import {UTC_OFFSET} from '@/config/env'
import {ProductModel} from '@/components/models/ProductModel'
import _ from 'lodash'
import {GetServerSideProps} from 'next'
import NoWorkshops from '@/components/product-category/NoWorkshops'

interface PageProps {
  appData?: DefaulLayoutDataProps | null
  productCategories?: ProductCategoryModel[]
  fromTicketPage?: boolean
}

export const getServerSideProps: GetServerSideProps<PageProps> = async (context) => {
  const {tab} = context.query
  const fromTicketPage = tab === 'true'

  try {
    const appData = await DefaulLayoutData()
    const productCategories = await GetProductsGroupByCategory({
      filters: {
        // refCodes: [WORKSHOP_REF_CODES, OFF_SUMMIT_REF_CODES],
        refCodes: fromTicketPage ? OFF_SUMMIT_REF_CODES : WORKSHOP_REF_CODES,
        excludeFree: fromTicketPage,
        // isFree: !fromTicketPage,
      },
    })

    if (!Array.isArray(productCategories) || productCategories.length === 0) {
      return {
        props: {
          appData,
          productCategories: [],
          fromTicketPage,
        },
      }
    }
    const products: any = []
    let consolidated: any = []

    if (Array.isArray(productCategories) && productCategories.length > 1) {
      for (const data of productCategories) {
        if (data.products.length) {
          for (const product of data.products) {
            products.push(product)
          }
        }
      }
      const workshopIndx = productCategories.findIndex((item) => item.name === 'WORKSHOPS')
      consolidated = workshopIndx > -1 ? productCategories[workshopIndx] : productCategories[0]
      consolidated.products = products
    }
    const category =
      Array.isArray(productCategories) && productCategories.length
        ? productCategories[0]
        : undefined
    const categoryDate = category ? moment(category.startedAt).utcOffset(UTC_OFFSET) : undefined
    const categoryEndDate = category ? moment(category.endedAt).utcOffset(UTC_OFFSET) : undefined

    if (category) {
      const filteredProducts: ProductModel[] = _.filter(
        category.products,
        (_product: ProductModel) => {
          const startDate = moment(_product.startedAt).utcOffset(UTC_OFFSET)
          const endDate = moment(_product.endedAt).utcOffset(UTC_OFFSET)

          return (
            startDate.isSame(categoryDate, 'day') && endDate.isSameOrBefore(categoryEndDate, 'day')
          )
        }
      )

      category.products = _.orderBy(
        filteredProducts,
        ['order', 'price', 'name'],
        ['asc', 'desc', 'asc']
      )
    }

    return {
      props: {
        appData,
        productCategories: Array.isArray(productCategories)
          ? productCategories.length > 1
            ? [consolidated]
            : productCategories
          : [],
        // productCategories,
        fromTicketPage,
      },
    }
  } catch (error) {
    const appDataFallback = await DefaulLayoutData().catch(() => null)

    if (!fromTicketPage) {
      return {
        redirect: {
          destination: `/tickets`,
          permanent: false,
        },
      }
    }

    return {
      props: {
        appData: appDataFallback,
        productCategories: [],
        fromTicketPage,
      },
    }
  }
}

const WorkshopPage = ({appData, productCategories, fromTicketPage}: PageProps) => {
  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - WORKSHOPS'
        description='SHARE YOUR VISION WITH THE WORLD - Are you a trailblazer in your field with groundbreaking ideas and insights? The 1 Billion Followers Summit 2025 is your platform to influence and engage with a global community of influencers, content creators, and digital innovators. Join us and leave your mark on the future of digital content and creativity.'
      />
      <div className='bg-linear'>
        <Layout appData={appData || {}}>
          <Container fluid>
            <Row>
              <Col>
                <NavHeader />
              </Col>
            </Row>
            <Row>
              <Container fluid className='mt-4 g-0 flex-grow-1'>
                <Row>
                  <Col className='d-flex flex-grow-1'>
                    {productCategories && productCategories.length === 0 && fromTicketPage ? (
                      <NoWorkshops />
                    ) : (
                      <ProductCategory
                        productCategories={productCategories}
                        refCodes={WORKSHOP_REF_CODES}
                        fromTicketPage={fromTicketPage}
                      />
                    )}
                  </Col>
                </Row>
              </Container>
            </Row>
          </Container>
        </Layout>
      </div>
    </>
  )
}

export default WorkshopPage
