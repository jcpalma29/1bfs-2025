import { Layout } from "@/components/Layout"
import { useBreakpoint } from "@/hooks/useBreakPoints"
import { Toolbar } from "@/components/Toolbar"
import clsx from "clsx"

export default function Home() {
  const { isMobile } = useBreakpoint()

  return (
    <>
      <div >
        <Layout>
          {/* <ParticlesContainer /> */}
          <div className="overflow-hidden">
            {!isMobile && (
              <Toolbar>{/* <NavHeader items={NAV_HEADER_ITEMS} /> */}</Toolbar>
            )}

            <div
              id="landing_page"
              style={{
                backgroundColor: "rgba(198, 198, 198 , 0.4)",
              }}
            >
              <div className="pb-4 px-4">Hellooooooo</div>
              <div className={clsx("btn-bg-secondary-gradient-right")}>
                <div className="container-xxl px-4 px-xxl-0">
                  <div className="row justify-content-end">
                    <div className="col-6 col-md-3">
                      {/* <GoTopButton
                        targetId='carousel'
                        className='btn-text rounded-0 w-100 justify-content-end text-white'
                        arrowClassName='svg-icon-white'
                      /> */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Layout>
      </div>
    </>
  )
}
