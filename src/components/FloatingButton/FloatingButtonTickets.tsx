import {monumentExtendedRegular} from '@/utils/Fonts'
import {useCallback, useEffect, useState} from 'react'
import {Button} from 'react-bootstrap'

import clsx from 'clsx'

interface FBtnProps {
  setActiveTab: (active: string) => void
  activeTab: string
}

const FloatingButtonTickets = ({activeTab, setActiveTab}: FBtnProps) => {
  const [showButton, setShowButton] = useState(false)

  const handleGoToOff = useCallback(
    (tab: any) => {
      setActiveTab(tab)
      const idTogo = tab === 'TICKETS' ? 'tickets' : 'offsummits'

      const yOffset = -100
      const element = document.getElementById(idTogo)
      if (element) {
        const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
        window.scrollTo({top: y, behavior: 'smooth'})
      }
    },
    [setActiveTab]
  )

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const windoscrollY = window.scrollY

      const bottom = windowHeight + windoscrollY - document.body.offsetHeight >= 450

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
    <div
      style={{
        zIndex: '99',
        top: '5%',
        left: '50%',
        transform: 'translate(-50%, 0)',
        position: 'fixed',
        justifyContent: 'center',
      }}
      className={`${monumentExtendedRegular.className} d-flex gap-sm-4 gap-2`}
    >
      <Button
        size='sm'
        onClick={() => handleGoToOff('TICKETS')}
        className={clsx(
          'ticket-btn d-flex align-items-center ticket-text',
          activeTab === 'TICKETS' && 'active'
        )}
      >
        TICKETS
      </Button>
      <Button
        size='sm'
        onClick={() => handleGoToOff('WORKSHOP')}
        className={clsx(
          // !tabLoading && 'me-5 ',
          'ticket-btn d-flex align-items-center ticket-text',
          activeTab === 'WORKSHOP' && 'active'
        )}
      >
        OFF-SUMMIT
      </Button>
    </div>
  ) : null
}

export default FloatingButtonTickets
