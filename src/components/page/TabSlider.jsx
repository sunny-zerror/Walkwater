"use client";
import React, { useEffect, useState } from "react";
import SliderNav from "@/components/common/SliderNav";
import { SliderTrack, useSlider } from "@/components/common/CardSlider";

// Tabs on the left, arrows on the right, one row of cards per tab.
// tabs: [{ id, label, cards }]. A link ending in #<id> opens the page on that tab.
const TabSlider = ({ tabs }) => {
  const [active, setActive] = useState(0);
  // The arrows follow whichever row is showing
  const { setTrack, atStart, atEnd, prev, next } = useSlider();

  useEffect(() => {
    const openFromLink = () => {
      const index = tabs.findIndex((tab) => `#${tab.id}` === window.location.hash);
      if (index >= 0) setActive(index);
    };
    openFromLink();
    window.addEventListener("hashchange", openFromLink);
    return () => window.removeEventListener("hashchange", openFromLink);
  }, [tabs]);

  return (
    <div>
      <div className="flex flex-col-reverse md:flex-row md:items-end justify-between border-b border-mist">
        <div role="tablist" className="flex gap-6 md:gap-10 overflow-x-auto overflow-y-hidden scroller_none">
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              id={tab.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${tab.id}-panel`}
              onClick={() => setActive(i)}
              className={`scroll-mt-48 pt-2 pb-3 md:pb-5 border-b-2 text-base md:text-[1.125rem] font-bold whitespace-nowrap transition-colors duration-300 ${i === active ? "border-green text-blue" : "border-transparent text-slate hover:text-blue"}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <SliderNav onPrev={prev} onNext={next} atStart={atStart} atEnd={atEnd} className="pb-3 self-end shrink-0" />
      </div>

      {tabs.map((tab, i) => (
        <div
          key={tab.id}
          id={`${tab.id}-panel`}
          role="tabpanel"
          aria-labelledby={tab.id}
          hidden={i !== active}
          className={`pt-6 md:pt-10 ${i === active ? "animate-panel-in" : ""}`}
        >
          <SliderTrack trackRef={i === active ? setTrack : undefined} label={tab.label}>{tab.cards}</SliderTrack>
        </div>
      ))}
    </div>
  );
};

export default TabSlider;
