import {monumentExtendedRegular} from '@/utils/Fonts'
import {useCallback, useEffect, useState} from 'react'
import {Button, Col} from 'react-bootstrap'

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

      const bottom = windowHeight + windoscrollY - document.body.offsetHeight >= 500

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
    // <Col
    //   style={{
    //     zIndex: '99',
    //     bottom: '10%',
    //     left: '50%',
    //     transform: 'translate(-50%, 0)',
    //   }}
    //   sm={12}
    //   xs={12}
    //   className='d-none d-sm-flex justify-content-center px-0 position-fixed'
    // >
    //   <div
    //     className='text-white d-flex align-items-center p-2'
    //     style={{
    //       background: '#222222CC',
    //       borderRadius: '15px',
    //       minWidth: '650px',
    //       justifyContent: 'space-between',
    //     }}
    //   >
    //     <div
    //       className={`${robotoCondensed.className} d-flex flex-column align-items-center fs-12px`}
    //     >
    //       <span>HURRY UP!</span>
    //       <span>TIME IS</span>
    //       <span>RUNNING</span>
    //     </div>

    //     <div className='d-flex gap-2'>
    //       <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
    //         <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.days}</h3>
    //         <span className='fs-15px'>DAYS</span>
    //       </div>
    //       <div className=' fs-20px'>:</div>
    //       <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
    //         <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.hours}</h3>
    //         <span className='fs-15px'>HOURS</span>
    //       </div>
    //       <div className=' fs-20px'>:</div>
    //       <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
    //         <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.mins}</h3>
    //         <span className='fs-15px'>MINUTES</span>
    //       </div>
    //       <div className=' fs-20px'>:</div>
    //       <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
    //         <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.seconds}</h3>
    //         <span className='fs-15px'>SECONDS</span>
    //       </div>
    //     </div>
    //     <div>
    //       <Button
    //         style={{height: '50px', borderColor: '#2977A9'}}
    //         className={`join-ticket-button border-1 text-white fs-14px ${monumentExtendedRegular.className}`}
    //         size='lg'
    //         onClick={handleGotoTickets}
    //       >
    //         {BTN_TEXT}
    //       </Button>
    //     </div>
    //   </div>
    // </Col>

    <Col
      style={{
        zIndex: '99',
        bottom: '10%',
        left: '50%',
        transform: 'translate(-50%, 0)',
        position: 'fixed',
        justifyContent: 'center',
      }}
      sm={12}
      xs={12}
      className={`${monumentExtendedRegular.className} d-flex gap-4`}
    >
      <Button
        size='sm'
        // onClick={() => handleSelectTab(tab)}
        onClick={() => handleGoToOff('TICKETS')}
        className={clsx(
          // !tabLoading && 'me-5 ',
          'ticket-btn d-flex align-items-center ticket-text',
          activeTab === 'TICKETS' && 'active'
        )}
      >
        {/* {tabLoading && activeTab === tab.code && (
                        <Spinner
                          animation='grow'
                          size='sm'
                          variant='secondary'
                          className={activeTab === 'WORKSHOP' ? 'spinner-grow-sm-ws' : 'ms-1'}
                        />
                      )} */}
        TICKETS
      </Button>
      <Button
        size='sm'
        // onClick={() => handleSelectTab(tab)}
        onClick={() => handleGoToOff('WORKSHOP')}
        className={clsx(
          // !tabLoading && 'me-5 ',
          'ticket-btn d-flex align-items-center ticket-text',
          activeTab === 'WORKSHOP' && 'active'
        )}
      >
        {/* {tabLoading && activeTab === tab.code && (
                        <Spinner
                          animation='grow'
                          size='sm'
                          variant='secondary'
                          className={activeTab === 'WORKSHOP' ? 'spinner-grow-sm-ws' : 'ms-1'}
                        />
                      )} */}
        OFF-SUMMIT
      </Button>
    </Col>
  ) : null
}

export default FloatingButtonTickets
