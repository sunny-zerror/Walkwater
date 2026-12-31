"use client";
import React, { useEffect, useRef } from "react";

// Muted looping background video that reliably starts.
// React doesn't render `muted` into the server HTML, so the browser can refuse autoplay before
// hydration. This forces mute, then retries play() once data is ready, when the tab becomes
// visible again, and on the first user interaction (covers iOS / data-saver blocks).
// With autoStart={false} it only preloads and stays paused; the parent starts it with play().
// With `lazy` nothing is downloaded until the visitor gets near, and it rests while off screen.
// A lazy video has no poster of its own: put a SkeletonImage behind it, it shows until the first frame.
const AutoplayVideo = ({ ref, children, autoStart = true, lazy = false, preload, ...props }) => {
  const videoRef = useRef(null);

  const setRef = (node) => {
    videoRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");

    if (!autoStart) {
      video.pause();
      return;
    }

    let inView = !lazy;
    const tryPlay = () => {
      if (inView && video.paused) video.play().catch(() => {});
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") tryPlay();
    };
    const interactions = ["pointerdown", "touchstart", "keydown", "scroll"];
    const observers = [];

    if (lazy) {
      const view = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        if (inView) tryPlay();
        else video.pause();
      }, { rootMargin: "25% 0px" });
      view.observe(video);
      observers.push(view);
    }

    tryPlay();
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);
    document.addEventListener("visibilitychange", onVisible);
    interactions.forEach((e) => window.addEventListener(e, tryPlay, { passive: true, once: true }));

    return () => {
      observers.forEach((observer) => observer.disconnect());
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", onVisible);
      interactions.forEach((e) => window.removeEventListener(e, tryPlay));
    };
  }, [autoStart, lazy]);

  return (
    <video
      ref={setRef}
      autoPlay={autoStart && !lazy}
      loop
      muted
      playsInline
      preload={lazy ? "none" : preload}
      {...props}
    >
      {children}
    </video>
  );
};

export default AutoplayVideo;
