"use client";

import { useRef, useEffect } from 'react';

type YouTubePlayerProps = {
  videoId: string;
};

const YouTubePlayer = ({ videoId }: YouTubePlayerProps) => {
  const playerWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const playerWrapper = playerWrapperRef.current;
    if (!playerWrapper) return;

    // Check for fullscreen API availability
    const isFullscreenApiAvailable = 
      playerWrapper.requestFullscreen ||
      (playerWrapper as any).webkitRequestFullscreen ||
      (playerWrapper as any).mozRequestFullScreen ||
      (playerWrapper as any).msRequestFullscreen;

    if (!isFullscreenApiAvailable) {
      console.warn("Fullscreen API is not available on this browser.");
      return;
    }

    const landscapeMatcher = window.matchMedia("(orientation: landscape)");

    const handleOrientationChange = (e: MediaQueryListEvent | MediaQueryList) => {
      const isLandscape = e.matches;

      // Check if document is in fullscreen, to avoid conflicts
      const fullscreenElement = document.fullscreenElement ||
                                (document as any).webkitFullscreenElement ||
                                (document as any).mozFullScreenElement ||
                                (document as any).msFullscreenElement;

      if (isLandscape) {
        if (!fullscreenElement) {
          const requestFullscreen = playerWrapper.requestFullscreen ||
                                    (playerWrapper as any).webkitRequestFullscreen ||
                                    (playerWrapper as any).mozRequestFullScreen ||
                                    (playerWrapper as any).msRequestFullscreen;
          requestFullscreen.call(playerWrapper).catch((err: Error) => {
            console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
          });
        }
      } else { // is portrait
        if (fullscreenElement) {
          const exitFullscreen = document.exitFullscreen ||
                                 (document as any).webkitExitFullscreen ||
                                 (document as any).mozCancelFullScreen ||
                                 (document as any).msExitFullscreen;
          exitFullscreen.call(document);
        }
      }
    };

    // Use modern addEventListener if available, with fallback
    try {
      landscapeMatcher.addEventListener("change", handleOrientationChange);
    } catch (e) {
      landscapeMatcher.addListener(handleOrientationChange); // Deprecated but necessary fallback
    }

    // Clean up the listener on component unmount
    return () => {
      try {
        landscapeMatcher.removeEventListener("change", handleOrientationChange);
      } catch (e) {
        landscapeMatcher.removeListener(handleOrientationChange); // Deprecated but necessary fallback
      }
    };
  }, []); // Run only once on component mount

  if (!videoId) return null;

  return (
    <div ref={playerWrapperRef} className="relative w-full overflow-hidden rounded-lg shadow-2xl bg-black transition-all duration-300">
      <iframe
        id="youtube-player"
        className="w-full aspect-video block"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&iv_load_policy=3&controls=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default YouTubePlayer;
