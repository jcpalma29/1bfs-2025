import { Layout } from "@/components/Layout"
import clsx from "clsx"
import "bootstrap/dist/css/bootstrap.min.css"
import { Button } from "@/components/button/Button"
import { useCallback,  } from "react"
import { useRouter } from "next/router"


export default function Home() {
  const router = useRouter()

  const handleBookTicket = useCallback(() => {
    router.push("/booking")
  }, [router])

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
