import {useEffect, useRef, useState} from 'react'

import dynamic from 'next/dynamic'
const ReactPlayer = dynamic(() => import('react-player/lazy'), {ssr: false})

interface VideoProps {
  src: string
  height?: string
  thumbnail: string
}

export const VideoPlayer = ({src, thumbnail}: VideoProps) => {
  const playerRef = useRef(null)
  const [isPlaying, setPlaying] = useState<boolean>(false)
  const [isFinishedLoading, setFinishedLoading] = useState(false)

  useEffect(() => {
    setPlaying(true)
  }, [])
  return (
    <div style={{width: '100%', position: 'absolute', height: '100%'}} className='z-1'>
      {isFinishedLoading ? null : (
        <div
          style={{
            backgroundImage: `url(${thumbnail})`,
          }}
          className='video-thumbnail'
        />
      )}
      <ReactPlayer
        ref={playerRef}
        playing={isPlaying}
        playsinline={true}
        url={src}
        muted={true}
        height={'100%'}
        width={'100%'}
        controls={false}
        loop={true}
        pip={false}
        onReady={() => {
          setPlaying(true)
          setFinishedLoading(true)
        }}
      />
    </div>
  )
}
