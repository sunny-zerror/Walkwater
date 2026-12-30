"use client";
import React, { useEffect, useState } from "react";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { RiArrowRightLine } from "@remixicon/react";
import InsightCard from "./InsightCard";

// Heading, a grid of article cards and a Load More button that adds a few rows at a time
const InsightsList = ({ heading, items, first = 3, step = 6 }) => {
  const [count, setCount] = useState(first);

  // The page just got longer, so everything below has moved
  useEffect(() => {
    if (count > first) ScrollTrigger.refresh();
  }, [count, first]);

  return (
    <section className="space-y-6 md:space-y-9">
      {heading && <h2 data-heading-effect className="page-title w-fit mx-auto text-center text-blue">{heading}</h2>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-grid">
        {items.slice(0, count).map((insight, i) => (
          <InsightCard key={insight.slug} insight={insight} className={i >= first ? "animate-panel-in" : ""} />
        ))}
      </div>

      {count < items.length && (
        <button
          type="button"
          onClick={() => setCount((current) => current + step)}
          aria-label={heading ? `Load more from ${heading}` : "Load more"}
          className="group mx-auto w-fit flex items-center gap-2 rounded-full border border-blue bg-blue py-2.5 pl-5 pr-3 text-base font-bold text-[#ffffff] transition-colors duration-300 hover:bg-[#ffffff] hover:text-blue"
        >
          Load More
          <span className="relative p-1 center rounded-full overflow-hidden bg-[#ffffff] text-blue transition-colors duration-300 group-hover:bg-blue group-hover:text-[#ffffff]">
            <RiArrowRightLine size={14} className="transition-transform duration-300 group-hover:translate-x-[180%]" />
            <RiArrowRightLine size={14} className="absolute -translate-x-[180%] transition-transform duration-300 group-hover:translate-x-0" />
          </span>
        </button>
      )}
    </section>
  );
};

export default InsightsList;
