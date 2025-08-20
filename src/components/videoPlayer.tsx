"use client";

import React from "react";

interface VideoPlayerProps {
  src: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src }) => {
  return (
    <div className="w-full h-full overflow-hidden rounded-2xl">
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        className="w-full h-auto object-cover"
      />
    </div>
  );
};

export default VideoPlayer;
