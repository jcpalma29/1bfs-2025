import React, {useEffect, useState} from 'react'
import Link from 'next/link'

import {Button} from '../button/Button'
import {monumentExtendedRegular} from '@/utils/Fonts'
import {Spinner} from 'react-bootstrap'

interface Props {
  url?: string
  btnText?: string
}
const FloatingButton = ({url, btnText}: Props) => {
  const [showButton, setShowButton] = useState(false)
  const [loading, setIsLoading] = useState<boolean>(false)
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const windoscrollY = window.scrollY

      const bottom = windowHeight + windoscrollY - document.body.offsetHeight >= 370

      if (bottom == true) {
        setShowButton(true)
      } else {
        setShowButton(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll, true)
  }, [showButton])

  return showButton ? (
    <Link href={url || '/tickets'} className={monumentExtendedRegular.className}>
      <Button
        className={`d-block d-sm-none position-fixed bottom-0 end-0 border-0 text-white ps-5 pe-4 py-2 z-10 btn-booking floating-btn-placement`}
        size='sm'
        onClick={() => {
          setIsLoading(true)
        }}
      >
        {loading && <Spinner className='me-2' animation='grow' size='sm' variant='secondary' />}
        {btnText || `BOOK YOUR TICKET`}
      </Button>
    </Link>
  ) : null
}

export default FloatingButton
