import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ReactPlayer from "react-player";

interface VideoProps {
  src: string;
  height: string;
  thumbnail: string;
}

export const VideoPlayer = ({ src, height, thumbnail }: VideoProps) => {
  const playerRef = useRef<ReactPlayer>(null);
  const [isPlaying, setPlaying] = useState<boolean>(false);
  const [isFinishedLoading, setFinishedLoading] = useState(false);

  const handleVideoOnPlay = useCallback(() => {
    if (playerRef && playerRef.current) {
      playerRef.current.seekTo(1, "seconds");
    }
  }, []);
  useEffect(() => {
    setPlaying(true);
  }, []);
  return (
    <div
      style={{ width: "100%", position: "absolute", minHeight: height, height }}
      className="z-1"
    >
      {isFinishedLoading ? null : (
        <div
          style={{
            backgroundImage: `url(${thumbnail})`,
            height,
          }}
        />
      )}
      <ReactPlayer
        ref={playerRef}
        playing={isPlaying}
        volume={1}
        playsinline={true}
        style={{ zIndex: -1 }}
        url={src}
        muted={true}
        height={"100%"}
        width={"100%"}
        controls={false}
        loop={true}
        onReady={(player: ReactPlayer) => {
          setPlaying(true);
          setFinishedLoading(true);
        }}
        onPlay={handleVideoOnPlay}
      />
    </div>
  );
};
