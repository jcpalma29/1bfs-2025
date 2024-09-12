"use client";
import { useCallback, useRef, useState } from "react";
import ReactPlayer from "react-player";

export const VideoPlayer = () => {
  const playerRef = useRef<ReactPlayer>(null);
  const [isPlayin, setIsPlaying] = useState<boolean>(false);

  const handleVideoOnPlay = useCallback(() => {
    if (playerRef && playerRef.current) {
      playerRef.current.seekTo(1, "seconds");
    }
  }, []);

  return (
    <div style={{ zIndex: -1, width: "100%", position: "absolute" }}>
      <ReactPlayer
        ref={playerRef}
        playing={true}
        volume={1}
        playsinline={true}
        style={{ zIndex: -1 }}
        // pip={true}
        url={
          "https://videos.gmisummit.com/hls/gmis-2021-homepage-video/1080_out.m3u8"
        }
        muted={true}
        // url='/static/videos/make-it-in-emirates.mp4'
        width={"100%"}
        height={"85vh"}
        controls={false}
        loop={true}
      />
    </div>
  );
};
