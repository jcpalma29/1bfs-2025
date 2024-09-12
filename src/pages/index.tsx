import { Layout } from "@/components/Layout"
import clsx from "clsx"
import "bootstrap/dist/css/bootstrap.min.css"
import { ProductCategoryModel } from "@/components/models/ProductCategoryModel"
import { GetServerSideProps } from "next"
import { EVENT_CODE } from "@/config/env"
import { GetProductCategories } from "@/setup/redux/axiosCrud"
import { Button } from "@/components/button/Button"
import { useCallback } from "react"
import { useRouter } from "next/router"
import { useProductCategories } from "./booking/useBookingData"

export interface ServerSideProps {
  productCategories: ProductCategoryModel[] | null
}
export const getServerSideProps: GetServerSideProps<
  ServerSideProps
> = async () => {
  let productCategories: ProductCategoryModel[] | null = null
  const event = EVENT_CODE
  try {
    const productCategoriesData = await GetProductCategories(event)
    productCategories = productCategoriesData.data
  } catch (err: any) {
    console.log("err", err)
    return {
      redirect: {
        destination: "/404",
        permanent: false,
      },
    }
  }

  return {
    props: {
      productCategories,
    },
  }
}

export default function Home({ productCategories }: ServerSideProps) {
  const router = useRouter()
  const { setProductCategories } = useProductCategories()

  const handleBookTicket = useCallback(() => {
    setProductCategories(productCategories)
    router.push("/booking")
  }, [productCategories, setProductCategories, router])

  return (
    <>
      <div>
        <Layout>
          <div id="landing_page" className="landing-content">
            <Button
              id="book-ticket"
              size="sm"
              className={clsx(
                "text-white px-3 mb-1 ms-1 rounded-pill mb-10",
                "booking-btn"
              )}
              onClick={handleBookTicket}
              type="button"
              variant="text"
            >
              BOOK YOUR TICKET
            </Button>

          </div>
        </Layout>
      </div>
    </>
  )
}
