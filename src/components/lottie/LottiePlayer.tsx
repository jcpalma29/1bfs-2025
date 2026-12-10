import dynamic from 'next/dynamic'
import {CSSProperties} from 'react'

interface LottiePlayerProps {
  src: string
  autoplay?: boolean
  loop?: boolean
  style?: CSSProperties
}

const LottiePlayer = dynamic<LottiePlayerProps>(
  () => import('@lottiefiles/react-lottie-player').then((mod) => mod.Player),
  {ssr: false}
)

export default LottiePlayer
