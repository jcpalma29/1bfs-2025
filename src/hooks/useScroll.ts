import {useBreakpoint} from './useBreakPoints'
import {useCallback} from 'react'
import {useMemo} from 'react'


export const useScroll = () => {
  const {isMobile} = useBreakpoint()
  const handleClickScroll = useCallback(
    async (id: string, offset?: number | null) => {
      const yOffset = offset || (isMobile ? -100 : -150)
      const element = document.getElementById(id)
      const y = element ? element.getBoundingClientRect().top + window.pageYOffset + yOffset : 0
      window.scrollTo({top: y, behavior: 'smooth'})
    },
    [isMobile]
  )

  return useMemo(() => ({handleClickScroll}), [handleClickScroll])
}
