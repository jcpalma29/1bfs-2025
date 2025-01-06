import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {useCallback, useEffect, useState} from 'react'
import {Button, Col} from 'react-bootstrap'
import moment from 'moment-timezone'

const FloatingTimerMobile = () => {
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

      const bottom = windowHeight + windoscrollY - document.body.offsetHeight >= 850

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
    const targetDate = moment.tz('2025-01-11 10:00:00', 'Asia/Dubai')
    const interval = 1000

    setInterval(() => {
      const now = moment.tz('Asia/Dubai')
      const diffTime = moment.duration(targetDate.diff(now))
      setDuratn({
        days: Math.floor(diffTime.days()),
        hours: diffTime.hours(),
        mins: diffTime.minutes(),
        seconds: diffTime.seconds(),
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
      className='d-flex d-sm-none justify-content-center flex-column px-4 position-fixed'
    >
      <div
        className='text-white d-flex p-2'
        style={{
          background: '#222222CC',
          borderRadius: '15px',
          justifyContent: 'space-evenly',
        }}
      >
        <div
          className={`${robotoCondensed.className} d-flex flex-column align-items-center fs-12px`}
        >
          <span className='fs-16px'>TIME IS</span>
          <span className='fs-16px'>RUNNING</span>
        </div>

        <div className='d-flex gap-1'>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
              {duratn?.days > 0 ? duratn?.days : '0'}
            </h3>
            <span className='fs-12px'>DAYS</span>
          </div>
          <div className=' fs-20px'>:</div>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
              {duratn?.hours > 0 ? duratn?.hours : '00'}
            </h3>
            <span className='fs-12px'>HOURS</span>
          </div>
          <div className=' fs-20px'>:</div>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
              {duratn?.mins > 0 ? duratn?.mins : '00'}
            </h3>
            <span className='fs-12px'>MINUTES</span>
          </div>
          <div className=' fs-20px'>:</div>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
              {duratn?.seconds > 0 ? duratn?.seconds : '00'}
            </h3>
            <span className='fs-12px'>SECONDS</span>
          </div>
        </div>
      </div>
      <div className={`align-self-center mt-1 ${monumentExtendedRegular.className}`}>
        <Button
          style={{height: '50px', borderColor: '#2977A9'}}
          className='join-ticket-button border-1 text-white fs-14px'
          size='lg'
          onClick={handleGotoTickets}
        >
          {BTN_TEXT}
        </Button>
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
  //     className='d-flex d-sm-none justify-content-center flex-column px-4 position-fixed'
  //   >
  //     <div
  //       className='text-white d-flex p-2'
  //       style={{
  //         background: '#222222CC',
  //         borderRadius: '15px',
  //         justifyContent: 'space-evenly',
  //       }}
  //     >
  //       <div
  //         className={`${robotoCondensed.className} d-flex flex-column align-items-center fs-12px`}
  //       >
  //         <span>HURRY UP!</span>
  //         <span>TIME IS</span>
  //         <span>RUNNING</span>
  //       </div>

  //       <div className='d-flex gap-1'>
  //         <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
  //           <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.days}</h3>
  //           <span className='fs-12px'>DAYS</span>
  //         </div>
  //         <div className=' fs-20px'>:</div>
  //         <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
  //           <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.hours}</h3>
  //           <span className='fs-12px'>HOURS</span>
  //         </div>
  //         <div className=' fs-20px'>:</div>
  //         <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
  //           <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.mins}</h3>
  //           <span className='fs-12px'>MINUTES</span>
  //         </div>
  //         <div className=' fs-20px'>:</div>
  //         <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
  //           <h3 className={`mb-0 ${robotoCondensedBold.className}`}>{duratn?.seconds}</h3>
  //           <span className='fs-12px'>SECONDS</span>
  //         </div>
  //       </div>
  //     </div>
  //     <div className={`align-self-center mt-1 ${monumentExtendedRegular.className}`}>
  //       <Button
  //         style={{height: '50px', borderColor: '#2977A9'}}
  //         className='join-ticket-button border-1 text-white fs-14px'
  //         size='lg'
  //         onClick={handleGotoTickets}
  //       >
  //         {BTN_TEXT}
  //       </Button>
  //     </div>
  //   </Col>
}

export default FloatingTimerMobile
