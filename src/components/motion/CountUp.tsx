import {useEffect, useRef, useState} from 'react'

const DURATION_MS = 2200

interface CountUpProps {
  value: number
  suffix?: string
  className?: string
}

const easeOutExpo = (progress: number) => (progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress))

const format = (value: number) => value.toLocaleString('en-US')

const CountUp = ({value, suffix = '', className}: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    const element = ref.current
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!element || prefersReducedMotion || !('IntersectionObserver' in window)) return
    if (element.getBoundingClientRect().top <= window.innerHeight) return

    let frame = 0
    setDisplay(0)

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - start) / DURATION_MS, 1)
          setDisplay(Math.round(value * easeOutExpo(progress)))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      {threshold: 0.6}
    )
    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <span ref={ref} className={className}>
      <span className='visually-hidden'>{`${format(value)}${suffix}`}</span>
      <span aria-hidden='true'>{`${format(display)}${suffix}`}</span>
    </span>
  )
}

export default CountUp
