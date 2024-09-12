import clsx from "clsx"
import React from "react"
import * as _redux from "../setup"
import { ReactNode, useEffect } from "react"
import { useRouter } from "next/router"
import { useScroll } from "../hooks/useScroll"
import axios from "axios"
import { MetaCustomHead } from "./MetaHead"
import { LayoutProvider } from "@/hooks/useLayoutContext"
import Footer from "./footer/Footer"
import { Header } from "./layouts/header/Header"

interface LayoutProps {
  children: ReactNode
  className?: string
}
_redux.setupAxios(axios)
export const Layout = ({
  children,
  className,
}: LayoutProps) => {
  const router = useRouter()
  const { handleClickScroll } = useScroll()

  useEffect(() => {
    const { asPath } = router
    if (!asPath.includes("#")) {
      setTimeout(() => {
        window.scrollTo(0, 0)
      }, 200)
    } else {
      setTimeout(() => {
        const index = asPath.indexOf("#")
        handleClickScroll(
          asPath.substring(index + 1, asPath.length).replaceAll("-", "_")
        )
      }, 400)
    }
  }, [handleClickScroll, router, router.events])

  return (
    <LayoutProvider>
      <div
        id="kt_wrapper"
        className={clsx(
          "min-vh-100 d-flex flex-column justify-content-between",
          className
        )}
      >
        <MetaCustomHead />
        <div className="background-wrapper">
          <Header />

          <div id="kt_content">{children}</div>
        </div>
        <Footer />
      </div>
    </LayoutProvider>
  )
}
