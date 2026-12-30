"use client";
import React, { useEffect, useState } from "react";
import SliderNav from "./SliderNav";

// Cards in view at once on phones, small tablets and laptops. On phones the next card always peeks in, as a hint to swipe
const COLUMNS = {
  2: "auto-cols-[88%] sm:auto-cols-[calc((100%-var(--spacing-grid))/2)]",
  3: "auto-cols-[84%] sm:auto-cols-[calc((100%-var(--spacing-grid))/2)] md:auto-cols-[calc((100%-2*var(--spacing-grid))/3)]",
  4: "auto-cols-[72%] sm:auto-cols-[calc((100%-var(--spacing-grid))/2)] md:auto-cols-[calc((100%-3*var(--spacing-grid))/4)]",
};

// Tracks a sideways-scrolling row: which end it is at, and how to move it one card
export const useSlider = () => {
  const [track, setTrack] = useState(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    if (!track) return;
    const update = () => {
      const start = track.scrollLeft < 4;
      const end = track.scrollLeft + track.clientWidth > track.scrollWidth - 4;
      setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };
    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, [track]);

  const move = (direction) => {
    const [first, second] = track.children;
    const step = second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return { setTrack, atStart: edges.start, atEnd: edges.end, prev: () => move(-1), next: () => move(1) };
};

export const SliderTrack = ({ trackRef, perView = 3, label, className = "", children }) => (
  <ul ref={trackRef} aria-label={label} className={`slider-track ${COLUMNS[perView]} ${className}`}>
    {React.Children.map(children, (child) => (
      <li className="min-w-0">{child}</li>
    ))}
  </ul>
);

// A row of cards with centred arrows under it. The arrows only show on larger screens, when there is something to scroll to.
const CardSlider = ({ perView = 3, label, children, className = "", center = false }) => {
  const { setTrack, atStart, atEnd, prev, next } = useSlider();
  const scrolls = !(atStart && atEnd);

  return (
    <div className={className}>
      <SliderTrack trackRef={setTrack} perView={perView} label={label} className={center ? "justify-center-safe" : ""}>{children}</SliderTrack>
      {scrolls && <SliderNav onPrev={prev} onNext={next} atStart={atStart} atEnd={atEnd} className="mt-8 md:mt-10 justify-center" />}
    </div>
  );
};

export default CardSlider;
