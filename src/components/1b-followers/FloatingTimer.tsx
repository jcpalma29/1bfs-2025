import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {useCallback, useEffect, useState} from 'react'
import {Button, Col} from 'react-bootstrap'
import moment from 'moment'

const FloatingTimer = () => {
  const BTN_TEXT: string = 'BOOK YOUR TICKET NOW'
  const [duratn, setDuratn] = useState<any>()
  const [showButton, setShowButton] = useState(false)

  const handleGotoTickets = useCallback(() => {
    const yOffset = -100
    const element = document.getElementById('tickets')
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({top: y, behavior: 'smooth'})
    }
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const windoscrollY = window.scrollY

      const bottom = windowHeight + windoscrollY - document.body.offsetHeight >= 700

      if (bottom == true) {
        setShowButton(true)
      } else {
        setShowButton(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll, true)
  }, [showButton])

  useEffect(() => {
    const currentDate = moment().unix()
    const lastPriceDate = moment('2025-01-15 00:00:00').unix()
    const diffTime = lastPriceDate - currentDate
    let duration: any = moment.duration(diffTime * 1000, 'milliseconds')
    const interval = 1000

    setInterval(() => {
      duration = moment.duration(duration - interval, 'milliseconds')
      setDuratn({
        days: duration.days(),
        hours: duration.hours(),
        mins: duration.minutes(),
        seconds: duration.seconds(),
      })
    }, interval)
  }, [])

  return showButton ? (
    <Col
      style={{
        zIndex: '99',
        bottom: '10%',
        left: '50%',
        transform: 'translate(-50%, 0)',
      }}
      sm={12}
      xs={12}
      className='d-none d-sm-flex justify-content-center px-0 position-fixed'
    >
      <div
        className='text-white d-flex align-items-center p-2'
        style={{
          background: '#222222CC',
          borderRadius: '15px',
          minWidth: '650px',
          justifyContent: 'space-between',
        }}
      >
        <div
          className={`${robotoCondensed.className} d-flex flex-column align-items-center fs-12px`}
        >
          <span>HURRY UP!</span>
          <span>TIME IS</span>
          <span>RUNNING</span>
        </div>

        <div className='d-flex gap-2'>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.days}</h3>
            <span className='fs-15px'>DAYS</span>
          </div>
          <div className=' fs-20px'>:</div>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.hours}</h3>
            <span className='fs-15px'>HOURS</span>
          </div>
          <div className=' fs-20px'>:</div>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.mins}</h3>
            <span className='fs-15px'>MINUTES</span>
          </div>
          <div className=' fs-20px'>:</div>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.seconds}</h3>
            <span className='fs-15px'>SECONDS</span>
          </div>
        </div>
        <div>
          <Button
            style={{height: '50px', borderColor: '#2977A9'}}
            className={`join-ticket-button border-1 text-white fs-14px ${monumentExtendedRegular.className}`}
            size='lg'
            onClick={handleGotoTickets}
          >
            {BTN_TEXT}
          </Button>
        </div>
      </div>
    </Col>
  ) : null
  //  <Col
  //     style={{
  //       zIndex: '99',
  //       top: '55%',
  //       left: '50%',
  //       transform: 'translate(-50%, 0)',
  //     }}
  //     sm={12}
  //     xs={12}
  //     className='d-none d-sm-flex justify-content-center px-0 position-fixed'
  //   >
  //     <div
  //       className='text-white d-flex align-items-center p-2'
  //       style={{
  //         background: '#222222CC',
  //         borderRadius: '15px',
  //         minWidth: '650px',
  //         justifyContent: 'space-between',
  //       }}
  //     >
  //       <div
  //         className={`${robotoCondensed.className} d-flex flex-column align-items-center fs-12px`}
  //       >
  //         <span>HURRY UP!</span>
  //         <span>TIME IS</span>
  //         <span>RUNNING</span>
  //       </div>

  //       <div className='d-flex gap-2'>
  //         <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
  //           <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.days}</h3>
  //           <span className='fs-15px'>DAYS</span>
  //         </div>
  //         <div className=' fs-20px'>:</div>
  //         <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
  //           <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.hours}</h3>
  //           <span className='fs-15px'>HOURS</span>
  //         </div>
  //         <div className=' fs-20px'>:</div>
  //         <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
  //           <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.mins}</h3>
  //           <span className='fs-15px'>MINUTES</span>
  //         </div>
  //         <div className=' fs-20px'>:</div>
  //         <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
  //           <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.seconds}</h3>
  //           <span className='fs-15px'>SECONDS</span>
  //         </div>
  //       </div>
  //       <div>
  //         <Button
  //           style={{height: '50px', borderColor: '#2977A9'}}
  //           className={`join-ticket-button border-1 text-white fs-14px ${monumentExtendedRegular.className}`}
  //           size='lg'
  //           onClick={handleGotoTickets}
  //         >
  //           {BTN_TEXT}
  //         </Button>
  //       </div>
  //     </div>
  //   </Col>
}

export default FloatingTimer
