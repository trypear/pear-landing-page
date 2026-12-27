"use client";

import { useEffect, useRef } from "react";

type CortexDemoVideoProps = {
  src: string;
  type: "video/mp4" | "video/webm";
  ariaLabel: string;
  preload: "auto" | "metadata";
};

export default function CortexDemoVideo({
  src,
  type,
  ariaLabel,
  preload,
}: CortexDemoVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const syncPlayback = () => {
      if (motionPreference.matches) {
        video.pause();
        return;
      }

      void video.play().catch(() => {
        // If autoplay is unavailable, the native controls remain available.
      });
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);

    return () => {
      motionPreference.removeEventListener("change", syncPlayback);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="cortex-shot__video"
      aria-label={ariaLabel}
      controls
      muted
      loop
      playsInline
      preload={preload}
    >
      <source src={src} type={type} />
      Your browser does not support embedded videos.
    </video>
  );
}
