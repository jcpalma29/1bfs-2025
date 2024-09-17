import { useCallback, useEffect, useRef, useState } from "react";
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
      style={{ width: "100%", position: "absolute", height: "100%" }}
      className="z-1"
    >
      {isFinishedLoading ? null : (
        <div
          style={{
            backgroundImage: `url(${thumbnail})`,
            backgroundRepeat: `no-repeat`,
            objectFit: "cover",
            objectPosition: "center",
            backgroundSize: "cover",
            height: "-webkit-fill-available",
          }}
        />
      )}
      <ReactPlayer
        ref={playerRef}
        playing={isPlaying}
        volume={1}
        playsinline={true}
        url={src}
        muted={true}
        height={"100%"}
        width={"100%"}
        controls={false}
        loop={true}
        onReady={() => {
          setPlaying(true);
          setFinishedLoading(true);
        }}
        onPlay={handleVideoOnPlay}
      />
    </div>
  );
};
