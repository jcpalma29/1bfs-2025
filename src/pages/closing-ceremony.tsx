import {Layout} from '@/components/Layout'
import {ContainerWrapper} from '@/components/layouts/body/ContainerWrapper'
import {Button, Col, Container, Row, Spinner} from 'react-bootstrap'
import {monumentExtendedBold, monumentExtendedRegular, robotoCondensed} from '@/utils/Fonts'
import FloatingButton from '@/components/FloatingButton/FloatingButton'
import {DefaulLayoutData, DefaulLayoutDataProps} from '@/data'
import {MetaCustomHead} from '@/components/MetaHead'
import {useCallback, useEffect, useMemo, useState} from 'react'
import {PUBLIC_FILE_URL} from '@/config/env'
import {CLOSING_REF_CODES} from '@/data/types/Constant'
import {GetProductsGroupByCategory} from '@/data/api/Products'
import {useRouter} from 'next/router'
import {ProductModel} from '@/components/models/ProductModel'
import ClosingStatsSection from '@/components/home/ClosingStatsSection'
import ClosingCardsSection from '@/components/home/ClosingCardsSection'
import ClosingDiscountSection from '@/components/home/ClosingDiscountSection'
import Link from 'next/link'
import {AgendaModel} from '@/data/types/Agenda'
import {GetAgendaList} from '@/data/api/Agenda'

interface PageProps {
  appData?: DefaulLayoutDataProps
  product: ProductModel
  eventAgendaList: AgendaModel[]
}

export const getServerSideProps = async () => {
  try {
    const appData = await DefaulLayoutData()
    const eventAgenda = await GetAgendaList()
    const productCategories = await GetProductsGroupByCategory({
      filters: {refCodes: CLOSING_REF_CODES},
    })

    const product =
      productCategories && productCategories.length > 0 && productCategories[0].products.length > 0
        ? productCategories[0].products[0]
        : null

    return {props: {appData, product, eventAgendaList: eventAgenda}}
  } catch (error) {
    return {
      redirect: {
        destination: `/tickets`,
        permanent: false,
      },
    }
  }
}

const ClosingCeremony = ({appData, product, eventAgendaList}: PageProps) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [xlink, setXlink] = useState<string | undefined>(undefined)
  const router = useRouter()

  const imageUrl = useMemo(() => {
    return `${PUBLIC_FILE_URL}/${product?.emsFile.slug}?fit=cover&w=360&h=130&auto=format`
  }, [product?.emsFile.slug])

  const time =
    product?.customFieldValues.find((field) => field.customFieldCode === 'TIMINGS')?.value || ''

  const location = product?.locations?.[0]?.name || ''

  const bookNow = useCallback(() => {
    if (xlink) {
      setLoading(true)
      router.push(xlink)
    }
  }, [router, xlink])

  useEffect(() => {
    if (product) {
      setXlink(`/tickets/${product.code}-${product.name?.replaceAll(' ', '-').toLowerCase()}`)
    }
  }, [product])

  return (
    <>
      <MetaCustomHead
        title='1 Billion Followers Summit - Closing Ceremony'
        ogImage={imageUrl}
        description='Closing Ceremony'
      />
      <Layout appData={appData}>
        <ContainerWrapper height='0' src={product?.emsFile.slug} agenda={eventAgendaList}>
          <Container className='mb-5'>
            <Row>
              <Col md={8} lg={8} sm={10} xs={12}>
                <h1 className={`text-white ${monumentExtendedBold.className} mb-5 fs-45px`}>
                  {product?.name}
                </h1>
                <h3 className={`text-white ${robotoCondensed.className} mb-4`}>
                  {product?.description}
                </h3>

                <Link href={''} passHref className={monumentExtendedRegular.className}>
                  <Button
                    className={`header-button border-0 text-white`}
                    size='lg'
                    disabled={loading}
                    onClick={bookNow}
                  >
                    {loading && (
                      <Spinner
                        className='me-2 mb-0'
                        animation='grow'
                        size='sm'
                        variant='secondary'
                      />
                    )}
                    BOOK YOUR TICKET
                  </Button>
                </Link>
              </Col>
            </Row>
          </Container>
        </ContainerWrapper>
        <ClosingStatsSection date={product?.startedAt} time={time} location={location} />
        <ClosingCardsSection />
        <ClosingDiscountSection />

        <FloatingButton url={xlink} />
      </Layout>
    </>
  )
}

export default ClosingCeremony
