"use client";
import { PUBLIC_STREAMING_URL } from "@/config/env";
import { useEffect, useRef, useState } from "react";
import ReactPlayer from "react-player";

export const VideoPlayer = () => {
  const playerRef = useRef<ReactPlayer>(null);
  const [isPlaying, setPlaying] = useState<boolean>(false);
  useEffect(() => {
    setPlaying(true);
  }, []);

  return (
    <div style={{ zIndex: -1, width: "100%", position: "absolute" }}>
      <ReactPlayer
        ref={playerRef}
        playing={isPlaying}
        volume={1}
        playsinline={true}
        style={{ zIndex: -1 }}
        url={PUBLIC_STREAMING_URL}
        muted={true}
        width={"100%"}
        height={"85vh"}
        controls={false}
        loop={true}
      />
    </div>
  );
};
