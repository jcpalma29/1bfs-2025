import {monumentExtendedRegular, robotoCondensed, robotoCondensedBold} from '@/utils/Fonts'
import {useCallback, useEffect, useState} from 'react'
import {Button} from 'react-bootstrap'
import moment from 'moment-timezone'

const FloatingTimer = () => {
  const BTN_TEXT: string = 'SOLD OUT'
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
    <div
      style={{
        zIndex: '99',
        bottom: '10%',
        left: '50%',
        transform: 'translate(-50%, 0)',
      }}
      className='d-none d-sm-flex justify-content-center px-0 position-fixed'
    >
      <div
        className='text-white d-flex align-items-center p-2'
        style={{
          background: '#222222CC',
          borderRadius: '15px',
          minWidth: '600px',
          justifyContent: 'space-between',
        }}
      >
        <div
          className={`${robotoCondensed.className} d-flex flex-column align-items-center fs-12px`}
        >
          <span className='fs-16px'>EVENT</span>
          <span className='fs-16px'>STARTS IN</span>
        </div>

        <div className='d-flex gap-2'>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
              {duratn?.days > 0 ? duratn?.days : '0'}
            </h3>
            <span className='fs-15px'> {duratn?.days > 1 ? 'DAYS' : 'DAY'}</span>
          </div>
          <div className=' fs-20px'>:</div>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
              {duratn?.hours > 0 ? duratn?.hours : '00'}
            </h3>
            <span className='fs-15px'>HOURS</span>
          </div>
          <div className=' fs-20px'>:</div>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
              {duratn?.mins > 0 ? duratn?.mins : '00'}
            </h3>
            <span className='fs-15px'>MINUTES</span>
          </div>
          <div className=' fs-20px'>:</div>
          <div className={`${robotoCondensed.className} d-flex flex-column align-items-center`}>
            <h3 className={`mb-0 ${robotoCondensedBold.className}`}>
              {duratn?.seconds > 0 ? duratn?.seconds : '00'}
            </h3>
            <span className='fs-15px'>SECONDS</span>
          </div>
        </div>
        <div>
          <Button
            style={{height: '50px', borderColor: '#2977A9'}}
            className={`join-ticket-button border-1 text-white fs-14px ${monumentExtendedRegular.className}`}
            size='lg'
            onClick={handleGotoTickets}
            disabled
          >
            {BTN_TEXT}
          </Button>
        </div>
      </div>
    </div>
  ) : null
}

export default FloatingTimer
