import {ReactNode, useEffect, useRef} from 'react'

export type MotionTheme =
  'editorial' | 'unfold' | 'spotlight' | 'converge' | 'glide' | 'cascade' | 'panorama' | 'shimmer'

const GRID_COLUMN = '.row > [class*="col"]'
const HEADING = 'h1, h2, h3, h4, p, .btn'
const MEDIA = 'img, video'
const EXCLUDED = '.rfm-marquee-container, .modal, [data-reveal-skip]'
const MAX_STAGGER = 8
const REVEAL_CLASSES = ['reveal', 'reveal--heading', 'reveal--media', 'reveal--item', 'is-revealed']

interface ScrollRevealProps {
  children: ReactNode
  theme: MotionTheme
  granular?: boolean
}

const roleOf = (element: Element) => {
  if (element.matches(MEDIA)) return 'media'
  if (element.matches(HEADING)) return 'heading'
  return 'item'
}

const isGridColumn = (element: Element) => (element.parentElement?.children.length ?? 0) > 1

const isOffscreenBelow = (element: Element) => {
  const rect = element.getBoundingClientRect()
  const isHorizontallyVisible = rect.width > 0 && rect.left < window.innerWidth && rect.right > 0
  return isHorizontallyVisible && rect.top > window.innerHeight
}

const sideOf = (element: Element) =>
  Array.prototype.indexOf.call(element.parentElement?.children ?? [], element) % 2 === 0 ? -1 : 1

const byPosition = (a: IntersectionObserverEntry, b: IntersectionObserverEntry) =>
  a.boundingClientRect.top - b.boundingClientRect.top ||
  a.boundingClientRect.left - b.boundingClientRect.left

const cleanUp = (element: HTMLElement) => {
  element.classList.remove(...REVEAL_CLASSES)
  element.style.removeProperty('--reveal-index')
  element.style.removeProperty('--reveal-side')
}

const reveal = (element: HTMLElement, index: number) => {
  const handleEnd = (event: TransitionEvent) => {
    if (event.target !== element || event.propertyName !== 'transform') return
    element.removeEventListener('transitionend', handleEnd)
    cleanUp(element)
  }
  element.addEventListener('transitionend', handleEnd)
  element.style.setProperty('--reveal-index', String(Math.min(index, MAX_STAGGER)))
  element.classList.add('is-revealed')
}

const ScrollReveal = ({children, theme, granular = false}: ScrollRevealProps) => {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!root || prefersReducedMotion || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .sort(byPosition)
          .forEach((entry, index) => {
            reveal(entry.target as HTMLElement, index)
            observer.unobserve(entry.target)
          })
      },
      {threshold: 0.12, rootMargin: '0px 0px -8% 0px'}
    )

    const selector = [granular ? null : GRID_COLUMN, HEADING, MEDIA].filter(Boolean).join(',')
    const marked: HTMLElement[] = []

    root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
      if (element.closest(EXCLUDED) || element.parentElement?.closest('.reveal')) return
      if (element.matches(GRID_COLUMN) && !element.matches(`${HEADING}, ${MEDIA}`)) {
        if (!isGridColumn(element)) return
      }
      if (!isOffscreenBelow(element)) return

      element.classList.add('reveal', `reveal--${roleOf(element)}`)
      element.style.setProperty('--reveal-side', String(sideOf(element)))
      marked.push(element)
    })

    requestAnimationFrame(() => marked.forEach((element) => observer.observe(element)))

    return () => {
      observer.disconnect()
      marked.forEach(cleanUp)
    }
  }, [granular])

  return (
    <div className={`motion-theme motion-theme--${theme}`} ref={rootRef}>
      {children}
    </div>
  )
}

export default ScrollReveal
